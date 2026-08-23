import { InsurancePolicy } from "../domain/insurancePolicy.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";
export class AddInsurancePolicyUsecase {
    policyRepo;
    constructor(policyRepo) {
        this.policyRepo = policyRepo;
    }
    async execute(input) {
        const policy = InsurancePolicy.create(input);
        return runInTransaction(async () => {
            if (input.isPrimary) {
                await this.policyRepo.unsetPrimaryForPatient(input.patientId);
            }
            return this.policyRepo.create(policy);
        });
    }
}
//# sourceMappingURL=addInsurancePolicy.usecase.js.map