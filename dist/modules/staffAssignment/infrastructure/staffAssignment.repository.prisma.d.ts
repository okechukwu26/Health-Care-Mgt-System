import { PaginatedResult } from "../../../shared/pagination";
import { Prisma } from "../../../generated/prisma/client";
import { StaffAssignment, StaffAssignmentProps } from "../domain/staffAssignment.entity";
import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
export declare class PrismaStaffAssignmentRepository implements StaffAssignmentRepository {
    save(assignment: StaffAssignment): Promise<StaffAssignment>;
    findById(id: string, tenantId: string): Promise<StaffAssignment | null>;
    findActiveByStaffProfileId(staffProfileId: string, tenantId: string): Promise<StaffAssignment[]>;
    findActivePrimary(staffProfileId: string, tenantId: string): Promise<StaffAssignment | null>;
    getPaginatedTenantAssignments(page: number, limit: number, where: Prisma.StaffAssignmentWhereInput, select: Prisma.StaffAssignmentSelect): Promise<PaginatedResult<StaffAssignment[] | []>>;
    getTenantAssignments(where: Prisma.StaffAssignmentWhereInput, select: Prisma.StaffAssignmentSelect): Promise<Readonly<StaffAssignmentProps>[]>;
    unsetPrimaryForStaff(staffProfileId: string, excludeAssignmentId?: string): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=staffAssignment.repository.prisma.d.ts.map