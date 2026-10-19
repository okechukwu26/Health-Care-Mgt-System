import { Queue } from "bullmq";
import { redisConnection } from "../shared/kernel/redis";

export const ROTA_EMAIL_QUEUE = "rota-email";
export const ROTA_EMAIL_ATTEMPTS = 5;

export interface RotaEmailJob {
  deliveryId: string;
}

export const rotaEmailQueue = new Queue<RotaEmailJob>(ROTA_EMAIL_QUEUE, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: ROTA_EMAIL_ATTEMPTS,
    backoff: { type: "exponential", delay: 30_000 }, // 30s, 1m, 2m, 4m
    removeOnComplete: { age: 86_400, count: 5_000 },
    removeOnFail: { age: 14 * 86_400 },
  },
});

// BullMQ rejects custom ids containing ":", hence the dash
export const rotaEmailJobId = (deliveryId: string, queuedCount: number) =>
  `${deliveryId}-${queuedCount}`;
