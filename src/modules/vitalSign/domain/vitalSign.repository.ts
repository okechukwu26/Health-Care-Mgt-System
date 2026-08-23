import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { VitalSign, VitalSignProps } from "./vitalSign.entity";

export interface VitalSignRepository {
  create(vitalSign: VitalSign): Promise<VitalSign>;
  findByEncounterId(
    encounterId: string,
    tenantId: string,
  ): Promise<VitalSign[]>;
  findByPatientId(
    patientId: string,
    tenantId: string,
    limit?: number,
  ): Promise<VitalSign[]>;

  findAllVital(
    where: Prisma.VitalSignWhereInput,
    include: Prisma.VitalSignInclude,
  ): Promise<VitalSignProps[] | []>;
  getPaginatedVitals(
    page: number,
    limit: number,
    where: Prisma.VitalSignWhereInput,
    include: Prisma.VitalSignInclude,
  ): Promise<PaginatedResult<VitalSignProps[] | []>>;
}
