import { AppointmentRepository } from "../domain/appointment.repository";
import { AppointmentNotFoundError } from "../domain/appointment.errors";

export class UpdateAppointmentDetailsUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  async execute(
    id: string,
    tenantId: string,
    patientId: string,
    input: {
      reason?: string;
      notes?: string;
      clinicianId?: string;
      departmentId?: string;
    },
  ) {
    const appointment = await this.appointmentRepo.findById(id, tenantId);
    if (!appointment) throw new AppointmentNotFoundError();

    appointment.updateDetails(input);
    return this.appointmentRepo.save(appointment);
  }
}
