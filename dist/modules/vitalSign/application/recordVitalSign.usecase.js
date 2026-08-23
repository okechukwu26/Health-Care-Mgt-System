import { VitalSign } from "../domain/vitalSign.entity";
import { EncounterNotFoundError } from "../../encounter/domain/encounter.errors";
export class RecordVitalSignUsecase {
    vitalSignRepo;
    encounterRepo;
    constructor(vitalSignRepo, encounterRepo) {
        this.vitalSignRepo = vitalSignRepo;
        this.encounterRepo = encounterRepo;
    }
    async execute(input) {
        const encounter = await this.encounterRepo.findById(input.encounterId, input.tenantId);
        if (!encounter)
            throw new EncounterNotFoundError();
        encounter.assertOpen();
        const vitalSign = VitalSign.create({
            ...input,
            patientId: encounter.patientId,
        });
        console.log({ vitalSign });
        return this.vitalSignRepo.create(vitalSign);
    }
    async getPatientVitals(input) {
        const { patientId, tenantId, page, limit } = input;
        let where = {
            patientId,
            tenantId,
            deletedAt: null,
        };
        const include = {};
        if (!page || !limit) {
            return this.vitalSignRepo.findAllVital(where, include);
        }
        return this.vitalSignRepo.getPaginatedVitals(Number(page), Number(limit), where, include);
    }
}
//# sourceMappingURL=recordVitalSign.usecase.js.map