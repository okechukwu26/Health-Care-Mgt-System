import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";

export class GetInsurancePoliciesUsecase {
  constructor(private policyRepo: InsurancePolicyRepository) {}

  async getForPatient(patientId: string, tenantId: string) {
    return this.policyRepo.findByPatientId(patientId, tenantId);
  }
}
