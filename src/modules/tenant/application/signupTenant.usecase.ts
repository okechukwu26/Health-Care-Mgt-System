import { Tenant } from "../domain/tenant.entity";
import { TenantRepository } from "../domain/tenant.repository";
import { DuplicateTenantSlugError } from "../domain/tenant.errors";
import { RegisterUserUseCase } from "../../auth/application/registerUser.usecase";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { runInTransaction } from "../../../shared/kernel/prisma";

import { MembershipType } from "../../../generated/prisma/enums";
import { CloneSystemRolesService } from "../../auth/application/cloneSystemRoles.service";
import { RoleCode } from "../../role/roleEnum";
import { MembershipRole } from "../../role/domain/membershipRole.entity";
import { MembershipRoleRepository } from "../../role/domain/membershipRole.repository";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { Membership } from "../../member/domain/membership.entity";

export interface SignupTenantInput {
  tenantName: string;
  slug: string;
  ownerFirstName: string;
  ownerLastName: string;
  ownerEmail: string;
  ownerPassword: string;
}

export interface SignupTenantResult {
  tenant: {
    id: string;
    slug: string;
    name: string;
  };
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export class SignupTenantUseCase {
  constructor(
    private tenants: TenantRepository,
    private registerUser: RegisterUserUseCase,
    private hasher: PasswordHasher,
    private memberships: MembershipRepository,
    private cloneSystemRoles: CloneSystemRolesService,
    private membershipRole: MembershipRoleRepository,
  ) {}

  async execute(input: SignupTenantInput): Promise<SignupTenantResult> {
    const existing = await this.tenants.findBySlug(input.slug);
    if (existing) throw new DuplicateTenantSlugError(input.slug);

    const passwordHash = await this.hasher.hash(input.ownerPassword);

    const tenant = Tenant.create({ name: input.tenantName, slug: input.slug });

    const user = await runInTransaction(async () => {
      await this.tenants.save(tenant);

      const result = await this.registerUser.execute({
        tenantId: tenant.id,
        firstName: input.ownerFirstName,
        lastName: input.ownerLastName,
        email: input.ownerEmail,
        passwordHash,
      });
      const membership = Membership.create({
        userId: result.id,
        tenantId: tenant.id,

        type: MembershipType.OWNER,
      });

      await this.memberships.save(membership);
      const roleIdByCode = await this.cloneSystemRoles.execute(tenant.id);

      const superAdminRoleId = roleIdByCode[RoleCode.SUPER_ADMIN!];

      if (!superAdminRoleId) {
        throw new Error(
          "System role SUPER_ADMIN was not cloned for tenant " + tenant.id,
        );
      }

      const membershipRole = MembershipRole.create({
        membershipId: membership.id,
        roleId: superAdminRoleId,
      });

      await this.membershipRole.assign(membershipRole);
      tenant.activate();
      await this.tenants.save(tenant);

      return result;
    });

    await runWithTenantContext({ tenantId: tenant.id }, async () => {
      eventBus.emit("tenant.created", { ownerUserId: user.id });
    });
    await runWithTenantContext({ tenantId: tenant.id }, async () => {
      eventBus.emit("welcome.email", {
        userId: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      });
    });

    return {
      tenant: {
        id: tenant.id,
        slug: tenant.slug,
        name: tenant.name,
      },
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }
}
