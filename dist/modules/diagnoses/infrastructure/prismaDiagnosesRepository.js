import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { Diagnoses } from "../domain/diagnoses.entity";
export class PrismaDiagnosesRepository {
    async create(diagnoses) {
        const props = diagnoses.toProps();
        const row = await db().diagnoses.create({
            data: {
                id: props.id,
                tenantId: props.tenantId,
                encounterId: props.encounterId,
                patientId: props.patientId,
                code: props.code,
                name: props.name,
                notes: props.notes,
                isPrimary: props.isPrimary,
                type: props.type,
                diagnosedAt: props.diagnosedAt,
            },
        });
        return this.toDomain(row);
    }
    async findAllDiagnoses(where, include) {
        const rows = await db().diagnoses.findMany({
            where,
            include,
            orderBy: {
                createdAt: "desc",
            },
        });
        return rows.length ? rows.map((item) => this.toDomain(item).toProps()) : [];
    }
    async getPaginatedDiagnoses(page, limit, where, include) {
        return paginate("diagnoses", {
            page,
            limit,
            where,
            include,
            orderBy: {
                createdAt: "desc",
            },
        });
    }
    async findByEncounterId(encounterId, tenantId) {
        const rows = await db().diagnoses.findMany({
            where: { encounterId, tenantId, deletedAt: null },
            orderBy: [{ isPrimary: "desc" }, { diagnosedAt: "desc" }],
        });
        return rows.map((row) => this.toDomain(row));
    }
    async findByPatientId(patientId, tenantId) {
        const rows = await db().diagnoses.findMany({
            where: { patientId, tenantId, deletedAt: null },
            orderBy: { diagnosedAt: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    async unsetPrimaryForEncounter(encounterId, excludeDiagnosesId) {
        await db().diagnoses.updateMany({
            where: {
                encounterId,
                isPrimary: true,
                deletedAt: null,
                ...(excludeDiagnosesId && { id: { not: excludeDiagnosesId } }),
            },
            data: { isPrimary: false },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            encounterId: row.encounterId,
            patientId: row.patientId,
            code: row.code,
            name: row.name,
            notes: row.notes,
            isPrimary: row.isPrimary,
            type: row.type,
            diagnosedAt: row.diagnosedAt,
            createdAt: row.createdAt,
            deletedAt: row.deletedAt,
        };
        return Diagnoses.reconstitute(props);
    }
}
//# sourceMappingURL=prismaDiagnosesRepository.js.map