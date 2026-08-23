import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { StaffProfile, StaffProfileProps } from "../domain/staffProfile.entity";
import { StaffProfileRepository } from "../domain/staffProfile.repository";
export declare class PrismaStaffProfileRepository implements StaffProfileRepository {
    save(profile: StaffProfile): Promise<StaffProfile>;
    findById(id: string, tenantId: string): Promise<StaffProfile | null>;
    findByMembershipId(membershipId: string, tenantId: string): Promise<StaffProfile | null>;
    findByEmployeeNo(employeeNo: string, tenantId: string): Promise<StaffProfile | null>;
    getPaginatedTenantStaff(page: number, limit: number, where: Prisma.StaffProfileWhereInput, select: Prisma.StaffProfileSelect): Promise<PaginatedResult<StaffProfile[] | []>>;
    getTenantStaff(where: Prisma.StaffProfileWhereInput, select: Prisma.StaffProfileSelect): Promise<StaffProfileProps[] | []>;
    update(id: string, data: Partial<{
        jobTitle: string | null;
        specialty: string | null;
        licenseNumber: string | null;
        employmentType: string | null;
        locationId: string | null;
        departmentId: string | null;
        isActive: boolean;
        terminationDate: Date | null;
        deletedAt: Date | null;
    }>): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=staffProfile.repository.prisma.d.ts.map