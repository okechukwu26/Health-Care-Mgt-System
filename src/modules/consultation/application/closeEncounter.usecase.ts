import { EncounterRepository } from '../domain/encounter.repository';
import { eventBus } from '../../../shared/kernel/eventBus';

export class CloseEncounterUseCase {
  constructor(private repo: EncounterRepository) {}

  async execute(encounterId: string): Promise<void> {
    const encounter = await this.repo.findById(encounterId);
    if (!encounter) throw new Error(`Encounter "${encounterId}" not found`);

    encounter.close();
    await this.repo.save(encounter);

    // consultation has zero knowledge that finance exists or that this
    // triggers invoice generation — that wiring lives in finance/index.ts.
    eventBus.emit('encounter.closed', { encounterId: encounter.id, patientId: encounter.patientId });
  }
}
