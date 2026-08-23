import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfile } from "../domain/staffProfile.entity";
import { EmployeeNoService } from "../domain/staffProfile.employeeNo.service";
import { LocationRepository } from "../../location/domain/location.repository";
import { DepartmentRepository } from "../../department/domain/department.repository";
export declare class CreateStaffProfileUsecase {
    private staffProfileRepo;
    private readonly employeeNoService;
    private locationRepo;
    private departmentRepo;
    constructor(staffProfileRepo: StaffProfileRepository, employeeNoService: EmployeeNoService, locationRepo: LocationRepository, departmentRepo: DepartmentRepository);
    execute(input: {
        tenantId: string;
        membershipId: string;
        locationId?: string;
        departmentId?: string;
        jobTitle?: string;
        specialty?: string;
        licenseNumber?: string;
        employmentType?: string;
        hireDate?: Date;
    }): Promise<StaffProfile>;
}
//# sourceMappingURL=createStaffProfile.usecase.d.ts.map