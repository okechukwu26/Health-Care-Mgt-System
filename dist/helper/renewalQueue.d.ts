import { Queue } from "bullmq";
export interface RenewalSweepJobData {
    triggeredAt: string;
}
export declare const renewalQueue: Queue<RenewalSweepJobData, any, string, RenewalSweepJobData, any, string, import("bullmq").RedisQueueBackend>;
/**
 * Registers the daily repeatable job. Safe to call on every server boot
 * — upsertJobScheduler is idempotent by schedulerId, so re-registering
 * on restart updates the existing schedule rather than duplicating it.
 */
/**

 * TEST ONLY:

 * Runs the renewal sweep every 10 seconds.

 */
export declare function scheduleRenewalSweep(): Promise<void>;
//# sourceMappingURL=renewalQueue.d.ts.map