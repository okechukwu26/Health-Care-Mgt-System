import { configs } from "../../../config/app.config";
import { BadRequestError } from "../../../errors";
import {
  FeatureKey,
  LimitKey,
  MembershipStatus,
  MembershipType,
} from "../../../generated/prisma/enums";

import { eventBus } from "../../../shared/kernel/eventBus";
import {
  generateInviteToken,
  hashToken,
} from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { DuplicateMembershipError } from "../../member/domain/membership.errors";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { MembershipInvite } from "../domain/membershipInvite.entity";
import { DuplicatePendingInviteError } from "../domain/membershipInvite.errors";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { TenantRepository } from "../../tenant/domain/tenant.repository";

import { UserRepository } from "../../auth/domain/user.repository";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { LocationRepository } from "../../location/domain/location.repository";
import { MembershipInviteRole } from "../domain/membershipInviteRole.entity";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";
import { DepartmentRepository } from "../../department/domain/department.repository";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { Membership } from "../../member/domain/membership.entity";
import { MembershipRoleRepository } from "../../memberRole/domain/membershipRole.repository";

export interface SendInviteInput {
  email: string;
  tenantId: string;
  roleId: string;
  locationId?: string;
  departmentId?: string;
  invitedById: string;
  firstName: string;
  lastName: string;
  type: MembershipType;
}

// sendInvite.usecase.ts
export class SendInviteUseCase {
  constructor(
    private users: UserRepository,
    private invites: MembershipInviteRepository,
    private memberships: MembershipRepository,
    private tenantRepo: TenantRepository,
    private membershipRole: MembershipRoleRepository,
    private location: LocationRepository,
    private membershipInviteRole: membershipInviteRoleRepository,
    private departmentRepo: DepartmentRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) {}

  async execute(input: SendInviteInput): Promise<void> {
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: input.tenantId,
      limitKey: LimitKey.MAX_STAFF,
    });
    const existing = await this.invites.findPendingByEmailAndTenant(
      input.email,
      input.tenantId,
    );
   
    if (existing) throw new DuplicatePendingInviteError(input.email);
    const tenant = await this.tenantRepo.findById(input.tenantId);
    if (!tenant) {
      throw new TenantNotFoundError(input.tenantId);
    }
    const user = await this.users.findById(input.invitedById);
    if (!user) {
      throw new BadRequestError("invited user not found");
    }

    const existingUser = await this.users.findByEmail(input.email);
    let previousMembership: Membership | null = null;
    if (existingUser) {
      const existingMembership = await this.memberships.findByUserAndTenant(
        existingUser.id,
        input.tenantId,
      );
      if (existingMembership) {
        if (existingMembership.status !== MembershipStatus.DEACTIVATED) {
          throw new DuplicateMembershipError();
        }
        previousMembership = existingMembership;
      }
    }
    const INVITE_TTL_HOURS = 24;
    const role = await this.membershipRole.findRoleById(input.roleId);
    if (!role) {
      throw new BadRequestError("role not found");
    }
    if (input.locationId) {
      const location = await this.location.findLocationById(
        input.locationId,
        input.tenantId,
      );
      if (!location) {
        throw new BadRequestError("location not found");
      }
    }
    if (input.departmentId && input.locationId) {
      const department = await this.departmentRepo.findByLocation(
        input.departmentId,
        input.locationId,
        input.tenantId,
      );
      if (!department) {
        throw new BadRequestError("department not found");
      }
    }

    const rawToken = generateInviteToken();
    const tokenHash = hashToken(rawToken);
    await runInTransaction(async () => {
      // Re-check inside the transaction to prevent concurrent double-submit duplicates
      const pendingInsideTx = await this.invites.findPendingByEmailAndTenant(
        input.email,
        input.tenantId,
      );
      if (pendingInsideTx) throw new DuplicatePendingInviteError(input.email);

      const invite = MembershipInvite.create({
        tenantId: input.tenantId,
        email: input.email,
        type: input.type,
        tokenHash,
        // ...(previousMembership && {
        //   previousMembershipId: previousMembership?.id!,
        // }),
        invitedById: input.invitedById,
        firstName: input.firstName,
        lastName: input.lastName,
        ttlHours: INVITE_TTL_HOURS,
        ...(input.locationId && {
          primaryLocationId: input.locationId,
        }),
        ...(input.departmentId && {
          departmentId: input.departmentId,
        }),
      });
    
      await this.invites.save(invite);
      const memberInviteRole = MembershipInviteRole.create({
        membershipInviteId: invite.id,
        roleId: input.roleId,
        ...(input.locationId && {
          locationId: input.locationId,
        }),
      });
      await this.membershipInviteRole.save(memberInviteRole);

      return invite;
    });

    const inviteLink = `${configs.APP_URL}/invite?token=${rawToken}`;
    await runWithTenantContext({ tenantId: input.tenantId }, async () => {
      eventBus.emit("invite.email", {
        tenantName: tenant.name,
        inviterName: `${user.firstName} ${user.lastName}`,
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        inviteUrl: inviteLink,
        type: input.type,
        role: role.name,
        expiresInHours: INVITE_TTL_HOURS,
      });
    });
  }
}
