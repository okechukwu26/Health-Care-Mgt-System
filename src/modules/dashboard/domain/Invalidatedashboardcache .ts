import { dashboardOverviewCacheKey } from "./Cachekeys";
import { RedisCacheService } from "./Rediscacheservice";

const cache = new RedisCacheService();

/**
 * Call this after any write that changes dashboard numbers — patient
 * registration, staff invite acceptance, invoice payment, bed assignment,
 * appointment completion, etc. — so the next read isn't stale for a full TTL.
 *
 * Example (inside an existing use case, after `save()`):
 *   await invalidateDashboardCache(tenantId);
 */
export async function invalidateDashboardCache(
  tenantId: string,
): Promise<void> {
  await cache.invalidateByPrefix(dashboardOverviewCacheKey(tenantId));
}
