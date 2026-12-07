import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Prisma } from "../../../generated/prisma/client";
import {
  StaffAssignment,
  StaffAssignmentProps,
} from "../domain/staffAssignment.entity";
import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";

const assignmentInclude = {
  location: {
    select: { id: true, name: true, code: true, city: true, state: true },
  },
  department: {
    select: { id: true, name: true, code: true },
  },
} satisfies Prisma.StaffAssignmentInclude;

export class PrismaStaffAssignmentRepository
  implements StaffAssignmentRepository
{
  async save(assignment: StaffAssignment): Promise<StaffAssignment> {
    const props = assignment.toProps();
    const row = await db().staffAssignment.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        staffProfileId: props.staffProfileId,
        locationId: props.locationId,
        departmentId: props.departmentId,
        isPrimary: props.isPrimary,
        isActive: props.isActive,
        startDate: props.startDate,
        endDate: props.endDate,
      },
      update: {
        isPrimary: props.isPrimary,
        isActive: props.isActive,
        endDate: props.endDate,
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
      include: assignmentInclude,
    });
    return this.toDomain(row);
  }

  async findById(
    id: string,
    tenantId: string,
  ): Promise<StaffAssignment | null> {
    const row = await db().staffAssignment.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: assignmentInclude,
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment[]> {
    const rows = await db().staffAssignment.findMany({
      where: { staffProfileId, tenantId, isActive: true, deletedAt: null },
      orderBy: [{ isPrimary: "desc" }, { startDate: "desc" }],
      include: assignmentInclude,
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findAllByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment[]> {
    const rows = await db().staffAssignment.findMany({
      where: { staffProfileId, tenantId, deletedAt: null },
      orderBy: [
        { isActive: "desc" },
        { isPrimary: "desc" },
        { startDate: "desc" },
      ],
      include: assignmentInclude,
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findDuplicateActive(
    staffProfileId: string,
    locationId: string,
    departmentId: string | null,
    tenantId: string,
  ): Promise<StaffAssignment | null> {
    const row = await db().staffAssignment.findFirst({
      where: {
        staffProfileId,
        locationId,
        departmentId,
        tenantId,
        isActive: true,
        deletedAt: null,
      },
      include: assignmentInclude,
    });
    return row ? this.toDomain(row) : null;
  }

  async findActivePrimary(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment | null> {
    const row = await db().staffAssignment.findFirst({
      where: {
        staffProfileId,
        tenantId,
        isPrimary: true,
        isActive: true,
        deletedAt: null,
      },
      include: assignmentInclude,
    });
    return row ? this.toDomain(row) : null;
  }

  async getPaginatedTenantAssignments(
    page: number,
    limit: number,
    where: Prisma.StaffAssignmentWhereInput,
    select: Prisma.StaffAssignmentSelect,
  ): Promise<PaginatedResult<StaffAssignment[] | []>> {
    return paginate("staffAssignment", {
      page,
      limit,
      where: { ...where, deletedAt: null },
      select,
      orderBy: [{ isActive: "desc" }, { isPrimary: "desc" }, { startDate: "desc" }],
    });
  }

  async getTenantAssignments(
    where: Prisma.StaffAssignmentWhereInput,
    select: Prisma.StaffAssignmentSelect,
  ) {
    const row = await db().staffAssignment.findMany({
      where,
      select,
    });

    return row.length ? row.map((item) => this.toDomain(item).toProps()) : [];
  }

  async unsetPrimaryForStaff(
    staffProfileId: string,
    excludeAssignmentId?: string,
  ): Promise<void> {
    await db().staffAssignment.updateMany({
      where: {
        staffProfileId,
        isPrimary: true,
        isActive: true,
        deletedAt: null,
        ...(excludeAssignmentId && { id: { not: excludeAssignmentId } }),
      },
      data: { isPrimary: false },
    });
  }

  private toDomain(row: any): StaffAssignment {
    const props: StaffAssignmentProps = {
      id: row.id,
      tenantId: row.tenantId,
      staffProfileId: row.staffProfileId,
      locationId: row.locationId,
      departmentId: row.departmentId,
      isPrimary: row.isPrimary,
      isActive: row.isActive,
      startDate: row.startDate,
      endDate: row.endDate,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      location: row.location,
      department: row.department,
      membership: row.membership,
      staffProfile: row.staffProfile,
    };
    return StaffAssignment.reconstitute(props);
  }
}
