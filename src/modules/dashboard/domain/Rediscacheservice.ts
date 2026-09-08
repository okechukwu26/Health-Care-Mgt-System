import { redis } from "../../../shared/kernel/redis";
import { ICacheService } from "./cacheService";

export class RedisCacheService implements ICacheService {
  async get<T>(key: string): Promise<T | null> {
    const raw = await redis.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      // Corrupt/incompatible cache entry — treat as a miss instead of throwing.
      return null;
    }
  }

  async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  }

  /**
   * Non-blocking prefix invalidation using SCAN (never KEYS — KEYS blocks
   * the Redis event loop and is unsafe on a production dataset).
   */
  async invalidateByPrefix(pattern: string): Promise<void> {
    const stream = redis.scanStream({ match: pattern, count: 100 });
    const pipeline = redis.pipeline();
    let queued = false;

    for await (const keys of stream) {
      if (keys.length) {
        queued = true;
        keys.forEach((key: string) => pipeline.del(key));
      }
    }

    if (queued) await pipeline.exec();
  }
  async setNX(
    key: string,
    value: string,
    ttlSeconds: number,
  ): Promise<boolean> {
    const result = await redis.set(key, value, "EX", ttlSeconds, "NX");
    return result === "OK";
  }

  async delIfMatch(key: string, expectedValue: string): Promise<void> {
    const script = `
      if redis.call("GET", KEYS[1]) == ARGV[1] then
        return redis.call("DEL", KEYS[1])
      else
        return 0
      end
    `;
    await redis.eval(script, 1, key, expectedValue);
  }
  async del(key: string): Promise<void> {
    await redis.del(key);
  }
}
