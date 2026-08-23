import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Appointment, AppointmentProps } from "../domain/appointment.entity";
import { AppointmentRepository } from "../domain/appointment.repository";
export declare class PrismaAppointmentRepository implements AppointmentRepository {
    save(appointment: Appointment): Promise<Appointment>;
    findById(id: string, tenantId: string): Promise<Appointment | null>;
    /**
     * Finds an existing, still-active appointment for the same clinician
     * whose [scheduledAt, endsAt) window overlaps the requested window.
     * Called inside a transaction with a row lock held on the clinician's
     * appointments (see BookAppointmentUsecase) so two concurrent bookings
     * for the same slot can't both succeed.
     */
    findOverlappingForClinician(clinicianId: string, tenantId: string, startsAt: Date, endsAt: Date, excludeAppointmentId?: string): Promise<Appointment | null>;
    getPaginatedTenantAppointments(page: number, limit: number, where: Prisma.AppointmentWhereInput, include: Prisma.AppointmentInclude): Promise<PaginatedResult<Appointment[] | []>>;
    getTenantAppointments(include: Prisma.AppointmentInclude, where: Prisma.AppointmentWhereInput): Promise<Readonly<AppointmentProps>[]>;
    findQueueForLocation(tenantId: string, locationId: string, date: Date): Promise<AppointmentProps[] | []>;
    getPatientAppointments(patientId: string, tenantId: string): Promise<Appointment[]>;
    private toDomain;
}
//# sourceMappingURL=appointment.repository.prisma.d.ts.map