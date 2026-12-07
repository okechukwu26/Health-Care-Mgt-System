import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  StaffAssignment,
  StaffAssignmentProps,
} from "./staffAssignment.entity";

export interface StaffAssignmentRepository {
  save(assignment: StaffAssignment): Promise<StaffAssignment>;
  findById(id: string, tenantId: string): Promise<StaffAssignment | null>;
  findActiveByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment[]>;
  findAllByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment[]>;
  findDuplicateActive(
    staffProfileId: string,
    locationId: string,
    departmentId: string | null,
    tenantId: string,
  ): Promise<StaffAssignment | null>;
  findActivePrimary(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment | null>;
  getPaginatedTenantAssignments(
    page: number,
    limit: number,
    where: Prisma.StaffAssignmentWhereInput,
    select: Prisma.StaffAssignmentSelect,
  ): Promise<PaginatedResult<StaffAssignment[] | []>>;
  getTenantAssignments(
    where: Prisma.StaffAssignmentWhereInput,
    select: Prisma.StaffAssignmentSelect,
  ): Promise<StaffAssignmentProps[] | []>;
  unsetPrimaryForStaff(
    staffProfileId: string,
    excludeAssignmentId?: string,
  ): Promise<void>;
}
