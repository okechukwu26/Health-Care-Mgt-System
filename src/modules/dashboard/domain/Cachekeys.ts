export const DASHBOARD_OVERVIEW_TTL_SECONDS = 60;

export const dashboardOverviewCacheKey = (tenantId: string) =>
  `dashboard:overview:tenant:${tenantId}`;

// Used for wildcard invalidation if you later split the overview into
// several cached slices (e.g. dashboard:revenue:tenant:X, dashboard:beds:tenant:X)
export const dashboardCachePrefix = (tenantId: string) =>
  `dashboard:*:tenant:${tenantId}*`;
