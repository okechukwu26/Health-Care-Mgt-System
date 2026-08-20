import { Prisma } from "../../../generated/prisma/client";
import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";

export class GetStaffAssignmentsUsecase {
  constructor(private assignmentRepo: StaffAssignmentRepository) {}

  async getActiveForStaff(staffProfileId: string, tenantId: string) {
    return this.assignmentRepo.findActiveByStaffProfileId(
      staffProfileId,
      tenantId,
    );
  }

  async getAllTenantAssignments(input: {
    tenantId: string;
    page: number;
    limit: number;
    locationId?: string;
    departmentId?: string;
    isActive?: string;
  }) {
    let where: Prisma.StaffAssignmentWhereInput = {
      tenantId: input.tenantId,
    };

    if (input.locationId) where.locationId = input.locationId;
    if (input.departmentId) where.departmentId = input.departmentId;
    if (input.isActive !== undefined) {
      where.isActive = input.isActive === "true";
    }

    return this.assignmentRepo.getPaginatedTenantAssignments(
      input.page,
      input.limit,
      where,
    );
  }
}
