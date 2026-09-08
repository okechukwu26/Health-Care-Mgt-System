import { MembershipNotFoundError } from "../domain/membership.errors";
import { MembershipRepository } from "../domain/membership.repository";

export class ReactivateMemberUsecase {
  constructor(private memberRepo: MembershipRepository) {}
  async execute(membershipId: string, tenantId: string) {
    const member = await this.memberRepo.findById(membershipId, tenantId);
    if (!member) {
      throw new MembershipNotFoundError();
    }
    member.activate();
    await this.memberRepo.save(member);
  }
}
