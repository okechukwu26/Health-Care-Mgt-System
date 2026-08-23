import { Encounter } from '../domain/encounter.entity';
import { EncounterRepository } from '../domain/encounter.repository';
export declare class PrismaEncounterRepository implements EncounterRepository {
    findById(id: string): Promise<Encounter | null>;
    save(encounter: Encounter): Promise<void>;
}
//# sourceMappingURL=prismaEncounter.repository.d.ts.map