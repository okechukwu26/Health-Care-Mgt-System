import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";

export class UpdateStaffProfileUsecase {
  constructor(private staffProfileRepo: StaffProfileRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      jobTitle?: string | null;
      specialty?: string | null;
      licenseNumber?: string | null;
      employmentType?: string | null;
      locationId?: string | null;
      departmentId?: string | null;
      hireDate?: Date | string | null;
      isActive?: boolean;
    },
  ) {
    const profile = await this.staffProfileRepo.findById(id, tenantId);

    if (!profile) throw new StaffProfileNotFoundError();

    profile.updateDetails(input);
    const saved = await this.staffProfileRepo.save(profile);
    return saved.toProps();
  }
}
