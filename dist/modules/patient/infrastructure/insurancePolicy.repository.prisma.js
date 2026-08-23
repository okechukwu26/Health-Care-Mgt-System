import { db } from "../../../shared/kernel/prisma";
import { InsurancePolicy, } from "../domain/insurancePolicy.entity";
export class PrismaInsurancePolicyRepository {
    async create(policy) {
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
    async update(policy) {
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
    async findById(id, tenantId) {
        const row = await db().insurancePolicy.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByPatientId(patientId, tenantId) {
        const rows = await db().insurancePolicy.findMany({
            where: { patientId, tenantId, deletedAt: null },
            orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
        });
        return rows.map((row) => this.toDomain(row));
    }
    async unsetPrimaryForPatient(patientId, excludePolicyId) {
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
    async softDelete(id) {
        await db().insurancePolicy.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    toDomain(row) {
        const props = {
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
//# sourceMappingURL=insurancePolicy.repository.prisma.js.map