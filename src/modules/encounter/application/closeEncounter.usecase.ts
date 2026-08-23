// closeEncounter.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";

export class CloseEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private appointmentRepo: AppointmentRepository,
  ) {}

  async execute(id: string, tenantId: string) {
    return runInTransaction(async () => {
      const encounter = await this.encounterRepo.findById(id, tenantId);
      if (!encounter) throw new EncounterNotFoundError();

      encounter.close();
      const saved = await this.encounterRepo.save(encounter);

      if (encounter.appointmentId) {
        const appointment = await this.appointmentRepo.findById(
          encounter.appointmentId,
          tenantId,
        );
        if (appointment && appointment.status === "IN_PROGRESS") {
          appointment.complete();
          await this.appointmentRepo.save(appointment);
        }
      }

      return saved;
    });
  }
}
