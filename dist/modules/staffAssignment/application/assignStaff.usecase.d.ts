import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
import { StaffAssignment } from "../domain/staffAssignment.entity";
export declare class AssignStaffUsecase {
    private assignmentRepo;
    constructor(assignmentRepo: StaffAssignmentRepository);
    execute(input: {
        tenantId: string;
        staffProfileId: string;
        locationId: string;
        departmentId?: string;
        isPrimary?: boolean;
        startDate?: Date;
    }): Promise<StaffAssignment>;
    makePrimary(id: string, tenantId: string): Promise<void>;
    makeSecondary(id: string, tenantId: string): Promise<void>;
}
//# sourceMappingURL=assignStaff.usecase.d.ts.map