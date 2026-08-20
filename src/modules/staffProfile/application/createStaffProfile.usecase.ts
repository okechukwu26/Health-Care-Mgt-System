import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfile } from "../domain/staffProfile.entity";
import { StaffProfileAlreadyExistsError } from "../domain/staffProfile.errors";
import { EmployeeNoService } from "../domain/staffProfile.employeeNo.service";

export class CreateStaffProfileUsecase {
  constructor(
    private staffProfileRepo: StaffProfileRepository,
    private readonly employeeNoService: EmployeeNoService,
  ) {}

  async execute(input: {
    tenantId: string;
    membershipId: string;

    locationId?: string;
    departmentId?: string;
    jobTitle?: string;
    specialty?: string;
    licenseNumber?: string;
    employmentType?: string;
    hireDate?: Date;
  }): Promise<StaffProfile> {
    const existing = await this.staffProfileRepo.findByMembershipId(
      input.membershipId,
      input.tenantId,
    );
    if (existing) throw new StaffProfileAlreadyExistsError();
    const employeeNo = await this.employeeNoService.generate(input.tenantId);

    const profile = StaffProfile.create({ ...input, employeeNo });
    return this.staffProfileRepo.save(profile);
  }
}
