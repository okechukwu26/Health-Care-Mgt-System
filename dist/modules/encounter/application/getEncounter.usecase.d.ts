import { EncounterRepository } from "../domain/encounter.repository";
import { VitalSignRepository } from "../../vitalSign/domain/vitalSign.repository";
import { DiagnosesRepository } from "../../diagnoses/domain/diagnoses.repository";
export declare class GetEncounterUsecase {
    private encounterRepo;
    private vitalSignRepo;
    private diagnosisRepo;
    constructor(encounterRepo: EncounterRepository, vitalSignRepo: VitalSignRepository, diagnosisRepo: DiagnosesRepository);
    getById(id: string, tenantId: string): Promise<import("../domain/encounter.entity").EncounterProps>;
    getForPatient(patientId: string, tenantId: string): Promise<import("../domain/encounter.entity").Encounter[]>;
    getAllTenantEncounters(input: {
        tenantId: string;
        page: number;
        limit: number;
        locationId?: string;
        departmentId?: string;
        clinicianId?: string;
        status?: string;
        type?: string;
    }): Promise<import("../domain/encounter.entity").EncounterProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/encounter.entity").Encounter[] | []>>;
}
//# sourceMappingURL=getEncounter.usecase.d.ts.map