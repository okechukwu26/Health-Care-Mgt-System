import { db } from "./prisma";
import { redis } from "./redis";

const TTL_SECONDS = 30;
const REDIS_TIMEOUT_MS = 200;
const DATE_KEYS = new Set(["deletedAt", "trialEndsAt", "gracePeriodEndsAt"]);

const cacheKey = (id: string) => `auth:membership:${id}`;

function queryMembership(id: string) {
  return db().membership.findFirst({
    where: { id, deletedAt: null },
    select: {
      id: true,
      tenantId: true,
      type: true,
      status: true,
      primaryLocationId: true,
      user: { select: { id: true, status: true, deletedAt: true } },
      staffProfile: {
        select: {
          id: true,
          locationId: true,
          assignments: {
            where: { isActive: true },
            select: { locationId: true, isPrimary: true },
          },
        },
      },
      roles: {
        select: {
          locationId: true,
          role: { select: { id: true, code: true, name: true } },
        },
      },
      tenant: {
        select: {
          name: true,
          currentSubscription: {
            select: {
              id: true,
              trialEndsAt: true,
              status: true,
              gracePeriodEndsAt: true,
            },
          },
        },
      },
    },
  });
}

type AuthMembership = Awaited<ReturnType<typeof queryMembership>>;

// A slow or unreachable Redis must never stall authentication
async function withTimeout<T>(promise: Promise<T>): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error("Redis timeout")),
      REDIS_TIMEOUT_MS,
    );
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

export async function getMembershipForAuth(
  id: string,
): Promise<AuthMembership> {
  try {
    const raw = await withTimeout(redis.get(cacheKey(id)));
    if (raw) {
      return JSON.parse(raw, (key, value) =>
        DATE_KEYS.has(key) && typeof value === "string"
          ? new Date(value)
          : value,
      ) as AuthMembership;
    }
  } catch (err) {
    console.warn("[auth-cache] read failed:", (err as Error).message);
  }

  const membership = await queryMembership(id);

  if (membership) {
    redis
      .set(cacheKey(id), JSON.stringify(membership), "EX", TTL_SECONDS)
      .catch((err) => console.warn("[auth-cache] write failed:", err.message));
  }

  return membership;
}

export async function invalidateMembership(id: string): Promise<void> {
  try {
    await withTimeout(redis.del(cacheKey(id)));
  } catch (err) {
    console.warn("[auth-cache] invalidate failed:", (err as Error).message);
  }
}
