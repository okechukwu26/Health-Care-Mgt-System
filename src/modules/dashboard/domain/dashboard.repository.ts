import {
  BillingInterval,
  FeatureKey,
  LimitKey,
  PlanTier,
  SubscriptionStatus,
} from "../../../generated/prisma/enums";

export interface DashboardOverviewMetrics {
  revenue: {
    currentMonthTotal: number;
    previousMonthTotal: number;
    percentChange: number;
    currency: string;
    dailyTrend: {
      date: string;
      total: number;
    }[];
  };

  patients: {
    totalRegistered: number;
    newThisWeek: number;
    newThisMonth: number;
    growthTrend: {
      date: string;
      count: number;
    }[];
  };

  staff: {
    activeCount: number;
    planLimit: number | null;
    utilizationPercent: number | null;
    byRole: {
      role: string;
      count: number;
    }[];
  };

  totals: {
    locations: number;
    departments: number;
  };

  currentSubscription: {
    id: string;
    status: SubscriptionStatus;

    trialEndsAt: Date | null;
    currentPeriodEnd: Date | null;
    gracePeriodEndsAt: Date | null;
    planPrice: {
      id: string;
      currency: string;
      interval: BillingInterval;
      amount: number;
    };

    plan: {
      tier: PlanTier;

      limits: {
        key: LimitKey;
        value: number | null;
      }[];

      features: {
        key: FeatureKey;
        enabled: boolean;
      }[];
    };
  } | null;

  beds: {
    total: number;
    occupied: number;
    occupancyPercent: number;

    byWard: {
      ward: string;
      occupied: number;
      total: number;
    }[];
  };

  appointments: {
    todayTotal: number;
    todayCompleted: number;
    todayPending: number;
    upcoming7Days: number;
  };

  departments: {
    name: string;
    activePatients: number;
    staffCount: number;
    status: "ACTIVE" | "INACTIVE";
  }[];

  planQuota: {
    key: string;
    current: number | null;
    max: number | null;
    percent: number | null;
  }[];

  recentAuditLogs: {
    id: string;
    action: string;
    actorName: string;
    target: string;
    module: string;
    occurredAt: string;
  }[];

  generatedAt: string;
}

/**
 * Port (Hexagonal Architecture / DDD)
 *
 * The application layer depends only on this contract.
 * Infrastructure provides the implementation.
 */
export interface IDashboardAnalyticsRepository {
  getOverview(tenantId: string): Promise<DashboardOverviewMetrics>;
}
