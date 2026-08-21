import { AppointmentRepository } from "../domain/appointment.repository";
import { AppointmentNotFoundError } from "../domain/appointment.errors";
import { ClinicianDoubleBookedError } from "../domain/appointment.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";

export class RescheduleAppointmentUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: { scheduledAt: Date; durationMinutes?: number },
  ) {
    return runInTransaction(async () => {
      const appointment = await this.appointmentRepo.findById(id, tenantId);
      if (!appointment) throw new AppointmentNotFoundError();

      appointment.reschedule(input);

      if (appointment.clinicianId) {
        const overlap = await this.appointmentRepo.findOverlappingForClinician(
          appointment.clinicianId,
          tenantId,
          appointment.scheduledAt,
          appointment.endsAt,
          appointment.id,
        );
        if (overlap) throw new ClinicianDoubleBookedError();
      }

      return this.appointmentRepo.save(appointment);
    });
  }
}
