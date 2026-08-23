import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { StaffProfile, StaffProfileProps } from "./staffProfile.entity";
export interface StaffProfileRepository {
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
}
//# sourceMappingURL=staffProfile.repository.d.ts.map