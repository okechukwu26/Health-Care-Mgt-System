import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Diagnoses, DiagnosesProps } from "./diagnoses.entity";
export interface DiagnosesRepository {
    create(diagnosis: Diagnoses): Promise<Diagnoses>;
    findByEncounterId(encounterId: string, tenantId: string): Promise<Diagnoses[]>;
    findByPatientId(patientId: string, tenantId: string): Promise<Diagnoses[]>;
    unsetPrimaryForEncounter(encounterId: string, excludeDiagnosisId?: string): Promise<void>;
    findAllDiagnoses(where: Prisma.DiagnosesWhereInput, include: Prisma.DiagnosesInclude): Promise<DiagnosesProps[] | []>;
    getPaginatedDiagnoses(page: number, limit: number, where: Prisma.DiagnosesWhereInput, include: Prisma.DiagnosesInclude): Promise<PaginatedResult<Diagnoses[] | []>>;
}
//# sourceMappingURL=diagnoses.repository.d.ts.map