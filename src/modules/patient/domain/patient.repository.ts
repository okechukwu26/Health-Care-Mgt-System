import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Patient, PatientProps } from "./patient.entity";
export interface PatientIdentiers {
  id: string;
  tenant: {
    id: string;
    name: string;
  };
}

export interface PatientRepository {
  save(patient: Patient): Promise<Patient>;
  findById(id: string, tenantId: string): Promise<Patient | null>;
  find(id: string, tenantId: string): Promise<PatientProps | null>;
  findByMedicalRecordNo(mrn: string, tenantId: string): Promise<Patient | null>;
  getPaginatedTenantPatients(
    page: number,
    limit: number,
    where: Prisma.PatientWhereInput,
    select: Prisma.PatientSelect,
  ): Promise<PaginatedResult<Patient[] | []>>;
  getTenantPatients(
    where: Prisma.PatientWhereInput,
    include: Prisma.PatientInclude,
  ): Promise<PatientProps[] | []>;
  findByEmail(email: string, tenantId: string): Promise<Patient | null>;
  findAllPatientByEmail(email: string): Promise<PatientIdentiers[] | []>;
}
