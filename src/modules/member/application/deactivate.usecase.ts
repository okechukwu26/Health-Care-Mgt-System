import { runInTransaction } from "../../../shared/kernel/prisma";
import { MembershipRoleRepository } from "../../memberRole/domain/membershipRole.repository";

import { MembershipNotFoundError } from "../domain/membership.errors";
import { MembershipRepository } from "../domain/membership.repository";

export class DeactivateMemberUsecase {
  constructor(
    private memberRepo: MembershipRepository,
    private membershipRoles: MembershipRoleRepository,
  ) {}
  async execute(
    membershipId: string,
    tenantId: string,
    deactivatedById: string,
  ) {
    const member = await this.memberRepo.findById(membershipId, tenantId);
    if (!member) {
      throw new MembershipNotFoundError();
    }
    const currentRoles =
      await this.membershipRoles.findByMembershipWithAccess(membershipId);
    const lastKnownRoles = currentRoles.map((r) => r.role.name);

    member.deactivate(deactivatedById);
    member.setLastKnownRoles(lastKnownRoles);
    await runInTransaction(async () => {
      await this.memberRepo.save(member);
      await this.membershipRoles.deleteAllForMembership(membershipId);
    });
  }
}
