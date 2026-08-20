import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
import { StaffAssignment } from "../domain/staffAssignment.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";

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
}
