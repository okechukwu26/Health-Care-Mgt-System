// updateEncounterNotes.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";

export class UpdateEncounterNotesUsecase {
  constructor(private encounterRepo: EncounterRepository) {}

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
  ) {
    const encounter = await this.encounterRepo.findById(id, tenantId);
    if (!encounter) throw new EncounterNotFoundError();
    encounter.updateNotes(input);
    return this.encounterRepo.save(encounter);
  }
}
