import { Queue } from "bullmq";
import { redisConnection } from "../shared/kernel/redis";
// assumes you have a shared ioredis connection config

export interface WebhookJobData {
  webhookEventId: string;
  provider: "STRIPE" | "PAYSTACK" | "FLUTTERWAVE";
}

export const webhookQueue = new Queue<WebhookJobData>("payment-webhooks", {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: "exponential", delay: 5000 },
    removeOnComplete: { age: 86400 }, // keep 1 day for debugging
    removeOnFail: false, // keep failed jobs indefinitely — payment failures need a trail, not silent cleanup
  },
});
