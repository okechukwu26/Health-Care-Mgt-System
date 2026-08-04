import { prisma } from '../../../shared/kernel/prisma';
import { currentTenantId } from '../../../shared/kernel/tenantContext';
import { Encounter } from '../domain/encounter.entity';
import { EncounterRepository } from '../domain/encounter.repository';

export class PrismaEncounterRepository implements EncounterRepository {
  async findById(id: string): Promise<Encounter | null> {
    const row = await prisma.encounter.findFirst({
      where: { id, tenantId: currentTenantId() },
    });
    if (!row) return null;
    return Encounter.reconstitute({
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId,
      status: row.status ?? 'OPEN',
    });
  }

  async save(encounter: Encounter): Promise<void> {
    const props = encounter.toProps();
    await prisma.encounter.update({
      where: { id: props.id },
      data: { status: props.status },
    });
  }
}
