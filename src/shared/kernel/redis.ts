import { ConnectionOptions } from "bullmq";
import IORedis from "ioredis";

if (!process.env.REDIS_URL) {
  throw new Error("REDIS_URL is not set");
}

/**
 * BullMQ requires maxRetriesPerRequest: null on the underlying ioredis
 * connection — without it, BullMQ's blocking commands (used internally
 * for job polling) will throw after ioredis's default retry limit is
 * hit, silently breaking the worker. This is a BullMQ-specific
 * requirement, not a general Redis best practice.
 */
export const redisConnection: ConnectionOptions = {
  host: new URL(process.env.REDIS_URL).hostname,
  port: Number(new URL(process.env.REDIS_URL).port || 6379),
  password: new URL(process.env.REDIS_URL).password || undefined,
  maxRetriesPerRequest: null,
};

/**
 * A plain ioredis client for anything outside BullMQ that needs Redis
 * directly (caching, rate limiting, etc.) — separate from the
 * BullMQ-specific connection options above, since BullMQ manages its
 * own internal connections from the options object, not this instance.
 */
export const redis = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
});

redis.on("error", (err) => {
  console.error("Redis connection error:", err.message);
});

redis.on("connect", () => {
  console.log("Redis connected");
});
