import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";

export class UpdateStaffProfileUsecase {
  constructor(private staffProfileRepo: StaffProfileRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      jobTitle?: string;
      specialty?: string;
      licenseNumber?: string;
      employmentType?: string;
      locationId?: string;
      departmentId?: string;
    },
  ) {
    const profile = await this.staffProfileRepo.findById(id, tenantId);
    console.log(profile);
    if (!profile) throw new StaffProfileNotFoundError();

    profile.updateDetails(input);
    return this.staffProfileRepo.save(profile);
  }
}
