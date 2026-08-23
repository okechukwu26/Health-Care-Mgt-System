import { Worker } from "bullmq";
import { RenewalSweepJobData } from "./renewalQueue";
export declare const renewalWorker: Worker<RenewalSweepJobData, any, string, import("bullmq").RedisQueueBackend, import("bullmq").JobProgress>;
//# sourceMappingURL=renewalWorker.d.ts.map