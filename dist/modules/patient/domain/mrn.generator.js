import { db } from "../../../shared/kernel/prisma";
export async function generateMrn(tenantId) {
    const sequence = await db().mrnSequence.upsert({
        where: { tenantId },
        create: { tenantId, lastValue: 1 },
        update: { lastValue: { increment: 1 } },
    });
    const year = new Date().getFullYear();
    const padded = String(sequence.lastValue).padStart(6, "0");
    return `MRN-${year}-${padded}`;
}
//# sourceMappingURL=mrn.generator.js.map