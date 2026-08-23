import { eventBus } from '../../../shared/kernel/eventBus';
export class CloseEncounterUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(encounterId) {
        const encounter = await this.repo.findById(encounterId);
        if (!encounter)
            throw new Error(`Encounter "${encounterId}" not found`);
        encounter.close();
        await this.repo.save(encounter);
        // consultation has zero knowledge that finance exists or that this
        // triggers invoice generation — that wiring lives in finance/index.ts.
        eventBus.emit('encounter.closed', { encounterId: encounter.id, patientId: encounter.patientId });
    }
}
//# sourceMappingURL=closeEncounter.usecase.js.map