import { isPrimary } from "node:cluster";
import { Prisma } from "../../../generated/prisma/client";
import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";

export class GetStaffProfileUsecase {
  constructor(private staffProfileRepo: StaffProfileRepository) {}

  async getById(id: string, tenantId: string) {
    const profile = await this.staffProfileRepo.findById(id, tenantId);
    if (!profile) throw new StaffProfileNotFoundError();
    return profile.toProps();
  }

  async getByMembershipId(membershipId: string, tenantId: string) {
    const profile = await this.staffProfileRepo.findByMembershipId(
      membershipId,
      tenantId,
    );
    if (!profile) throw new StaffProfileNotFoundError();
    return profile.toProps();
  }

  async getAllTenantStaff(input: {
    tenantId: string;
    page: number;
    limit: number;
    isActive?: string;
    locationId?: string;
    departmentId?: string;
    search?: string;
  }) {
    const { page, limit, isActive, departmentId, locationId, search } = input;
    let where: Prisma.StaffProfileWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
    };
    console.log(search);

    if (input.isActive !== undefined) {
      where.isActive = input.isActive === "true";
    }
    if (input.locationId) {
      where.locationId = input.locationId;
    }
    if (input.departmentId) {
      where.departmentId = input.departmentId;
    }
    if (search) {
      where.OR = [
        {
          employeeNo: {
            contains: search,
          },
        },
        {
          membership: {
            user: {
              firstName: {
                contains: search,
              },
            },
          },
        },
        {
          membership: {
            user: {
              lastName: {
                contains: search,
              },
            },
          },
        },
      ];
    }
    const select: Prisma.StaffProfileSelect = {
      id: true,
      locationId: true,
      departmentId: true,

      department: true,
      membership: {
        select: {
          id: true,
          type: true,
          primaryLocation: {
            select: {
              id: true,
              name: true,
            },
          },
          primaryDepartment: {
            select: {
              id: true,
              name: true,
            },
          },
          roles: {
            select: {
              role: {
                select: {
                  name: true,
                },
              },
            },
          },
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              profileUrl: true,
            },
          },
        },
      },
      location: true,
      jobTitle: true,
      employeeNo: true,
      employmentType: true,
      hireDate: true,
      specialty: true,
      isActive: true,
      licenseNumber: true,
      terminationDate: true,
    };

    if (!input.page || !input.limit) {
      return this.staffProfileRepo.getTenantStaff(where, select);
    }

    return this.staffProfileRepo.getPaginatedTenantStaff(
      input.page,
      input.limit,
      where,
      select,
    );
  }
}
