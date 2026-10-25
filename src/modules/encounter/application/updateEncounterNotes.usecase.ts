// updateEncounterNotes.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";
import { ForbiddenError } from "../../../errors";

export class UpdateEncounterNotesUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private appointmentRepo?: AppointmentRepository,
  ) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      chiefComplaint?: string;
      history?: string;
      examinationNotes?: string;
      assessment?: string;
      plan?: string;
      followUpDate?: Date;
    },
    actorUserId?: string,
  ) {
    const encounter = await this.encounterRepo.findById(id, tenantId);
    if (!encounter) throw new EncounterNotFoundError();

    if (encounter.appointmentId && actorUserId && this.appointmentRepo) {
      const appointment = await this.appointmentRepo.findById(
        encounter.appointmentId,
        tenantId,
      );
      if (
        appointment?.clinicianId &&
        appointment.clinicianId !== actorUserId
      ) {
        throw new ForbiddenError(
          "Only the clinician assigned to this appointment can update its consultation session notes",
        );
      }
    } else if (
      encounter.clinicianId &&
      actorUserId &&
      encounter.clinicianId !== actorUserId
    ) {
      throw new ForbiddenError(
        "Only the assigned clinician can update this encounter's clinical notes",
      );
    }

    encounter.updateNotes(input);
    return this.encounterRepo.save(encounter);
  }
}
