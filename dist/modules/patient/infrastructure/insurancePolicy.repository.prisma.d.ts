import { InsurancePolicy } from "../domain/insurancePolicy.entity";
import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";
export declare class PrismaInsurancePolicyRepository implements InsurancePolicyRepository {
    create(policy: InsurancePolicy): Promise<InsurancePolicy>;
    update(policy: InsurancePolicy): Promise<InsurancePolicy>;
    findById(id: string, tenantId: string): Promise<InsurancePolicy | null>;
    findByPatientId(patientId: string, tenantId: string): Promise<InsurancePolicy[]>;
    unsetPrimaryForPatient(patientId: string, excludePolicyId?: string): Promise<void>;
    softDelete(id: string): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=insurancePolicy.repository.prisma.d.ts.map