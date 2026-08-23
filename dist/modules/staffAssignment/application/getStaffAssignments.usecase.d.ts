import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
export declare class GetStaffAssignmentsUsecase {
    private assignmentRepo;
    constructor(assignmentRepo: StaffAssignmentRepository);
    getActiveForStaff(staffProfileId: string, tenantId: string): Promise<import("../domain/staffAssignment.entity").StaffAssignment[]>;
    getAllTenantAssignments(input: {
        tenantId: string;
        page: number;
        limit: number;
        locationId?: string;
        departmentId?: string;
        isActive?: string;
        isPrimary?: string;
    }): Promise<import("../domain/staffAssignment.entity").StaffAssignmentProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/staffAssignment.entity").StaffAssignment[] | []>>;
}
//# sourceMappingURL=getStaffAssignments.usecase.d.ts.map