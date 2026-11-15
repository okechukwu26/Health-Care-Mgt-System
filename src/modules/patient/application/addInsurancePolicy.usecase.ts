import { BadRequestError } from "../../../errors";
import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
import { InsurancePolicy } from "../domain/insurancePolicy.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";

export class AddInsurancePolicyUsecase {
  constructor(private policyRepo: InsurancePolicyRepository) {}

  async execute(input: {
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
  }): Promise<InsurancePolicy> {
    const existing = await this.policyRepo.findByPolicyNumber(
      input.patientId,
      input.providerName,
      input.policyNumber,
      input.tenantId,
    );
    if (existing) {
      throw new BadRequestError(
        `An insurance policy with provider "${input.providerName}" and policy number "${input.policyNumber}" already exists for this patient`,
      );
    }

    const policy = InsurancePolicy.create(input);

    return runInTransaction(async () => {
      if (input.isPrimary) {
        await this.policyRepo.unsetPrimaryForPatient(input.patientId);
      }
      return this.policyRepo.create(policy);
    });
  }
}
