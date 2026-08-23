import { EncounterNotFoundError } from "../domain/encounter.errors";
export class GetEncounterUsecase {
    encounterRepo;
    vitalSignRepo;
    diagnosisRepo;
    constructor(encounterRepo, vitalSignRepo, diagnosisRepo) {
        this.encounterRepo = encounterRepo;
        this.vitalSignRepo = vitalSignRepo;
        this.diagnosisRepo = diagnosisRepo;
    }
    async getById(id, tenantId) {
        const encounter = await this.encounterRepo.find(id, tenantId);
        if (!encounter)
            throw new EncounterNotFoundError();
        return encounter;
    }
    async getForPatient(patientId, tenantId) {
        return this.encounterRepo.getPatientEncounters(patientId, tenantId);
    }
    async getAllTenantEncounters(input) {
        let where = { tenantId: input.tenantId };
        if (input.locationId)
            where.locationId = input.locationId;
        if (input.departmentId)
            where.departmentId = input.departmentId;
        if (input.clinicianId)
            where.clinicianId = input.clinicianId;
        if (input.status)
            where.status = input.status;
        if (input.type)
            where.type = input.type;
        const include = {
            location: true,
            department: true,
            appointment: true,
            patient: true,
        };
        if (!input.page || !input.limit) {
            return this.encounterRepo.getTenantEncounters(where, include);
        }
        return this.encounterRepo.getPaginatedTenantEncounters(input.page, input.limit, where, include);
    }
}
//# sourceMappingURL=getEncounter.usecase.js.map