import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
export declare class EndStaffAssignmentUsecase {
    private assignmentRepo;
    constructor(assignmentRepo: StaffAssignmentRepository);
    execute(id: string, tenantId: string, endDate?: Date): Promise<import("../domain/staffAssignment.entity").StaffAssignment>;
}
//# sourceMappingURL=endStaffAssignment.usecase.d.ts.map