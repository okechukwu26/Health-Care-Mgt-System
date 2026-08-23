import { db } from "../../../shared/kernel/prisma";
import { VitalSign } from "../domain/vitalSign.entity";
import { Prisma } from "../../../generated/prisma/client";
import { paginate } from "../../../shared/pagination";
export class PrismaVitalSignRepository {
    async create(vitalSign) {
        const props = vitalSign.toProps();
        const row = await db().vitalSign.create({
            data: {
                id: props.id,
                tenantId: props.tenantId,
                encounterId: props.encounterId,
                patientId: props.patientId,
                temperature: props.temperature !== null
                    ? new Prisma.Decimal(props.temperature)
                    : null,
                pulse: props.pulse,
                respiration: props.respiration,
                systolic: props.systolic,
                diastolic: props.diastolic,
                spo2: props.spo2,
                weightKg: props.weightKg !== null ? new Prisma.Decimal(props.weightKg) : null,
                heightCm: props.heightCm !== null ? new Prisma.Decimal(props.heightCm) : null,
                bmi: props.bmi !== null ? new Prisma.Decimal(props.bmi) : null,
                recordedAt: props.recordedAt,
            },
        });
        return this.toDomain(row);
    }
    async findByEncounterId(encounterId, tenantId) {
        const rows = await db().vitalSign.findMany({
            where: { encounterId, tenantId, deletedAt: null },
            orderBy: { recordedAt: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    async findAllVital(where, include) {
        const rows = await db().vitalSign.findMany({
            where,
            include,
            orderBy: {
                createdAt: "desc",
            },
        });
        return rows.length ? rows.map((item) => this.toDomain(item).toProps()) : [];
    }
    async getPaginatedVitals(page, limit, where, include) {
        return paginate("vitalSign", {
            page,
            limit,
            where,
            include,
            orderBy: {
                createdAt: "desc",
            },
        });
    }
    async findByPatientId(patientId, tenantId, limit = 50) {
        const rows = await db().vitalSign.findMany({
            where: { patientId, tenantId, deletedAt: null },
            orderBy: { recordedAt: "desc" },
            take: limit,
        });
        return rows.map((row) => this.toDomain(row));
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            encounterId: row.encounterId,
            patientId: row.patientId,
            temperature: row.temperature ? Number(row.temperature) : null,
            pulse: row.pulse,
            respiration: row.respiration,
            systolic: row.systolic,
            diastolic: row.diastolic,
            spo2: row.spo2,
            weightKg: row.weightKg ? Number(row.weightKg) : null,
            heightCm: row.heightCm ? Number(row.heightCm) : null,
            bmi: row.bmi ? Number(row.bmi) : null,
            recordedAt: row.recordedAt,
            createdAt: row.createdAt,
            deletedAt: row.deletedAt,
        };
        return VitalSign.reconstitute(props);
    }
}
//# sourceMappingURL=vitalSign.repository.prisma.js.map