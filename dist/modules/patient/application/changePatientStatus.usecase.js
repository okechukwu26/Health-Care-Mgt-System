import { PatientNotFoundError } from "../domain/patient.errors";
export class ChangePatientStatusUsecase {
    patientRepo;
    constructor(patientRepo) {
        this.patientRepo = patientRepo;
    }
    async markInactive(id, tenantId) {
        const patient = await this.patientRepo.findById(id, tenantId);
        if (!patient)
            throw new PatientNotFoundError();
        patient.markInactive();
        return this.patientRepo.save(patient);
    }
    async markActive(id, tenantId) {
        const patient = await this.patientRepo.findById(id, tenantId);
        if (!patient)
            throw new PatientNotFoundError();
        patient.markActive();
        return this.patientRepo.save(patient);
    }
    async markDeceased(id, tenantId) {
        const patient = await this.patientRepo.findById(id, tenantId);
        if (!patient)
            throw new PatientNotFoundError();
        patient.markDeceased();
        return this.patientRepo.save(patient);
    }
    async deletePatient(id, tenantId) {
        const patient = await this.patientRepo.findById(id, tenantId);
        if (!patient)
            throw new PatientNotFoundError();
        patient.softDelete();
        return this.patientRepo.save(patient);
    }
}
//# sourceMappingURL=changePatientStatus.usecase.js.map