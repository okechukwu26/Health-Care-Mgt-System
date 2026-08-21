import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfile } from "../domain/staffProfile.entity";
import { StaffProfileAlreadyExistsError } from "../domain/staffProfile.errors";
import { EmployeeNoService } from "../domain/staffProfile.employeeNo.service";
import { LocationRepository } from "../../location/domain/location.repository";
import { DepartmentRepository } from "../../department/domain/department.repository";
import { BadRequestError } from "../../../errors";

export class CreateStaffProfileUsecase {
  constructor(
    private staffProfileRepo: StaffProfileRepository,
    private readonly employeeNoService: EmployeeNoService,
    private locationRepo: LocationRepository,
    private departmentRepo: DepartmentRepository,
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
    if (input.locationId) {
      const location = await this.locationRepo.findLocationById(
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
