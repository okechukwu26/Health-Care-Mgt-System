import { prisma } from '../../../shared/kernel/prisma';
import { currentTenantId } from '../../../shared/kernel/tenantContext';
import { Encounter } from '../domain/encounter.entity';
export class PrismaEncounterRepository {
    async findById(id) {
        const row = await prisma.encounter.findFirst({
            where: { id, tenantId: currentTenantId() },
        });
        if (!row)
            return null;
        return Encounter.reconstitute({
            id: row.id,
            tenantId: row.tenantId,
            patientId: row.patientId,
            status: row.status ?? 'OPEN',
        });
    }
    async save(encounter) {
        const props = encounter.toProps();
        await prisma.encounter.update({
            where: { id: props.id },
            data: { status: props.status },
        });
    }
}
//# sourceMappingURL=prismaEncounter.repository.js.map