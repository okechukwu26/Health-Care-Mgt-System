import { UnrecoverableError, Worker } from "bullmq";
import { db } from "../shared/kernel/prisma";
import { ROTA_EMAIL_QUEUE, type RotaEmailJob } from "./rota-email.queue";
import { EmailSendError } from "../modules/rota/domain/emailSendError";
import { ShiftProps } from "../modules/shift";
import { RotaEmailService } from "../modules/rota";
import { redisConnection } from "../shared/kernel/redis";
import { shiftRepo } from "../modules/repo";

const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : String(e);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// 4xx from the provider (bad address, validation) will never succeed. 408 and 429 will.
const isPermanent = (e: unknown) =>
  e instanceof EmailSendError &&
  e.statusCode !== undefined &&
  e.statusCode >= 400 &&
  e.statusCode < 500 &&
  ![408, 429].includes(e.statusCode);

export interface Deps {
  shiftRepo: {
    findShiftsByIds(tenantId: string, ids: string[]): Promise<ShiftProps[]>;
  };
  emailService: {
    sendRotaSummaryEmail(
      i: Parameters<RotaEmailService["sendRotaSummaryEmail"]>[0],
    ): Promise<string | undefined>;
  };
}

export function startRotaEmailWorker(
  deps: Deps = { shiftRepo, emailService: new RotaEmailService() },
) {
  const settle = (
    id: string,
    data: {
      status: "QUEUED" | "SENT" | "FAILED" | "SKIPPED";
      lastError?: string | null;
    } & Record<string, unknown>,
  ) =>
    // never overwrite a delivery that already went out
    db().rotaNotificationDelivery.updateMany({
      where: { id, status: { not: "SENT" } },
      data,
    });

  // Once the email has gone out, a DB hiccup must NOT cause a retry (duplicate email).
  // Retry the bookkeeping a few times, then log and let the job complete.
  const recordSent = async (id: string, messageId: string | undefined) => {
    for (let i = 0; i < 3; i++) {
      try {
        await settle(id, {
          status: "SENT",
          sentAt: new Date(),
          providerMessageId: messageId ?? null,
          lastError: null,
        });
        return;
      } catch (e) {
        if (i < 2) await sleep(500 * 2 ** i);
        else
          console.error(
            `[rota-email] email sent but could not mark delivery ${id} SENT (messageId=${messageId}):`,
            e,
          );
      }
    }
  };

  const worker = new Worker<RotaEmailJob>(
    ROTA_EMAIL_QUEUE,
    async (job) => {
      const d = await db().rotaNotificationDelivery.findUnique({
        where: { id: job.data.deliveryId },
        include: { batch: true },
      });
      if (!d) throw new UnrecoverableError("Delivery not found");
      if (d.status === "SENT" || d.status === "SKIPPED") return; // duplicate or stalled rerun

      if (!d.email) {
        await settle(d.id, { status: "FAILED", lastError: "No email address" });
        throw new UnrecoverableError("No email address");
      }

      // Guarded claim: never flip a SENT/SKIPPED row back to SENDING (race with a duplicate job)
      const claimed = await db().rotaNotificationDelivery.updateMany({
        where: { id: d.id, status: { notIn: ["SENT", "SKIPPED"] } },
        data: { status: "SENDING", attempts: { increment: 1 } },
      });
      if (claimed.count === 0) return;

      let messageId: string | undefined;
      try {
        const shifts = await deps.shiftRepo.findShiftsByIds(
          d.tenantId,
          d.shiftIds as string[],
        );
        if (shifts.length === 0) {
          await settle(d.id, {
            status: "SKIPPED",
            lastError: "No active shifts left to send",
          });
          return;
        }

        messageId = await deps.emailService.sendRotaSummaryEmail({
          staffEmail: d.email,
          staffName: d.name,
          periodLabel: d.batch.periodLabel,
          shifts,
          tenantName: d.batch.tenantName,
          tenantLogoUrl: d.batch.tenantLogoUrl ?? undefined,
        });
      } catch (err) {
        const permanent = isPermanent(err);
        const isLast = job.attemptsMade + 1 >= (job.opts.attempts ?? 1);
        try {
          await settle(d.id, {
            status: permanent || isLast ? "FAILED" : "QUEUED", // QUEUED = waiting for its retry
            lastError: errorMessage(err).slice(0, 1000),
          });
        } catch (dbErr) {
          // don't let a bookkeeping failure mask the real error
          console.error("[rota-email] failed to record failure:", dbErr);
        }
        if (permanent) throw new UnrecoverableError(errorMessage(err));
        throw err;
      }

      await recordSent(d.id, messageId);
    },
    {
      connection: redisConnection,
      concurrency: 5,
      limiter: { max: 10, duration: 1_000 }, // stay under the provider's rate limit
    },
  );

  // A job that stalls past maxStalledCount fails outside the processor above
  worker.on("failed", (job, err) => {
    if (job && /stalled/i.test(err.message)) {
      db()
        .rotaNotificationDelivery.updateMany({
          where: {
            id: job.data.deliveryId,
            status: { in: ["QUEUED", "SENDING"] },
          },
          data: { status: "FAILED", lastError: err.message },
        })
        .catch((e) => console.error("[rota-email] stalled handler error:", e));
    }
  });
  worker.on("error", (err) => console.error("[rota-email] worker error:", err));

  return worker;
}