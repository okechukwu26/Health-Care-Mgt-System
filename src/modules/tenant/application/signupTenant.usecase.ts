import { Tenant } from "../domain/tenant.entity";
import { TenantRepository } from "../domain/tenant.repository";
import { DuplicateTenantSlugError } from "../domain/tenant.errors";
import { RegisterUserUseCase } from "../../auth/application/registerUser.usecase";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { runInTransaction } from "../../../shared/kernel/prisma";

import { Currency, MembershipType } from "../../../generated/prisma/enums";
import { CloneSystemRolesService } from "../../auth/application/cloneSystemRoles.service";
import { RoleCode } from "../../role/roleEnum";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { Membership } from "../../member/domain/membership.entity";
import { BadRequestError } from "../../../errors";
import { StaffProfileRepository } from "../../staffProfile/domain/staffProfile.repository";
import { StaffProfile } from "../../staffProfile/domain/staffProfile.entity";
import { EmployeeNoService } from "../../staffProfile/domain/staffProfile.employeeNo.service";
import { MembershipRoleRepository } from "../../memberRole/domain/membershipRole.repository";
import { MembershipRole } from "../../memberRole/domain/membershipRole.entity";

export interface SignupTenantInput {
  tenantName: string;
  slug?: string;
  ownerFirstName: string;
  ownerLastName: string;
  ownerEmail: string;
  ownerPassword: string;
  currency?: Currency;
  country?: string;
  timezone?: string;
}

export interface SignupTenantResult {
  tenant: {
    id: string;
    name: string;
    slug: string;
    defaultCurrency?: string;
  };
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

function generateTenantSlug(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // strip anything that isn't alphanumeric/space/hyphen
    .replace(/\s+/g, "-") // spaces -> hyphens
    .replace(/-+/g, "-") // collapse repeated hyphens
    .replace(/^-|-$/g, "") // trim leading/trailing hyphens
    .slice(0, 40); // keep it reasonably short before the suffix

  const suffix = Math.random().toString(36).substring(2, 7);
  return base ? `${base}-${suffix}` : suffix;
}

export class SignupTenantUseCase {
  constructor(
    private tenants: TenantRepository,
    private registerUser: RegisterUserUseCase,
    private hasher: PasswordHasher,
    private memberships: MembershipRepository,
    private cloneSystemRoles: CloneSystemRolesService,
    private membershipRole: MembershipRoleRepository,
    private staffProfileRepo: StaffProfileRepository,
    private readonly employeeNoService: EmployeeNoService,
  ) {}

  async execute(input: SignupTenantInput): Promise<SignupTenantResult> {
    const passwordHash = await this.hasher.hash(input.ownerPassword);
    const slug = await this.generateUniqueSlug(input.tenantName);
    const tenant = Tenant.create({
      name: input.tenantName,
      slug,
      defaultCurrency: input.currency || "USD",
      defaultTimezone: input.timezone || "UTC",
    });

    const user = await runInTransaction(async () => {
      await this.tenants.save(tenant);

      const result = await this.registerUser.execute({
        tenantId: tenant.id,
        firstName: input.ownerFirstName,
        lastName: input.ownerLastName,
        email: input.ownerEmail.toLowerCase(),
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
      const employeeNo = await this.employeeNoService.generate(tenant.id);
      const staffProfile = StaffProfile.create({
        tenantId: tenant.id,
        membershipId: membership.id,
        employeeNo,
      });

      await this.staffProfileRepo.save(staffProfile);

      await this.membershipRole.assign(membership.id, superAdminRoleId);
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
        slug,
        name: tenant.name,
        defaultCurrency: tenant.toProps().defaultCurrency,
      },
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  private async generateUniqueSlug(tenantName: string): Promise<string> {
    const MAX_ATTEMPTS = 5;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const slug = generateTenantSlug(tenantName);
      const existing = await this.tenants.findBySlug(slug);
      if (!existing) return slug;
    }

    throw new BadRequestError(
      "Failed to generate a unique tenant slug. Please try again.",
    );
  }
}
