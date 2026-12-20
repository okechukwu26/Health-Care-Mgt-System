import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { StaffProfile, StaffProfileProps } from "../domain/staffProfile.entity";
import { StaffProfileRepository } from "../domain/staffProfile.repository";
import {
  DuplicateEmployeeNoError,
  StaffProfileAlreadyExistsError,
} from "../domain/staffProfile.errors";

export class PrismaStaffProfileRepository implements StaffProfileRepository {
  async save(profile: StaffProfile): Promise<StaffProfile> {
    const props = profile.toProps();
    try {
      const row = await db().staffProfile.upsert({
        where: { id: props.id },
        create: {
          id: props.id,
          tenantId: props.tenantId,
          membershipId: props.membershipId,
          employeeNo: props.employeeNo,
          locationId: props.locationId,
          departmentId: props.departmentId,
          jobTitle: props.jobTitle,
          specialty: props.specialty,
          licenseNumber: props.licenseNumber,
          employmentType: props.employmentType,
          hireDate: props.hireDate,
          terminationDate: props.terminationDate,
          isActive: props.isActive,
        },
        update: {
          locationId: props.locationId,
          departmentId: props.departmentId,
          jobTitle: props.jobTitle,
          specialty: props.specialty,
          licenseNumber: props.licenseNumber,
          employmentType: props.employmentType,
          isActive: props.isActive,
          terminationDate: props.terminationDate,
          deletedAt: props.deletedAt,
          updatedAt: props.updatedAt,
          hireDate: props.hireDate,
        },
      });
      return this.toDomain(row);
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        const target = (err.meta?.target as string[]) ?? [];
        if (target.includes("membershipId")) {
          throw new StaffProfileAlreadyExistsError();
        }
        throw new DuplicateEmployeeNoError();
      }
      throw err;
    }
  }

  async findById(id: string, tenantId: string): Promise<StaffProfile | null> {
    const row = await db().staffProfile.findFirst({
      where: { id, tenantId, deletedAt: null },
      select: {
        id: true,
        tenantId: true,
        membershipId: true,
        employeeNo: true,
        locationId: true,
        departmentId: true,
        jobTitle: true,
        specialty: true,
        licenseNumber: true,
        employmentType: true,
        hireDate: true,
        terminationDate: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        location: true,
        department: true,
        membership: { select: { id: true, type: true, user: true } },
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByMembershipId(
    membershipId: string,
    tenantId: string,
  ): Promise<StaffProfile | null> {
    const row = await db().staffProfile.findFirst({
      where: { membershipId, tenantId, deletedAt: null },
      include: {
        location: true,
        department: true,
        membership: {
          select: {
            id: true,
            type: true,
            primaryLocation: { select: { id: true, name: true } },
            primaryDepartment: { select: { id: true, name: true } },
            roles: { select: { role: { select: { name: true } } } },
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
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByEmployeeNo(
    employeeNo: string,
    tenantId: string,
  ): Promise<StaffProfile | null> {
    const row = await db().staffProfile.findFirst({
      where: { employeeNo, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async getPaginatedTenantStaff(
    page: number,
    limit: number,
    where: Prisma.StaffProfileWhereInput,
    select: Prisma.StaffProfileSelect,
  ): Promise<PaginatedResult<StaffProfile[] | []>> {
    return paginate("staffProfile", {
      page,
      limit,
      select,
      where: { ...where },
      orderBy: { createdAt: "desc" },
    });
  }
  async getTenantStaff(
    where: Prisma.StaffProfileWhereInput,
    select: Prisma.StaffProfileSelect,
  ): Promise<StaffProfileProps[] | []> {
    const row = await db().staffProfile.findMany({
      where,
      select,
    });
    return row ? row.map((item) => this.toDomain(item).toProps()) : [];
  }
  async update(
    id: string,
    data: Partial<{
      jobTitle: string | null;
      specialty: string | null;
      licenseNumber: string | null;
      employmentType: string | null;
      locationId: string | null;
      departmentId: string | null;
      isActive: boolean;
      terminationDate: Date | null;
      deletedAt: Date | null;
    }>,
  ): Promise<void> {
    await db().staffProfile.update({
      where: { id },
      data,
    });
  }

  private toDomain(row: any): StaffProfile {
    const props: StaffProfileProps = {
      id: row.id,
      tenantId: row.tenantId,
      membershipId: row.membershipId,
      employeeNo: row.employeeNo,
      locationId: row.locationId,
      departmentId: row.departmentId,
      jobTitle: row.jobTitle,
      specialty: row.specialty,
      licenseNumber: row.licenseNumber,
      employmentType: row.employmentType,
      hireDate: row.hireDate,
      terminationDate: row.terminationDate,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      location: row.location,
      department: row.department,
      membership: row.membership,
    };
    return StaffProfile.reconstitute(props);
  }
}
