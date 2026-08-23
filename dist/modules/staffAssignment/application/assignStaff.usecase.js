import { StaffAssignment } from "../domain/staffAssignment.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { StaffAssignmentNotFoundError } from "../domain/staffAssignment.errors";
import { BadRequestError } from "../../../errors";
export class AssignStaffUsecase {
    assignmentRepo;
    constructor(assignmentRepo) {
        this.assignmentRepo = assignmentRepo;
    }
    async execute(input) {
        const assignment = StaffAssignment.create(input);
        return runInTransaction(async () => {
            if (input.isPrimary) {
                await this.assignmentRepo.unsetPrimaryForStaff(input.staffProfileId);
            }
            return this.assignmentRepo.save(assignment);
        });
    }
    async makePrimary(id, tenantId) {
        const assignment = await this.assignmentRepo.findById(id, tenantId);
        if (!assignment) {
            throw new StaffAssignmentNotFoundError();
        }
        if (assignment.isPrimary) {
            throw new BadRequestError("assignment is already a primary assignment");
        }
        assignment.makePrimary();
        await this.assignmentRepo.save(assignment);
    }
    async makeSecondary(id, tenantId) {
        const assignment = await this.assignmentRepo.findById(id, tenantId);
        if (!assignment) {
            throw new StaffAssignmentNotFoundError();
        }
        if (!assignment.isPrimary) {
            throw new BadRequestError("assignment is already a secondary assignment");
        }
        assignment.makeSecondary();
        await this.assignmentRepo.save(assignment);
    }
}
//# sourceMappingURL=assignStaff.usecase.js.map