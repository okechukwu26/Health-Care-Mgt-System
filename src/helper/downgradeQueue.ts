import { Queue } from "bullmq";
import { redisConnection } from "../shared/kernel/redis";

export interface DowngradeSweepJobData {
  triggeredAt: string; // ISO timestamp, informational only — useful when inspecting job history
}

export const downgradeQueue = new Queue<DowngradeSweepJobData>(
  "deferred-downgrades",
  {
    connection: redisConnection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 10_000 },
      removeOnComplete: { age: 604_800 }, // keep 7 days — this only runs once a day, worth a longer trail than the high-volume webhook queue
      removeOnFail: false, // a failed downgrade sweep means tenants are stuck overpaying past their downgrade date — never silently drop that
    },
  },
);

/**
 * Registers the daily repeatable job. Call this once at server startup,
 * not per-request — BullMQ deduplicates repeatable jobs by their repeat
 * config, so calling this on every boot is safe and idempotent, not a
 * source of duplicate schedules.
 */
export async function scheduleDowngradeSweep(): Promise<void> {
  await downgradeQueue.upsertJobScheduler(
    "downgrade-sweep-daily", // schedulerId — the stable identity BullMQ dedupes on
    { pattern: "0 0 * * *" }, // repeat options
    {
      name: "sweep",
      data: { triggeredAt: new Date().toISOString() },
    },
  );
}
