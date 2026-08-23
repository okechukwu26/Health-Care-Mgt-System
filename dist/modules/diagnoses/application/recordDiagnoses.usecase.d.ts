import { DiagnosesRepository } from "../domain/diagnoses.repository";
import { EncounterRepository } from "../../encounter/domain/encounter.repository";
import { DiagnosesType } from "../../../generated/prisma/client";
import { Diagnoses } from "../domain/diagnoses.entity";
export declare class RecordDiagnosesUsecase {
    private diagnosisRepo;
    private encounterRepo;
    constructor(diagnosisRepo: DiagnosesRepository, encounterRepo: EncounterRepository);
    execute(input: {
        tenantId: string;
        encounterId: string;
        code?: string;
        name: string;
        notes?: string;
        isPrimary?: boolean;
        type?: DiagnosesType;
    }): Promise<Diagnoses>;
    getPatientDiagnosis(input: {
        page: number;
        limit: number;
        tenantId: string;
        patientId: string;
    }): Promise<import("../domain/diagnoses.entity").DiagnosesProps[] | import("../../../shared/pagination").PaginatedResult<Diagnoses[] | []>>;
}
//# sourceMappingURL=recordDiagnoses.usecase.d.ts.map