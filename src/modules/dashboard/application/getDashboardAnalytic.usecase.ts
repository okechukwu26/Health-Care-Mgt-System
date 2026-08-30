import {
  DashboardOverviewMetrics,
  IDashboardAnalyticsRepository,
} from "../domain/dashboard.repository";

export class GetDashboardOverviewUseCase {
  constructor(private readonly repository: IDashboardAnalyticsRepository) {}

  async execute(tenantId: string): Promise<DashboardOverviewMetrics> {
    if (!tenantId) {
      throw new Error("tenantId is required to load dashboard overview");
    }
    return this.repository.getOverview(tenantId);
  }
}
