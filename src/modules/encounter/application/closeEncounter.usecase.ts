// closeEncounter.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { ForbiddenError } from "../../../errors";

export class CloseEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private appointmentRepo: AppointmentRepository,
  ) {}

  async execute(id: string, tenantId: string, actorUserId?: string) {
    return runInTransaction(async () => {
      const encounter = await this.encounterRepo.findById(id, tenantId);
      if (!encounter) throw new EncounterNotFoundError();

      if (encounter.appointmentId) {
        const appointment = await this.appointmentRepo.findById(
          encounter.appointmentId,
          tenantId,
        );
        if (appointment) {
          if (
            appointment.clinicianId &&
            actorUserId &&
            appointment.clinicianId !== actorUserId
          ) {
            throw new ForbiddenError(
              "Only the clinician assigned to this appointment can complete its consultation session",
            );
          }
          if (appointment.status === "IN_PROGRESS") {
            appointment.complete();
            await this.appointmentRepo.save(appointment);
          }
        }
      } else if (
        encounter.clinicianId &&
        actorUserId &&
        encounter.clinicianId !== actorUserId
      ) {
        throw new ForbiddenError(
          "Only the assigned clinician can close this encounter",
        );
      }

      encounter.close();
      const saved = await this.encounterRepo.save(encounter);

      return saved;
    });
  }
}
