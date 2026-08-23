import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
import { InsurancePolicy } from "../domain/insurancePolicy.entity";
export declare class AddInsurancePolicyUsecase {
    private policyRepo;
    constructor(policyRepo: InsurancePolicyRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        providerName: string;
        planName?: string;
        policyNumber: string;
        memberNumber?: string;
        groupNumber?: string;
        isPrimary?: boolean;
        startDate?: Date;
        endDate?: Date;
        metadata?: Record<string, unknown>;
    }): Promise<InsurancePolicy>;
}
//# sourceMappingURL=addInsurancePolicy.usecase.d.ts.map