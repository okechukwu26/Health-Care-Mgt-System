import {
  DASHBOARD_OVERVIEW_TTL_SECONDS,
  dashboardOverviewCacheKey,
} from "../domain/Cachekeys";
import { ICacheService } from "../domain/cacheService";
import {
  DashboardOverviewMetrics,
  IDashboardAnalyticsRepository,
} from "../domain/dashboard.repository";

/**
 * Decorator pattern: wraps the real (Prisma) repository with cache-aside
 * behavior. The use case depends only on IDashboardAnalyticsRepository and
 * has no idea caching is happening — swap this out in tests with the plain
 * PrismaDashboardAnalyticsRepository.
 */
export class CachedDashboardAnalyticsRepository implements IDashboardAnalyticsRepository {
  constructor(
    private readonly inner: IDashboardAnalyticsRepository,
    private readonly cache: ICacheService,
  ) {}

  async getOverview(tenantId: string): Promise<DashboardOverviewMetrics> {
    const key = dashboardOverviewCacheKey(tenantId);

    const cached = await this.cache.get<DashboardOverviewMetrics>(key);
    if (cached) return cached;

    const fresh = await this.inner.getOverview(tenantId);
    await this.cache.set(key, fresh, DASHBOARD_OVERVIEW_TTL_SECONDS);
    return fresh;
  }
}
