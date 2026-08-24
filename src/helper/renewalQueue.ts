import { Queue } from "bullmq";
import { redisConnection } from "../shared/kernel/redis";

export interface RenewalSweepJobData {
  triggeredAt: string; // ISO timestamp, informational only
}

export const renewalQueue = new Queue<RenewalSweepJobData>(
  "subscription-renewals",
  {
    connection: redisConnection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 10_000 },
      removeOnComplete: { age: 604_800 }, // keep 7 days
      removeOnFail: false, // a failed renewal sweep means tenants who should've been auto-debited weren't — needs a trail, not silent cleanup
    },
  },
);

/**
 * Registers the daily repeatable job. Safe to call on every server boot
 * — upsertJobScheduler is idempotent by schedulerId, so re-registering
 * on restart updates the existing schedule rather than duplicating it.
 */
export async function scheduleRenewalSweep(): Promise<void> {
  // await renewalQueue.upsertJobScheduler(
  //   "renewal-sweep-daily",
  //   { pattern: "0 1 * * *" }, // daily at 1am — offset from the downgrade sweep's midnight run to avoid both hammering the DB at the same instant
  //   {
  //     name: "sweep",
  //     data: { triggeredAt: new Date().toISOString() },
  //   },
  // );
}
/**

 * TEST ONLY:

 * Runs the renewal sweep every 10 seconds.

 */

// export async function scheduleRenewalSweep(): Promise<void> {
//   await renewalQueue.upsertJobScheduler(
//     "renewal-sweep-test",

//     {
//       every: 10_000,
//     },

//     {
//       name: "sweep",

//       data: {
//         triggeredAt: new Date().toISOString(),
//       },
//     },
//   );
// }
