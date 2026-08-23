import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
export declare class UpdateInsurancePolicyUsecase {
    private policyRepo;
    constructor(policyRepo: InsurancePolicyRepository);
    execute(id: string, tenantId: string, input: {
        providerName?: string;
        planName?: string;
        policyNumber?: string;
        memberNumber?: string;
        groupNumber?: string;
        startDate?: Date;
        endDate?: Date;
        metadata?: Record<string, unknown>;
    }): Promise<import("../domain/insurancePolicy.entity").InsurancePolicy>;
    remove(id: string, tenantId: string): Promise<void>;
}
//# sourceMappingURL=updateInsurancePolicy.usecase.d.ts.map