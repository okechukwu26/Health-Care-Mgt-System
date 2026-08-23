import { Worker } from "bullmq";
import { WebhookJobData } from "./webhookQueue";
export declare const webhookWorker: Worker<WebhookJobData, any, string, import("bullmq").RedisQueueBackend, import("bullmq").JobProgress>;
//# sourceMappingURL=webhookWorker.d.ts.map