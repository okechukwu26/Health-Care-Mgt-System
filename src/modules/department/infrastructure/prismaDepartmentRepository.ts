import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  DepartmentEntity,
  departmentProps,
  DepartmentImageProps,
} from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";

export class PrismaDepartmentRepository implements DepartmentRepository {
  async save(payload: DepartmentEntity) {
    const images = payload.departmentImages;

    await db().department.upsert({
      where: {
        id: payload.id,
      },
      create: {
        id: payload.id,
        code: payload.code,
        name: payload.name,
        description: payload.description ?? null,
        memberCreatedById: payload.memberCreatedById,
        isActive: payload.isActive,
        tenantId: payload.tenantId,
        ...(payload.locationId && {
          locationId: payload.locationId,
        }),
        ...(images?.length && {
          departmentImages: {
            create: images.map((img: any) => ({
              url: img.url,
              fileName: img.fileName,
              mimeType: img.mimeType,
              size: img.size,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
        }),
      },
      update: {
        name: payload.name, // fixed — was payload.code
        description: payload.description ?? null,
        isActive: payload.isActive,
        ...(payload.locationId && {
          locationId: payload.locationId,
        }),

        ...(images?.length && {
          departmentImages: {
            create: images.map((img: any) => ({
              url: img.url,
              fileName: img.fileName,
              mimeType: img.mimeType,
              size: img.size,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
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
        departmentImages: {
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async getDepartmentStats(tenantId: string) {
    const [active, inActive] = await Promise.all([
      db().department.count({
        where: {
          tenantId,
          isActive: true,
        },
      }),
      db().department.count({
        where: {
          tenantId,
          isActive: false,
        },
      }),
    ]);
    return { active, inActive };
  }
  async findByCode(
    code: string,
    tenantId: string,
  ): Promise<DepartmentEntity | null> {
    const department = await db().department.findFirst({
      where: {
        code,
        tenantId,
      },
    });

    return department ? this.toDomain(department) : null;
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
        departmentImages: {
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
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
  async findDepartmentByLocationId(
    locationId: string,
    tenantId: string,
  ): Promise<departmentProps[] | []> {
    const row = await db().department.findMany({
      where: {
        tenantId,
        locationId,
      },
      select: {
        id: true,
        name: true,
      },
    });
    return row.map((item) => this.toDomain(item).toProps());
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
      memberCreatedById: row.memberCreatedById,
      memberCreatedBy: row.memberCreatedBy,
      deleteAt: row.deletedAt, // fixed — was row.deleteAt (undefined)
      departmentImages: row.departmentImages
        ? row.departmentImages.map((img: any) => ({
            id: img.id,
            url: img.url,
            fileName: img.fileName ?? undefined,
            mimeType: img.mimeType ?? undefined,
            size: img.size ?? undefined,
            sortOrder: img.sortOrder,
            isPrimary: img.isPrimary,
          }))
        : undefined,
    };

    return DepartmentEntity.reconstitute(props);
  }
}
