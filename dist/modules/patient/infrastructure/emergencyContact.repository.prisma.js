import { db } from "../../../shared/kernel/prisma";
import { EmergencyContact, } from "../domain/emergencyContact.entity";
export class PrismaEmergencyContactRepository {
    async create(contact) {
        const props = contact.toProps();
        const row = await db().emergencyContact.create({
            data: {
                id: props.id,
                tenantId: props.tenantId,
                patientId: props.patientId,
                fullName: props.fullName,
                ...(props.relationship && {
                    relationship: props.relationship,
                }),
                ...(props.phone && {
                    phone: props.phone,
                }),
                ...(props.email && {
                    email: props.email,
                }),
                ...(props.address && {
                    address: props.address,
                }),
                isPrimary: props.isPrimary,
            },
        });
        return this.toDomain(row);
    }
    async update(contact) {
        const props = contact.toProps();
        const row = await db().emergencyContact.update({
            where: { id: props.id },
            data: {
                fullName: props.fullName,
                ...(props.relationship && {
                    relationship: props.relationship,
                }),
                ...(props.phone && {
                    phone: props.phone,
                }),
                ...(props.email && {
                    email: props.email,
                }),
                ...(props.address && {
                    address: props.address,
                }),
                isPrimary: props.isPrimary,
                deletedAt: props.deletedAt,
                updatedAt: props.updatedAt,
            },
        });
        return this.toDomain(row);
    }
    async findById(id, tenantId) {
        const row = await db().emergencyContact.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByPatientId(patientId, tenantId) {
        const rows = await db().emergencyContact.findMany({
            where: { patientId, tenantId, deletedAt: null },
            orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
        });
        return rows.map((row) => this.toDomain(row));
    }
    async unsetPrimaryForPatient(patientId, excludeContactId) {
        await db().emergencyContact.updateMany({
            where: {
                patientId,
                isPrimary: true,
                deletedAt: null,
                ...(excludeContactId && { id: { not: excludeContactId } }),
            },
            data: { isPrimary: false },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            patientId: row.patientId,
            fullName: row.fullName,
            relationship: row.relationship,
            phone: row.phone,
            email: row.email,
            address: row.address,
            isPrimary: row.isPrimary,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
        };
        return EmergencyContact.reconstitute(props);
    }
}
//# sourceMappingURL=emergencyContact.repository.prisma.js.map