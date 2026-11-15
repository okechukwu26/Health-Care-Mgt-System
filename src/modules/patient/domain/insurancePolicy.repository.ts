import { InsurancePolicy } from "./insurancePolicy.entity";

export interface InsurancePolicyRepository {
  create(policy: InsurancePolicy): Promise<InsurancePolicy>;
  update(policy: InsurancePolicy): Promise<InsurancePolicy>;
  findById(id: string, tenantId: string): Promise<InsurancePolicy | null>;
  findByPolicyNumber(
    patientId: string,
    providerName: string,
    policyNumber: string,
    tenantId: string,
  ): Promise<InsurancePolicy | null>;
  findByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<InsurancePolicy[]>;
  unsetPrimaryForPatient(
    patientId: string,
    excludePolicyId?: string,
  ): Promise<void>;
  softDelete(id: string): Promise<void>;
}
