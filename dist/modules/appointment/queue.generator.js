import { db } from "../../shared/kernel/prisma";
function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}
/**
 * Atomically generates the next queue number for a tenant+location+day.
 * Same pattern as generateMrn — Prisma's { increment: 1 } compiles to a
 * single atomic UPDATE, so concurrent check-ins can't collide on the
 * same queue number.
 */
export async function generateQueueNumber(tenantId, locationId, date = new Date()) {
    const queueDate = startOfDay(date);
    const sequence = await db().queueSequence.upsert({
        where: {
            tenantId_locationId_queueDate: { tenantId, locationId, queueDate },
        },
        create: { tenantId, locationId, queueDate, lastValue: 1 },
        update: { lastValue: { increment: 1 } },
    });
    return sequence.lastValue;
}
//# sourceMappingURL=queue.generator.js.map