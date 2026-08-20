import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { StaffAssignment } from "./staffAssignment.entity";

export interface StaffAssignmentRepository {
  save(assignment: StaffAssignment): Promise<StaffAssignment>;
  findById(id: string, tenantId: string): Promise<StaffAssignment | null>;
  findActiveByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment[]>;
  findActivePrimary(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffAssignment | null>;
  getPaginatedTenantAssignments(
    page: number,
    limit: number,
    where: Prisma.StaffAssignmentWhereInput,
  ): Promise<PaginatedResult<StaffAssignment[] | []>>;
  unsetPrimaryForStaff(
    staffProfileId: string,
    excludeAssignmentId?: string,
  ): Promise<void>;
}
