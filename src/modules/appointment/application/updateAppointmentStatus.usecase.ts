import { AppointmentRepository } from "../domain/appointment.repository";
import { AppointmentNotFoundError } from "../domain/appointment.errors";
import { generateQueueNumber } from "../queue.generator";
import { ForbiddenError } from "../../../errors";

export class UpdateAppointmentStatusUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  private async loadOrThrow(id: string, tenantId: string) {
    const appointment = await this.appointmentRepo.findById(id, tenantId);
    if (!appointment) throw new AppointmentNotFoundError();
    return appointment;
  }

  private assertAssignedClinicianOwner(
    appointment: { clinicianId: string | null },
    actorUserId: string,
  ) {
    if (!appointment.clinicianId || appointment.clinicianId !== actorUserId) {
      throw new ForbiddenError(
        "Only the clinician assigned to this appointment can manage its consultation session",
      );
    }
  }

  async confirm(id: string, tenantId: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    appointment.confirm();
    return this.appointmentRepo.save(appointment);
  }

  async checkIn(id: string, tenantId: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    const queueNumber = await generateQueueNumber(
      tenantId,
      appointment.locationId,
    );
    appointment.checkIn(queueNumber);
    return this.appointmentRepo.save(appointment);
  }

  async start(id: string, tenantId: string, actorUserId: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    this.assertAssignedClinicianOwner(appointment, actorUserId);
    appointment.start();
    return this.appointmentRepo.save(appointment);
  }

  async complete(id: string, tenantId: string, actorUserId: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    this.assertAssignedClinicianOwner(appointment, actorUserId);
    appointment.complete();
    return this.appointmentRepo.save(appointment);
  }

  async cancel(id: string, tenantId: string, reason?: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    appointment.cancel(reason);
    return this.appointmentRepo.save(appointment);
  }

  async markNoShow(id: string, tenantId: string) {
    const appointment = await this.loadOrThrow(id, tenantId);
    appointment.markNoShow();
    return this.appointmentRepo.save(appointment);
  }
}
