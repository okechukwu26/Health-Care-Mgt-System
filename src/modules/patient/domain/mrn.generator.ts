import { db } from "../../../shared/kernel/prisma";

export async function generateMrn(tenantId: string): Promise<string> {
  const sequence = await db().mrnSequence.upsert({
    where: { tenantId },
    create: { tenantId, lastValue: 1 },
    update: { lastValue: { increment: 1 } },
  });

  const year = new Date().getFullYear();
  const padded = String(sequence.lastValue).padStart(6, "0");
  return `MRN-${year}-${padded}`;
}
