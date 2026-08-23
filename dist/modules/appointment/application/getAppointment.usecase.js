import { AppointmentNotFoundError } from "../domain/appointment.errors";
export class GetAppointmentUsecase {
    appointmentRepo;
    constructor(appointmentRepo) {
        this.appointmentRepo = appointmentRepo;
    }
    async getById(id, tenantId) {
        const appointment = await this.appointmentRepo.findById(id, tenantId);
        if (!appointment)
            throw new AppointmentNotFoundError();
        return appointment;
    }
    async getForPatient(patientId, tenantId) {
        return this.appointmentRepo.getPatientAppointments(patientId, tenantId);
    }
    async getAllTenantAppointments(input) {
        let where = { tenantId: input.tenantId };
        if (input.locationId)
            where.locationId = input.locationId;
        if (input.departmentId)
            where.departmentId = input.departmentId;
        if (input.clinicianId)
            where.clinicianId = input.clinicianId;
        if (input.status)
            where.status = input.status;
        if (input.fromDate || input.toDate) {
            where.scheduledAt = {
                ...(input.fromDate && { gte: input.fromDate }),
                ...(input.toDate && { lte: input.toDate }),
            };
        }
        const include = {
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
            patient: true,
        };
        if (!input.page || !input.limit) {
            return this.appointmentRepo.getTenantAppointments(include, where);
        }
        return this.appointmentRepo.getPaginatedTenantAppointments(input.page, input.limit, where, include);
    }
}
//# sourceMappingURL=getAppointment.usecase.js.map