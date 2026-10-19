import { AppointmentRepository } from "../domain/appointment.repository";

export class GetQueueUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  async execute(input: {
    tenantId: string;
    locationId?: string | undefined;
    departmentId?: string | undefined;
    date?: Date | undefined;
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

    const waiting = filtered.filter(
      (a) => a.status === "CONFIRMED" || a.status === "PENDING",
    );
    const triage = filtered.filter((a) => a.status === "CHECKED_IN");
    const inProgress = filtered.filter((a) => a.status === "IN_PROGRESS");

    return {
      waiting,
      triage,
      inProgress,
      result: filtered,
      all: filtered,
    };
  }
}
