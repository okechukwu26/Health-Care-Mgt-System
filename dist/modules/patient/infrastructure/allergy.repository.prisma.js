import { db } from "../../../shared/kernel/prisma";
import { Allergy } from "../domain/allergy.entity";
export class PrismaAllergyRepository {
    async create(allergy) {
        const props = allergy.toProps();
        const row = await db().allergy.create({
            data: {
                id: props.id,
                tenantId: props.tenantId,
                patientId: props.patientId,
                substance: props.substance,
                reaction: props.reaction,
                severity: props.severity,
                notedAt: props.notedAt,
                isActive: props.isActive,
            },
        });
        return this.toDomain(row);
    }
    async update(allergy) {
        const props = allergy.toProps();
        const row = await db().allergy.update({
            where: { id: props.id },
            data: {
                substance: props.substance,
                reaction: props.reaction,
                severity: props.severity,
                notedAt: props.notedAt,
                isActive: props.isActive,
                deletedAt: props.deletedAt,
                updatedAt: props.updatedAt,
            },
        });
        return this.toDomain(row);
    }
    async findById(id, tenantId) {
        const row = await db().allergy.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findActiveByPatientId(patientId, tenantId) {
        const rows = await db().allergy.findMany({
            where: { patientId, tenantId, isActive: true, deletedAt: null },
            orderBy: { severity: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            patientId: row.patientId,
            substance: row.substance,
            reaction: row.reaction,
            severity: row.severity,
            notedAt: row.notedAt,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
        };
        return Allergy.reconstitute(props);
    }
}
//# sourceMappingURL=allergy.repository.prisma.js.map