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
    isPrimary?: string;
  }) {
    let where: Prisma.StaffAssignmentWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
    };

    if (input.locationId) where.locationId = input.locationId;
    if (input.departmentId) where.departmentId = input.departmentId;
    if (input.isActive !== undefined) {
      where.isActive = input.isActive === "true";
    }
    if (input.isPrimary !== undefined) {
      where.isPrimary = input.isPrimary === "true";
    }
    const select: Prisma.StaffAssignmentSelect = {
      id: true,
      isPrimary: true,
      isActive: true,
      startDate: true,
      endDate: true,
      staffProfile: {
        select: {
          id: true,
          membership: {
            select: {
              id: true,
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
            },
          },
        },
      },
      location: {
        select: {
          id: true,
          name: true,
          city: true,
          code: true,
          country: true,
          stateProvince: true,
        },
      },
      department: {
        select: {
          id: true,
          code: true,
          name: true,
          description: true,
        },
      },
    };

    if (!input.page || !input.limit) {
      return this.assignmentRepo.getTenantAssignments(where, select);
    }
    return this.assignmentRepo.getPaginatedTenantAssignments(
      input.page,
      input.limit,
      where,
      select,
    );
  }
}
