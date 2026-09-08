import { MembershipNotFoundError } from "../domain/membership.errors";
import { MembershipRepository } from "../domain/membership.repository";

export class SuspendUsecase {
  constructor(private membershipRepo: MembershipRepository) {}
  async execute(membershipId: string, tenantId: string) {
    const member = await this.membershipRepo.findById(membershipId, tenantId);

    if (!member) {
      throw new MembershipNotFoundError();
    }
    member.suspend();
    await this.membershipRepo.save(member);
  }
}
