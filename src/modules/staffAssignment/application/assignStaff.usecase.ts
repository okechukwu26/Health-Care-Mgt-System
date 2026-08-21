import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
import { StaffAssignment } from "../domain/staffAssignment.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { StaffAssignmentNotFoundError } from "../domain/staffAssignment.errors";
import { BadRequestError } from "../../../errors";

export class AssignStaffUsecase {
  constructor(private assignmentRepo: StaffAssignmentRepository) {}

  async execute(input: {
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string;
    isPrimary?: boolean;
    startDate?: Date;
  }): Promise<StaffAssignment> {
    const assignment = StaffAssignment.create(input);

    return runInTransaction(async () => {
      if (input.isPrimary) {
        await this.assignmentRepo.unsetPrimaryForStaff(input.staffProfileId);
      }
      return this.assignmentRepo.save(assignment);
    });
  }
  async makePrimary(id: string, tenantId: string) {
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
  async makeSecondary(id: string, tenantId: string) {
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
