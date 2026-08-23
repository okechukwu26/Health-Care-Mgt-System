import { EncounterNotFoundError } from "../../encounter/domain/encounter.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { Diagnoses } from "../domain/diagnoses.entity";
export class RecordDiagnosesUsecase {
    diagnosisRepo;
    encounterRepo;
    constructor(diagnosisRepo, encounterRepo) {
        this.diagnosisRepo = diagnosisRepo;
        this.encounterRepo = encounterRepo;
    }
    async execute(input) {
        const encounter = await this.encounterRepo.findById(input.encounterId, input.tenantId);
        if (!encounter)
            throw new EncounterNotFoundError();
        encounter.assertOpen();
        const diagnosis = Diagnoses.create({
            ...input,
            patientId: encounter.patientId,
        });
        return runInTransaction(async () => {
            if (input.isPrimary) {
                await this.diagnosisRepo.unsetPrimaryForEncounter(input.encounterId);
            }
            return this.diagnosisRepo.create(diagnosis);
        });
    }
    async getPatientDiagnosis(input) {
        const { page, limit, tenantId, patientId } = input;
        let where = {
            patientId,
            tenantId,
            deletedAt: null,
        };
        const include = {};
        if (!page || !limit) {
            return this.diagnosisRepo.findAllDiagnoses(where, include);
        }
        return this.diagnosisRepo.getPaginatedDiagnoses(Number(page), Number(limit), where, include);
    }
}
//# sourceMappingURL=recordDiagnoses.usecase.js.map