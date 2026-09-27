import { AppointmentRepository } from "../domain/appointment.repository";

export class GetQueueUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  async execute(input: {
    tenantId: string;
    locationId: string;
    departmentId?: string;
    date?: Date;
  }) {
    const all = await this.appointmentRepo.findQueueForLocation(
      input.tenantId,
      input.date ?? new Date(),
      input.locationId,
    );

    // Department is a display filter on top of the location-wide queue,
    // not a separate sequence — see schema note on QueueSequence above.
    const filtered = input.departmentId
      ? all.filter((a) => a.departmentId === input.departmentId)
      : all;

    return {
      waiting: filtered.filter((a) => a.status === "CHECKED_IN"),
      inProgress: filtered.filter((a) => a.status === "IN_PROGRESS"),
    };
  }
}
