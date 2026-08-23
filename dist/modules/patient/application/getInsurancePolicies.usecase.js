export class GetInsurancePoliciesUsecase {
    policyRepo;
    constructor(policyRepo) {
        this.policyRepo = policyRepo;
    }
    async getForPatient(patientId, tenantId) {
        return this.policyRepo.findByPatientId(patientId, tenantId);
    }
}
//# sourceMappingURL=getInsurancePolicies.usecase.js.map