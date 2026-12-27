import { NextFunction, Request, Response } from "express";

interface RateLimitOptions {
  windowMs: number;
  max: number;
  message?: string;
}

interface Bucket {
  count: number;
  resetAt: number;
}

let cachedRedis: { incr: (k: string) => Promise<number>; pexpire: (k: string, ms: number) => Promise<number>; pttl: (k: string) => Promise<number> } | null = null;
let redisLoadAttempted = false;

async function getRedisClient() {
  if (!process.env.REDIS_URL) return null;
  if (cachedRedis) return cachedRedis;
  if (redisLoadAttempted) return null;
  redisLoadAttempted = true;
  try {
    const mod = await import("../kernel/redis");
    cachedRedis = mod.redis;
    return cachedRedis;
  } catch {
    return null;
  }
}

export function createRateLimiter(options: RateLimitOptions) {
  const buckets = new Map<string, Bucket>();
  const { windowMs, max, message = "Too many requests, please try again later" } = options;

  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets.entries()) {
      if (bucket.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }, Math.max(windowMs, 60_000));
  cleanup.unref?.();

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const now = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    const key = `ratelimit:${clientIp}:${req.baseUrl}`;

    const redisClient = await getRedisClient();
    if (redisClient) {
      try {
        const count = await redisClient.incr(key);
        if (count === 1) {
          await redisClient.pexpire(key, windowMs);
        }
        const remaining = Math.max(0, max - count);
        res.setHeader("X-RateLimit-Limit", String(max));
        res.setHeader("X-RateLimit-Remaining", String(remaining));

        if (count > max) {
          const ttlMs = await redisClient.pttl(key);
          const retryAfterSec = Math.max(1, Math.ceil((ttlMs > 0 ? ttlMs : windowMs) / 1000));
          res.setHeader("Retry-After", String(retryAfterSec));
          res.status(429).json({
            success: false,
            status: "Too Many Requests",
            statusCode: 429,
            message,
          });
          return;
        }
        next();
        return;
      } catch {
        // Fall through to in-memory limiter if Redis is unavailable
      }
    }

    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 1, resetAt: now + windowMs };
      buckets.set(key, bucket);
    } else {
      bucket.count += 1;
    }

    const remaining = Math.max(0, max - bucket.count);
    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(remaining));

    if (bucket.count > max) {
      const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        success: false,
        status: "Too Many Requests",
        statusCode: 429,
        message,
      });
      return;
    }

    next();
  };
}
