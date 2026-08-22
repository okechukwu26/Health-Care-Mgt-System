import { AppointmentRepository } from "../domain/appointment.repository";
import { Appointment } from "../domain/appointment.entity";

import { runInTransaction } from "../../../shared/kernel/prisma";
import { generateQueueNumber } from "../queue.generator";

export class WalkInUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  async execute(input: {
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string;
    clinicianId?: string;
    reason?: string;
  }): Promise<Appointment> {
    return runInTransaction(async () => {
      const appointment = Appointment.create({
        ...input,
        scheduledAt: new Date(),
        durationMinutes: 30,
      });

      appointment.confirm();
      const queueNumber = await generateQueueNumber(
        input.tenantId,
        input.locationId,
      );
      appointment.checkIn(queueNumber);

      return this.appointmentRepo.save(appointment);
    });
  }
}
