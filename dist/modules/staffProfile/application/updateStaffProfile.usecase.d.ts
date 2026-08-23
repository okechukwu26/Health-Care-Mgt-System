import { StaffProfileRepository } from "../domain/staffProfile.repository";
export declare class UpdateStaffProfileUsecase {
    private staffProfileRepo;
    constructor(staffProfileRepo: StaffProfileRepository);
    execute(id: string, tenantId: string, input: {
        jobTitle?: string;
        specialty?: string;
        licenseNumber?: string;
        employmentType?: string;
        locationId?: string;
        departmentId?: string;
    }): Promise<import("../domain/staffProfile.entity").StaffProfile>;
}
//# sourceMappingURL=updateStaffProfile.usecase.d.ts.map