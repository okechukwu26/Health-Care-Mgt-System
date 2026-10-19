// src/modules/rota/application/rotaNotification.service.ts
import { db } from "../../../shared/kernel/prisma";
// adjust this path to wherever rota-email.queue.ts lives
import { rotaEmailQueue, rotaEmailJobId } from "../../../helper/rota-email.queue";
import type {
  NotificationRecipient,
  RotaNotificationService as IRotaNotificationService,
} from "./rota.usecases";

export class RotaNotificationService implements IRotaNotificationService {
    async enqueueBatch(input: {
        tenantId: string;
        createdById?: string | undefined;
        periodLabel: string;
        tenantName: string;
        recipients: NotificationRecipient[];
      }): Promise<{ batchId: string | null; queuedCount: number }> {
    const recipients = input.recipients.filter(
      (r) => r.email && r.shiftIds.length > 0,
    );
    if (recipients.length === 0) return { batchId: null, queuedCount: 0 };

    // 1. Persist first, so the worker always finds its delivery row
    const batch = await db().$transaction(async (tx) => {
      const created = await tx.rotaNotificationBatch.create({
        data: {
          tenantId: input.tenantId,
          createdById: input.createdById ?? null,
          periodLabel: input.periodLabel,
          tenantName: input.tenantName,
        },
      });

      await tx.rotaNotificationDelivery.createMany({
        data: recipients.map((r) => ({
          batchId: created.id,
          tenantId: input.tenantId,
          userId: r.userId,
          email: r.email,
          name: r.name,
          shiftIds: r.shiftIds,
          status: "QUEUED" as const,
          queuedCount: 1,
        })),
      });

      return created;
    });

    const deliveries = await db().rotaNotificationDelivery.findMany({
      where: { batchId: batch.id },
      select: { id: true, queuedCount: true },
    });

    // 2. Enqueue. If Redis is down, don't leave rows stuck in QUEUED forever.
    try {
      await rotaEmailQueue.addBulk(
        deliveries.map((d) => ({
          name: "send",
          data: { deliveryId: d.id },
          opts: { jobId: rotaEmailJobId(d.id, d.queuedCount) },
        })),
      );
    } catch (err) {
      await db().rotaNotificationDelivery.updateMany({
        where: { batchId: batch.id, status: "QUEUED" },
        data: {
          status: "FAILED",
          lastError: "Could not enqueue: " + (err instanceof Error ? err.message : String(err)),
        },
      });
      throw err;
    }

    return { batchId: batch.id, queuedCount: deliveries.length };
  }
}