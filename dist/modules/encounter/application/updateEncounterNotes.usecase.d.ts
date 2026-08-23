import { EncounterRepository } from "../domain/encounter.repository";
export declare class UpdateEncounterNotesUsecase {
    private encounterRepo;
    constructor(encounterRepo: EncounterRepository);
    execute(id: string, tenantId: string, input: {
        chiefComplaint?: string;
        history?: string;
        examinationNotes?: string;
        assessment?: string;
        plan?: string;
        followUpDate?: Date;
    }): Promise<import("../domain/encounter.entity").Encounter>;
}
//# sourceMappingURL=updateEncounterNotes.usecase.d.ts.map