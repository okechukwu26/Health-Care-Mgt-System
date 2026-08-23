import { Worker } from "bullmq";
import { DowngradeSweepJobData } from "./downgradeQueue";
export declare const downgradeWorker: Worker<DowngradeSweepJobData, any, string, import("bullmq").RedisQueueBackend, import("bullmq").JobProgress>;
//# sourceMappingURL=downgradeWorker.d.ts.map