import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Prescription, PrescriptionProps } from "./prescription.entity";

export interface PrescriptionRepository {
  create(prescription: Prescription): Promise<Prescription>;
  update(prescription: Prescription): Promise<Prescription>;
  findById(id: string, tenantId: string): Promise<Prescription | null>;
  listByEncounter(
    where: Prisma.PrescriptionWhereInput,
    include: Prisma.PrescriptionInclude,
  ): Promise<PrescriptionProps[] | []>;
  listPaginatedEncounter(
    page: number,
    limit: number,
    where: Prisma.PrescriptionWhereInput,
    include: Prisma.PrescriptionInclude,
  ): Promise<PaginatedResult<Prescription[] | []>>;
}
