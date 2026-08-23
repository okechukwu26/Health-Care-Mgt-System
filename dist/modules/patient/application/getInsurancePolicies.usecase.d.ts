import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
export declare class GetInsurancePoliciesUsecase {
    private policyRepo;
    constructor(policyRepo: InsurancePolicyRepository);
    getForPatient(patientId: string, tenantId: string): Promise<import("../domain/insurancePolicy.entity").InsurancePolicy[]>;
}
//# sourceMappingURL=getInsurancePolicies.usecase.d.ts.map