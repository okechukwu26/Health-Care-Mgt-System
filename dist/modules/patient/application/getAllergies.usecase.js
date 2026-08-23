export class GetAllergiesUsecase {
    allergyRepo;
    constructor(allergyRepo) {
        this.allergyRepo = allergyRepo;
    }
    async getActiveForPatient(patientId, tenantId) {
        return this.allergyRepo.findActiveByPatientId(patientId, tenantId);
    }
}
//# sourceMappingURL=getAllergies.usecase.js.map