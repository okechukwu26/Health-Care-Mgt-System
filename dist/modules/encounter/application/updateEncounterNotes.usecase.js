import { EncounterNotFoundError } from "../domain/encounter.errors";
export class UpdateEncounterNotesUsecase {
    encounterRepo;
    constructor(encounterRepo) {
        this.encounterRepo = encounterRepo;
    }
    async execute(id, tenantId, input) {
        const encounter = await this.encounterRepo.findById(id, tenantId);
        if (!encounter)
            throw new EncounterNotFoundError();
        encounter.updateNotes(input);
        return this.encounterRepo.save(encounter);
    }
}
//# sourceMappingURL=updateEncounterNotes.usecase.js.map