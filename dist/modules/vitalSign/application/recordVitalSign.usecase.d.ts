import { VitalSignRepository } from "../domain/vitalSign.repository";
import { VitalSign } from "../domain/vitalSign.entity";
import { EncounterRepository } from "../../encounter/domain/encounter.repository";
export declare class RecordVitalSignUsecase {
    private vitalSignRepo;
    private encounterRepo;
    constructor(vitalSignRepo: VitalSignRepository, encounterRepo: EncounterRepository);
    execute(input: {
        tenantId: string;
        encounterId: string;
        patientId: string;
        temperature?: number;
        pulse?: number;
        respiration?: number;
        systolic?: number;
        diastolic?: number;
        spo2?: number;
        weightKg?: number;
        heightCm?: number;
    }): Promise<VitalSign>;
    getPatientVitals(input: {
        patientId: string;
        tenantId: string;
        page: number;
        limit: number;
    }): Promise<import("../domain/vitalSign.entity").VitalSignProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/vitalSign.entity").VitalSignProps[] | []>>;
}
//# sourceMappingURL=recordVitalSign.usecase.d.ts.map