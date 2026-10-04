import { Queue } from "bullmq";
import { redisConnection } from "../shared/kernel/redis";

export interface AutoClockOutJobData {
  triggeredAt: string; // ISO timestamp
}

export const autoClockOutQueue = new Queue<AutoClockOutJobData>(
  "attendance-auto-clock-out",
  {
    connection: redisConnection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 5_000 },
      removeOnComplete: { age: 86_400 }, // keep 24 hours
      removeOnFail: false,
    },
  },
);

/**
 * Registers a repeatable job that checks for expired duty shifts every 5 minutes.
 * Safe to call on server startup (upsertJobScheduler is idempotent).
 */
export async function scheduleAutoClockOutSweep(): Promise<void> {
  await autoClockOutQueue.upsertJobScheduler(
    "auto-clock-out-sweep",
    { every: 5 * 60 * 1000 }, // every 5 minutes
    {
      name: "sweep",
      data: { triggeredAt: new Date().toISOString() },
    },
  );
}
