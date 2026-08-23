import { VitalSign, VitalSignProps } from "../domain/vitalSign.entity";
import { VitalSignRepository } from "../domain/vitalSign.repository";
import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
export declare class PrismaVitalSignRepository implements VitalSignRepository {
    create(vitalSign: VitalSign): Promise<VitalSign>;
    findByEncounterId(encounterId: string, tenantId: string): Promise<VitalSign[]>;
    findAllVital(where: Prisma.VitalSignWhereInput, include: Prisma.VitalSignInclude): Promise<VitalSignProps[] | []>;
    getPaginatedVitals(page: number, limit: number, where: Prisma.VitalSignWhereInput, include: Prisma.VitalSignInclude): Promise<PaginatedResult<VitalSignProps[] | []>>;
    findByPatientId(patientId: string, tenantId: string, limit?: number): Promise<VitalSign[]>;
    private toDomain;
}
//# sourceMappingURL=vitalSign.repository.prisma.d.ts.map