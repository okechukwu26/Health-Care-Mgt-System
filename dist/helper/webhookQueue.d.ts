import { Queue } from "bullmq";
export interface WebhookJobData {
    webhookEventId: string;
    provider: "STRIPE" | "PAYSTACK" | "FLUTTERWAVE";
}
export declare const webhookQueue: Queue<WebhookJobData, any, string, WebhookJobData, any, string, import("bullmq").RedisQueueBackend>;
//# sourceMappingURL=webhookQueue.d.ts.map