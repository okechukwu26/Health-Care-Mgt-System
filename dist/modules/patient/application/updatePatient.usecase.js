import { PatientNotFoundError } from "../domain/patient.errors";
export class UpdatePatientUsecase {
    patientRepo;
    constructor(patientRepo) {
        this.patientRepo = patientRepo;
    }
    async execute(id, tenantId, input) {
        const patient = await this.patientRepo.findById(id, tenantId);
        if (!patient)
            throw new PatientNotFoundError();
        patient.updateDemographics(input);
        return this.patientRepo.save(patient);
    }
}
//# sourceMappingURL=updatePatient.usecase.js.map