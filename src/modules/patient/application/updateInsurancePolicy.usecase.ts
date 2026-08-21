import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
import { InsurancePolicyNotFoundError } from "../domain/insurancePolicy.errors";

export class UpdateInsurancePolicyUsecase {
  constructor(private policyRepo: InsurancePolicyRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      providerName?: string;
      planName?: string;
      policyNumber?: string;
      memberNumber?: string;
      groupNumber?: string;
      startDate?: Date;
      endDate?: Date;
      metadata?: Record<string, unknown>;
    },
  ) {
    const policy = await this.policyRepo.findById(id, tenantId);
    if (!policy) throw new InsurancePolicyNotFoundError();

    policy.updateDetails(input);
    return this.policyRepo.update(policy);
  }

  async remove(id: string, tenantId: string) {
    const policy = await this.policyRepo.findById(id, tenantId);
    if (!policy) throw new InsurancePolicyNotFoundError();

    policy.softDelete();
    await this.policyRepo.update(policy);
  }
}
