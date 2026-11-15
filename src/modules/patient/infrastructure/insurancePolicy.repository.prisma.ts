import { db } from "../../../shared/kernel/prisma";
import {
  InsurancePolicy,
  InsurancePolicyProps,
} from "../domain/insurancePolicy.entity";
import { InsurancePolicyRepository } from "../domain/insurancePolicy.repository";

export class PrismaInsurancePolicyRepository implements InsurancePolicyRepository {
  async create(policy: InsurancePolicy): Promise<InsurancePolicy> {
    const props = policy.toProps();
    const row = await db().insurancePolicy.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        patientId: props.patientId,
        providerName: props.providerName,
        planName: props.planName,
        policyNumber: props.policyNumber,
        memberNumber: props.memberNumber,
        groupNumber: props.groupNumber,
        isPrimary: props.isPrimary,
        startDate: props.startDate,
        endDate: props.endDate,
        // metadata: props.metadata ?? undefined,
      },
    });
    return this.toDomain(row);
  }

  async update(policy: InsurancePolicy): Promise<InsurancePolicy> {
    const props = policy.toProps();
    const row = await db().insurancePolicy.update({
      where: { id: props.id },
      data: {
        providerName: props.providerName,
        planName: props.planName,
        policyNumber: props.policyNumber,
        memberNumber: props.memberNumber,
        groupNumber: props.groupNumber,
        isPrimary: props.isPrimary,
        startDate: props.startDate,
        endDate: props.endDate,
        // metadata: props.metadata ?? undefined,
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
    });
    return this.toDomain(row);
  }

  async findById(
    id: string,
    tenantId: string,
  ): Promise<InsurancePolicy | null> {
    const row = await db().insurancePolicy.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByPolicyNumber(
    patientId: string,
    providerName: string,
    policyNumber: string,
    tenantId: string,
  ): Promise<InsurancePolicy | null> {
    const row = await db().insurancePolicy.findFirst({
      where: {
        tenantId,
        patientId,
        providerName,
        policyNumber,
        deletedAt: null,
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<InsurancePolicy[]> {
    const rows = await db().insurancePolicy.findMany({
      where: { patientId, tenantId, deletedAt: null },
      orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
    });
    return rows.map((row) => this.toDomain(row));
  }

  async unsetPrimaryForPatient(
    patientId: string,
    excludePolicyId?: string,
  ): Promise<void> {
    await db().insurancePolicy.updateMany({
      where: {
        patientId,
        isPrimary: true,
        deletedAt: null,
        ...(excludePolicyId && { id: { not: excludePolicyId } }),
      },
      data: { isPrimary: false },
    });
  }

  async softDelete(id: string): Promise<void> {
    await db().insurancePolicy.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  private toDomain(row: any): InsurancePolicy {
    const props: InsurancePolicyProps = {
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId,
      providerName: row.providerName,
      planName: row.planName,
      policyNumber: row.policyNumber,
      memberNumber: row.memberNumber,
      groupNumber: row.groupNumber,
      isPrimary: row.isPrimary,
      startDate: row.startDate,
      endDate: row.endDate,
      metadata: row.metadata,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    };
    return InsurancePolicy.reconstitute(props);
  }
}
