import { Encounter } from './encounter.entity';
export interface EncounterRepository {
    findById(id: string): Promise<Encounter | null>;
    save(encounter: Encounter): Promise<void>;
}
//# sourceMappingURL=encounter.repository.d.ts.map