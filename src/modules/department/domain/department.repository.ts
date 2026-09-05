import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { DepartmentEntity, departmentProps } from "./department.entity";

export interface DepartmentRepository {
  save(input: DepartmentEntity): Promise<void>;
  findById(id: string, tenantId: string): Promise<DepartmentEntity | null>;
  findByLocation(
    id: string,
    locationId: string,
    tenantId: string,
  ): Promise<DepartmentEntity | null>;
  findByName(
    name: string,
    locationId: string,
    tenantId: string,
  ): Promise<DepartmentEntity | null>;
  getPaginatedDepartments(
    page: number,
    limit: number,
    where: Prisma.DepartmentWhereInput,
    select: Prisma.DepartmentSelect,
  ): Promise<PaginatedResult<DepartmentEntity[] | []>>;
  findDepartments(
    where: Prisma.DepartmentWhereInput,
    select: Prisma.DepartmentSelect,
  ): Promise<departmentProps[] | []>;
  findByCode(code: string, tenantId: string): Promise<DepartmentEntity | null>;
  getDepartmentStats(id: string): Promise<{ active: number; inActive: number }>;
  findDepartmentByLocationId: (
    locationId: string,
    tenantId: string,
  ) => Promise<departmentProps[] | []>;
}
