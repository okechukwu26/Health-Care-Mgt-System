import { EncounterRepository } from '../domain/encounter.repository';
export declare class CloseEncounterUseCase {
    private repo;
    constructor(repo: EncounterRepository);
    execute(encounterId: string): Promise<void>;
}
//# sourceMappingURL=closeEncounter.usecase.d.ts.map