import { ConnectionOptions } from "bullmq";
import IORedis from "ioredis";
/**
 * BullMQ requires maxRetriesPerRequest: null on the underlying ioredis
 * connection — without it, BullMQ's blocking commands (used internally
 * for job polling) will throw after ioredis's default retry limit is
 * hit, silently breaking the worker. This is a BullMQ-specific
 * requirement, not a general Redis best practice.
 */
export declare const redisConnection: ConnectionOptions;
/**
 * A plain ioredis client for anything outside BullMQ that needs Redis
 * directly (caching, rate limiting, etc.) — separate from the
 * BullMQ-specific connection options above, since BullMQ manages its
 * own internal connections from the options object, not this instance.
 */
export declare const redis: IORedis<"legacy">;
//# sourceMappingURL=redis.d.ts.map