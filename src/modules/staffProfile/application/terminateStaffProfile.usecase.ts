import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";

export class TerminateStaffProfileUsecase {
  constructor(private staffProfileRepo: StaffProfileRepository) {}

  async execute(id: string, tenantId: string, terminationDate?: Date) {
    const profile = await this.staffProfileRepo.findById(id, tenantId);
    if (!profile) throw new StaffProfileNotFoundError();

    profile.terminate(terminationDate);
    return this.staffProfileRepo.save(profile);
  }
}
