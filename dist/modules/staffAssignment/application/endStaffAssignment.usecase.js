import { StaffAssignmentNotFoundError } from "../domain/staffAssignment.errors";
export class EndStaffAssignmentUsecase {
    assignmentRepo;
    constructor(assignmentRepo) {
        this.assignmentRepo = assignmentRepo;
    }
    async execute(id, tenantId, endDate) {
        const assignment = await this.assignmentRepo.findById(id, tenantId);
        if (!assignment)
            throw new StaffAssignmentNotFoundError();
        assignment.end(endDate);
        return this.assignmentRepo.save(assignment);
    }
}
//# sourceMappingURL=endStaffAssignment.usecase.js.map