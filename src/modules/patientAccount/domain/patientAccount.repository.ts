import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { PatientAccount, PatientAccountProps } from "./patientAccount.entity";

export interface PatientAccountRepository {
  save(account: PatientAccount): Promise<PatientAccount>;
  findById(id: string, tenantId: string): Promise<PatientAccount | null>;
  findByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<PatientAccount | null>;
  findByEmail(email: string, tenantId: string): Promise<PatientAccount | null>;
  changePassword(account: PatientAccount): Promise<void>;
  getPaginatedPatientAccount(
    page: number,
    limit: number,
    where: Prisma.PatientAccountWhereInput,
    select: Prisma.PatientAccountSelect,
  ): Promise<PaginatedResult<PatientAccount[] | []>>;
}
