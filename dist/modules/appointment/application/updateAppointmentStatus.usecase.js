import { AppointmentNotFoundError } from "../domain/appointment.errors";
import { generateQueueNumber } from "../queue.generator";
export class UpdateAppointmentStatusUsecase {
    appointmentRepo;
    constructor(appointmentRepo) {
        this.appointmentRepo = appointmentRepo;
    }
    async loadOrThrow(id, tenantId) {
        const appointment = await this.appointmentRepo.findById(id, tenantId);
        if (!appointment)
            throw new AppointmentNotFoundError();
        return appointment;
    }
    async confirm(id, tenantId) {
        const appointment = await this.loadOrThrow(id, tenantId);
        appointment.confirm();
        return this.appointmentRepo.save(appointment);
    }
    async checkIn(id, tenantId) {
        const appointment = await this.loadOrThrow(id, tenantId);
        const queueNumber = await generateQueueNumber(tenantId, appointment.locationId);
        appointment.checkIn(queueNumber);
        return this.appointmentRepo.save(appointment);
    }
    async start(id, tenantId) {
        const appointment = await this.loadOrThrow(id, tenantId);
        appointment.start();
        return this.appointmentRepo.save(appointment);
    }
    async complete(id, tenantId) {
        const appointment = await this.loadOrThrow(id, tenantId);
        appointment.complete();
        return this.appointmentRepo.save(appointment);
    }
    async cancel(id, tenantId, reason) {
        const appointment = await this.loadOrThrow(id, tenantId);
        appointment.cancel(reason);
        return this.appointmentRepo.save(appointment);
    }
    async markNoShow(id, tenantId) {
        const appointment = await this.loadOrThrow(id, tenantId);
        appointment.markNoShow();
        return this.appointmentRepo.save(appointment);
    }
}
//# sourceMappingURL=updateAppointmentStatus.usecase.js.map