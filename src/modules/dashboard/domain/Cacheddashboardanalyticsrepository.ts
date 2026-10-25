import { randomUUID } from "crypto";
import {
  DASHBOARD_OVERVIEW_TTL_SECONDS,
  dashboardOverviewCacheKey,
} from "./Cachekeys";
import { ICacheService } from "./cacheService";
import {
  DashboardOverviewMetrics,
  IDashboardAnalyticsRepository,
} from "./dashboard.repository";
const LOCK_TTL_SECONDS = 10; // must exceed how long getOverview() realistically takes
const LOCK_POLL_INTERVAL_MS = 100;
const LOCK_POLL_MAX_ATTEMPTS = 30;

export class CachedDashboardAnalyticsRepository implements IDashboardAnalyticsRepository {
  constructor(
    private readonly inner: IDashboardAnalyticsRepository,
    private readonly cache: ICacheService,
  ) {}

  async getOverview(tenantId: string): Promise<DashboardOverviewMetrics> {
    const key = dashboardOverviewCacheKey(tenantId);

    const cached = await this.cache.get<DashboardOverviewMetrics>(key);
    if (cached) return cached;

    // const fresh = await this.inner.getOverview(tenantId);
    return this.getOverviewWithLock(tenantId, key);
  }
  private async getOverviewWithLock(
    tenantId: string,
    key: string,
  ): Promise<DashboardOverviewMetrics> {
    const lockKey = `lock:${key}`;
    const lockToken = randomUUID();
    const gotLock = await this.cache.setNX(
      lockKey,
      lockToken,
      LOCK_TTL_SECONDS,
    );

    if (gotLock) {
      try {
        const fresh = await this.inner.getOverview(tenantId);
        await this.cache.set(key, fresh, DASHBOARD_OVERVIEW_TTL_SECONDS);
        return fresh;
      } finally {
        await this.cache.delIfMatch(lockKey, lockToken);
      }
    }

    for (let attempt = 0; attempt < LOCK_POLL_MAX_ATTEMPTS; attempt++) {
      await this.sleep(LOCK_POLL_INTERVAL_MS);
      const cached = await this.cache.get<DashboardOverviewMetrics>(key);
      if (cached) return cached;
    }

    return this.inner.getOverview(tenantId);
  }
  sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
