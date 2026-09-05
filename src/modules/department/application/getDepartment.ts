import { BadRequestError } from "../../../errors";
import { Prisma } from "../../../generated/prisma/client";
import { departmentProps } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";

interface departmentQuery {
  page?: number;
  limit?: number;
  search: string;
  status?: string;
  locationId?: string;
  tenantId: string;
}
export class GetDepartmentUseCase {
  constructor(private departmentRepo: DepartmentRepository) {}

  async getAllDepartments(payload: departmentQuery) {
    const { tenantId, page, limit, search, locationId, status } = payload;
    const isActive = Boolean(status && status === "true");

    const where: Prisma.DepartmentWhereInput = {
      tenantId,
      isActive: isActive,
    };
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
          },
        },
        {
          code: {
            contains: search,
          },
        },
      ];
    }

    if (locationId) {
      where.locationId = locationId;
    }
    const select: Prisma.DepartmentSelect = {
      id: true,
      code: true,
      name: true,
      description: true,
      createdAt: true,
      location: {
        select: {
          name: true,
          type: true,
          country: {
            select: {
              name: true,
            },
          },
          state: {
            select: {
              name: true,
            },
          },
          city: {
            select: {
              name: true,
            },
          },
        },
      },
      locationId: true,
      tenant: true,
      tenantId: true,
      isActive: true,
      departmentImages: true,
      memberCreatedBy: true,
    };

    if (!page || !limit) {
      return await this.departmentRepo.findDepartments(where, select);
    }

    return await this.departmentRepo.getPaginatedDepartments(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }
  async getDepartment(id: string, tenantId: string): Promise<departmentProps> {
    const department = await this.departmentRepo.findById(id, tenantId);
    if (!department) {
      throw new BadRequestError("department not found");
    }
    return department.toProps();
  }
  async getDepartmentStats(tenantId: string) {
    return this.departmentRepo.getDepartmentStats(tenantId);
  }
  async getDepartmentByLocationId(locationId: string, tenantId: string) {
    return this.departmentRepo.findDepartmentByLocationId(locationId, tenantId);
  }
}
