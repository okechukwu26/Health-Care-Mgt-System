import { db } from "../../../shared/kernel/prisma";
import { Prisma } from "../../../generated/prisma/client";
import { paginate } from "../../../shared/pagination";
import { Appointment } from "../domain/appointment.entity";
export class PrismaAppointmentRepository {
    async save(appointment) {
        const props = appointment.toProps();
        const row = await db().appointment.upsert({
            where: { id: props.id },
            create: {
                id: props.id,
                tenantId: props.tenantId,
                patientId: props.patientId,
                locationId: props.locationId,
                queueNumber: props.queueNumber,
                departmentId: props.departmentId,
                clinicianId: props.clinicianId,
                status: props.status,
                reason: props.reason,
                scheduledAt: props.scheduledAt,
                durationMinutes: props.durationMinutes,
                checkInAt: props.checkInAt,
                checkOutAt: props.checkOutAt,
                notes: props.notes,
                metadata: props.metadata === null ? Prisma.JsonNull : props.metadata,
            },
            update: {
                departmentId: props.departmentId,
                clinicianId: props.clinicianId,
                queueNumber: props.queueNumber,
                status: props.status,
                reason: props.reason,
                scheduledAt: props.scheduledAt,
                durationMinutes: props.durationMinutes,
                checkInAt: props.checkInAt,
                checkOutAt: props.checkOutAt,
                notes: props.notes,
                ...(props.metadata !== null && { metadata: props.metadata }),
                deletedAt: props.deletedAt,
                updatedAt: props.updatedAt,
            },
        });
        return this.toDomain(row);
    }
    async findById(id, tenantId) {
        const row = await db().appointment.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    /**
     * Finds an existing, still-active appointment for the same clinician
     * whose [scheduledAt, endsAt) window overlaps the requested window.
     * Called inside a transaction with a row lock held on the clinician's
     * appointments (see BookAppointmentUsecase) so two concurrent bookings
     * for the same slot can't both succeed.
     */
    //   async findOverlappingForClinician(
    //     clinicianId: string,
    //     tenantId: string,
    //     startsAt: Date,
    //     endsAt: Date,
    //     excludeAppointmentId?: string,
    //   ): Promise<Appointment | null> {
    //     const row = await db().appointment.findFirst({
    //       where: {
    //         tenantId,
    //         clinicianId,
    //         deletedAt: null,
    //         status: { notIn: ["CANCELLED", "NO_SHOW"] },
    //         scheduledAt: { lt: endsAt },
    //         ...(excludeAppointmentId && { id: { not: excludeAppointmentId } }),
    //         AND: [
    //           {
    //             // overlap check: existing.scheduledAt < newEnd AND existing.endsAt > newStart
    //             // endsAt isn't a stored column, so we approximate using
    //             // scheduledAt + durationMinutes via a raw comparison window.
    //             // Simplified here: fetch candidates starting before newEnd,
    //             // then filter precisely in application code below.
    //           },
    //         ],
    //       },
    //       orderBy: { scheduledAt: "asc" },
    //     });
    //     if (!row) return null;
    //     const candidateEndsAt = new Date(
    //       row.scheduledAt.getTime() + row.durationMinutes * 60_000,
    //     );
    //     const overlaps = row.scheduledAt < endsAt && candidateEndsAt > startsAt;
    //     return overlaps ? this.toDomain(row) : null;
    //   }
    async findOverlappingForClinician(clinicianId, tenantId, startsAt, endsAt, excludeAppointmentId) {
        // Coarse filter: any appointment starting before our window ends.
        // Precise overlap math happens below since Prisma can't compare
        // against a computed (scheduledAt + durationMinutes) column.
        const candidates = await db().appointment.findMany({
            where: {
                tenantId,
                clinicianId,
                deletedAt: null,
                status: { notIn: ["CANCELLED", "NO_SHOW"] },
                scheduledAt: { lt: endsAt },
                ...(excludeAppointmentId && { id: { not: excludeAppointmentId } }),
            },
            orderBy: { scheduledAt: "asc" },
        });
        const overlapping = candidates.find((row) => {
            const candidateEndsAt = new Date(row.scheduledAt.getTime() + row.durationMinutes * 60_000);
            return row.scheduledAt < endsAt && candidateEndsAt > startsAt;
        });
        return overlapping ? this.toDomain(overlapping) : null;
    }
    async getPaginatedTenantAppointments(page, limit, where, include) {
        return paginate("appointment", {
            page,
            limit,
            where: { ...where, deletedAt: null },
            include,
            orderBy: { scheduledAt: "asc" },
        });
    }
    async getTenantAppointments(include, where) {
        const row = await db().appointment.findMany({
            where,
            include,
            orderBy: {
                createdAt: "desc",
            },
        });
        return row?.length ? row.map((item) => this.toDomain(item).toProps()) : [];
    }
    // in PrismaAppointmentRepository
    async findQueueForLocation(tenantId, locationId, date) {
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(end.getDate() + 1);
        const rows = await db().appointment.findMany({
            where: {
                tenantId,
                locationId,
                deletedAt: null,
                status: { in: ["CHECKED_IN", "IN_PROGRESS"] },
                checkInAt: { gte: start, lt: end },
            },
            include: {
                location: true,
                department: true,
                clinician: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    },
                },
            },
            orderBy: { queueNumber: "asc" },
        });
        return rows.map((row) => this.toDomain(row).toProps());
    }
    async getPatientAppointments(patientId, tenantId) {
        const rows = await db().appointment.findMany({
            where: { patientId, tenantId, deletedAt: null },
            include: {
                location: true,
                department: true,
                clinician: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    },
                },
            },
            orderBy: { scheduledAt: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            patientId: row.patientId,
            locationId: row.locationId,
            departmentId: row.departmentId,
            clinicianId: row.clinicianId,
            status: row.status,
            reason: row.reason,
            scheduledAt: row.scheduledAt,
            durationMinutes: row.durationMinutes,
            checkInAt: row.checkInAt,
            checkOutAt: row.checkOutAt,
            notes: row.notes,
            metadata: row.metadata,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
            queueNumber: row.queueNumber,
            location: row.location,
            department: row.department,
            clinician: row.clinician,
        };
        return Appointment.reconstitute(props);
    }
}
//# sourceMappingURL=appointment.repository.prisma.js.map