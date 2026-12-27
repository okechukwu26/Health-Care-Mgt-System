import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
import { StaffAssignmentNotFoundError } from "../domain/staffAssignment.errors";

export class EndStaffAssignmentUsecase {
  constructor(private assignmentRepo: StaffAssignmentRepository) {}

  async execute(id: string, tenantId: string, endDate?: Date) {
    const assignment = await this.assignmentRepo.findById(id, tenantId);
    if (!assignment) throw new StaffAssignmentNotFoundError();

    assignment.end(endDate);
    const saved = await this.assignmentRepo.save(assignment);
    return saved.toProps();
  }
}
