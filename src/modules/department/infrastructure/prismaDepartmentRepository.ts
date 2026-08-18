import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { DepartmentEntity, departmentProps } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";

export class PrismaDepartmentRepository implements DepartmentRepository {
  async save(payload: DepartmentEntity) {
    await db().department.upsert({
      where: {
        id: payload.id,
      },
      create: {
        id: payload.id,
        code: payload.code,
        name: payload.name,
        description: payload.description ?? null,
        isActive: payload.isActive,
        tenantId: payload.tenantId,
        ...(payload.locationId && {
          locationId: payload.locationId,
        }),
      },
      update: {
        code: payload.code,
        name: payload.code,
        description: payload.description ?? null,
        isActive: payload.isActive,
        ...(payload.locationId && {
          locationId: payload.locationId,
        }),
      },
    });
  }
  async findById(
    id: string,
    tenantId: string,
  ): Promise<DepartmentEntity | null> {
    const row = await db().department.findUnique({
      where: {
        id,
        tenantId,
      },
      include: {
        tenant: true,
        location: true,
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async findByLocation(id: string, locationId: string, tenantId: string) {
    const row = await db().department.findUnique({
      where: {
        id,
        locationId,
        tenantId,
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async findByName(
    name: string,
    locationId: string,
    tenantId: string,
  ): Promise<DepartmentEntity | null> {
    const row = await db().department.findFirst({
      where: {
        name,
        locationId,
        tenantId,
      },
      include: {
        tenant: true,
        location: true,
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findDepartments(
    where: Prisma.DepartmentWhereInput,
    select: Prisma.DepartmentSelect,
  ): Promise<departmentProps[] | []> {
    const data = await db().department.findMany({
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
    return data.map((item) => this.toDomain(item).toProps());
  }

  async getPaginatedDepartments(
    page: number,
    limit: number,
    where: Prisma.DepartmentWhereInput,
    select: Prisma.DepartmentSelect,
  ): Promise<PaginatedResult<DepartmentEntity[] | []>> {
    return await paginate("department", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  private toDomain(row: any): DepartmentEntity {
    const props: departmentProps = {
      id: row.id,
      tenantId: row.tenantId,
      location: row.location,
      tenant: row.tenant,
      isActive: row.isActive,
      locationId: row.locationId,
      code: row.code,
      name: row.name,
      description: row.description,
      deleteAt: row.deleteAt,
    };

    return DepartmentEntity.reconstitute(props);
  }
}
