import { StaffProfileRepository } from "../domain/staffProfile.repository";
export declare class GetStaffProfileUsecase {
    private staffProfileRepo;
    constructor(staffProfileRepo: StaffProfileRepository);
    getById(id: string, tenantId: string): Promise<import("../domain/staffProfile.entity").StaffProfile>;
    getAllTenantStaff(input: {
        tenantId: string;
        page: number;
        limit: number;
        isActive?: string;
        locationId?: string;
        departmentId?: string;
    }): Promise<import("../domain/staffProfile.entity").StaffProfileProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/staffProfile.entity").StaffProfile[] | []>>;
}
//# sourceMappingURL=getStaffProfile.usecase.d.ts.map