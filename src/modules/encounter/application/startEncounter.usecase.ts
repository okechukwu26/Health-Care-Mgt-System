// startEncounter.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { Encounter } from "../domain/encounter.entity";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterType } from "../../../generated/prisma/enums";
import { AppointmentNotFoundError } from "../../appointment/domain/appointment.errors";

export class StartEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private appointmentRepo: AppointmentRepository,
  ) {}

  async execute(input: {
    tenantId: string;
    patientId: string;
    appointmentId?: string | undefined;
    locationId: string;
    departmentId?: string | undefined;
    clinicianId?: string | undefined;
    type?: EncounterType | undefined;
    chiefComplaint?: string | undefined;
  }): Promise<Encounter> {
    if (input.appointmentId) {
      const appointment = await this.appointmentRepo.findById(
        input.appointmentId,
        input.tenantId,
      );
      if (!appointment) {
        throw new AppointmentNotFoundError();
      }
      const existing = await this.encounterRepo.findByAppointmentId(
        input.appointmentId,
        input.tenantId,
      );
      if (existing) return existing;

      if (appointment && appointment.status === "CHECKED_IN") {
        appointment.start();
        await this.appointmentRepo.save(appointment);
      }
    }

    const encounter = Encounter.create(input);
    return this.encounterRepo.save(encounter);
  }
}
