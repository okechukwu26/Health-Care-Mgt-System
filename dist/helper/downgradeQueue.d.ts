import { Queue } from "bullmq";
export interface DowngradeSweepJobData {
    triggeredAt: string;
}
export declare const downgradeQueue: Queue<DowngradeSweepJobData, any, string, DowngradeSweepJobData, any, string, import("bullmq").RedisQueueBackend>;
/**
 * Registers the daily repeatable job. Call this once at server startup,
 * not per-request — BullMQ deduplicates repeatable jobs by their repeat
 * config, so calling this on every boot is safe and idempotent, not a
 * source of duplicate schedules.
 */
export declare function scheduleDowngradeSweep(): Promise<void>;
//# sourceMappingURL=downgradeQueue.d.ts.map