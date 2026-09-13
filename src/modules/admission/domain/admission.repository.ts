import { AdmissionStatus } from "../../../generated/prisma/enums";
import { PaginatedResult } from "../../../shared/pagination";
import { Admission, AdmissionProps } from "./admission.entity";

export interface AdmissionFilters {
  status?: AdmissionStatus | undefined;
  patientId?: string | undefined;
  bedId?: string | undefined;
  wardId?: string | undefined;
  locationId?: string | undefined;
  clinicianId?: string | undefined;
  search?: string | undefined;
  admittedFrom?: Date | undefined;
  admittedTo?: Date | undefined;
}

export interface IAdmissionRepository {
  save(admission: Admission): Promise<Admission>;
  findById(id: string, tenantId: string): Promise<Admission | null>;
  findByEncounterId(
    encounterId: string,
    tenantId: string,
  ): Promise<Admission | null>;
  findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<Admission | null>;
  findActiveByBedId(
    bedId: string,
    tenantId: string,
  ): Promise<Admission | null>;
  findAll(
    tenantId: string,
    filters: AdmissionFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<AdmissionProps>>;
  executeAdmission(params: {
    admission: Admission;
    bedId: string;
    tenantId: string;
  }): Promise<Admission>;
  executeDischarge(params: {
    admission: Admission;
    bedId: string;
    tenantId: string;
  }): Promise<Admission>;
  executeTransfer(params: {
    admission: Admission;
    fromBedId: string;
    toBedId: string;
    tenantId: string;
    transferReason?: string | null | undefined;
  }): Promise<Admission>;
  countActiveAdmissions(tenantId: string): Promise<number>;
}
