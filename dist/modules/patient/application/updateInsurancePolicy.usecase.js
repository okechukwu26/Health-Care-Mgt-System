import { InsurancePolicyNotFoundError } from "../domain/insurancePolicy.errors";
export class UpdateInsurancePolicyUsecase {
    policyRepo;
    constructor(policyRepo) {
        this.policyRepo = policyRepo;
    }
    async execute(id, tenantId, input) {
        const policy = await this.policyRepo.findById(id, tenantId);
        if (!policy)
            throw new InsurancePolicyNotFoundError();
        policy.updateDetails(input);
        return this.policyRepo.update(policy);
    }
    async remove(id, tenantId) {
        const policy = await this.policyRepo.findById(id, tenantId);
        if (!policy)
            throw new InsurancePolicyNotFoundError();
        policy.softDelete();
        await this.policyRepo.update(policy);
    }
}
//# sourceMappingURL=updateInsurancePolicy.usecase.js.map