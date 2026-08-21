import { NotFoundError } from "../../../errors";
import { StaffProfileRepository } from "../domain/staffProfile.repository";

// Only routes that need a staff context check for it
export class GetMyStaffProfileUseCase {
  constructor(private staffRepo: StaffProfileRepository) {}
  async execute(membershipId: string, tenantId: string) {
    const profile = await this.staffRepo.findByMembershipId(
      membershipId,
      tenantId,
    );

    if (!profile) {
      throw new NotFoundError("No staff profile associated with your account.");
    }

    return profile;
  }
}
