import { DiagnosesWhereInput, DiagnosesInclude } from "../../../generated/prisma/models";
import { PaginatedResult } from "../../../shared/pagination";
import { Diagnoses, DiagnosesProps } from "../domain/diagnoses.entity";
import { DiagnosesRepository } from "../domain/diagnoses.repository";
export declare class PrismaDiagnosesRepository implements DiagnosesRepository {
    create(diagnoses: Diagnoses): Promise<Diagnoses>;
    findAllDiagnoses(where: DiagnosesWhereInput, include: DiagnosesInclude): Promise<DiagnosesProps[] | []>;
    getPaginatedDiagnoses(page: number, limit: number, where: DiagnosesWhereInput, include: DiagnosesInclude): Promise<PaginatedResult<Diagnoses[] | []>>;
    findByEncounterId(encounterId: string, tenantId: string): Promise<Diagnoses[]>;
    findByPatientId(patientId: string, tenantId: string): Promise<Diagnoses[]>;
    unsetPrimaryForEncounter(encounterId: string, excludeDiagnosesId?: string): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaDiagnosesRepository.d.ts.map