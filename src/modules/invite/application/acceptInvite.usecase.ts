import { hashToken } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";

import { InviteNotFoundError } from "../domain/membershipInvite.errors";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { User } from "../../auth/domain/user.entity";
import { UserRepository } from "../../auth/domain/user.repository";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { Membership } from "../../member/domain/membership.entity";
import { BadRequestError } from "../../../errors";
import { StaffProfileRepository } from "../../staffProfile/domain/staffProfile.repository";
import { EmployeeNoService } from "../../staffProfile/domain/staffProfile.employeeNo.service";
import { StaffProfile } from "../../staffProfile/domain/staffProfile.entity";
import { MembershipRoleRepository } from "../../memberRole/domain/membershipRole.repository";
import { MembershipRole } from "../../memberRole/domain/membershipRole.entity";

export interface AcceptInviteInput {
  rawToken: string;
  password: string;
}
export interface AcceptInviteResult {}
// acceptInvite.usecase.ts
export class AcceptInviteUseCase {
  constructor(
    private invites: MembershipInviteRepository,
    private users: UserRepository,
    private memberships: MembershipRepository,
    private hasher: PasswordHasher,
    private membershipRole: MembershipRoleRepository,
    private staffProfileRepo: StaffProfileRepository,
    private readonly employeeNoService: EmployeeNoService,
  ) {}

  async execute(input: AcceptInviteInput): Promise<AcceptInviteResult> {
    const tokenHash = hashToken(input.rawToken);

    const invite = await this.invites.findByTokenHash(tokenHash);
    if (!invite) throw new InviteNotFoundError();

    invite.assertRedeemable(new Date());

    const passwordHash = await this.hasher.hash(input.password);

    const { user, membership } = await runInTransaction(async () => {
      let user = await this.users.findByEmail(invite.email);

      if (!user) {
        user = User.create({
          firstName: invite.firstName,
          lastName: invite.lastName,
          email: invite.email,
          passwordHash,
          hasChangePassword: true,
          hasPassword: true,
          ...(invite.primaryLocationId && {
            locationId: invite.primaryLocationId,
          }),
        });
        await this.users.save(user);
      }
      const existingMembership = await this.memberships.findByUserAndTenant(
        user.id,
        invite.tenantId,
      );
      if (existingMembership && existingMembership.status !== "DEACTIVATED") {
        throw new BadRequestError(
          "User already has an active membership at this tenant",
        );
      }
      const previousMembershipId =
        existingMembership?.status === "DEACTIVATED"
          ? existingMembership.id
          : undefined;

      const membership = Membership.create({
        userId: user.id,
        tenantId: invite.tenantId,
        type: invite.type,
        inviteId: invite.id,
        ...(invite.primaryDepartmentId && {
          primaryDepartmentId: invite.primaryDepartmentId,
        }),

        ...(previousMembershipId && { previousMembershipId }),

        ...(invite.primaryLocationId && {
          primaryLocationId: invite.primaryLocationId,
        }),
      });

      await this.memberships.save(membership);

      invite.accept(user.id, membership.id, new Date());
      await this.invites.save(invite);
      const inviteRoleIds = invite?.roles?.map((r) => r.roleId) ?? [];
      if (inviteRoleIds.length === 0) {
        throw new BadRequestError("invite has no roles attached");
      }

      for (const roleId of inviteRoleIds) {
        const roleExist = await this.membershipRole.findRoleById(roleId);
        if (!roleExist) {
          throw new BadRequestError("role not found");
        }
      }
      for (const roleId of inviteRoleIds) {
        const membershipRole = MembershipRole.create({
          membershipId: membership.id,
          roleId,
        });
        await this.membershipRole.assign(membership.id, roleId);
      }

      const employeeNo = await this.employeeNoService.generate(invite.tenantId);
      const staffProfile = StaffProfile.create({
        tenantId: invite.tenantId,
        membershipId: membership.id,
        employeeNo,
        locationId: invite.primaryLocationId!,
        departmentId: invite.primaryDepartmentId!,
      });

      await this.staffProfileRepo.save(staffProfile);

      return { user: user.toProps(), membership: membership.toProps() };
    });

    return { user, membership, tenantId: invite.tenantId };
  }
  async verifyinviteStatus(token: string) {
    const tokenHash = hashToken(token);
    const invite = await this.invites.findByTokenHash(tokenHash);
    if (!invite) {
      throw new InviteNotFoundError();
    }
    return invite.toProps();
  }
}
