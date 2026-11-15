// domain/subscriptionEntitlement.service.ts
import { db } from "../../../shared/kernel/prisma";
import { FeatureKey, LimitKey, PlanTier } from "../../../generated/prisma/enums";
import { limitUsageResolvers } from "../infrastructure/limitUsageResolvers";
import {
  SubscriptionNotEntitledError,
  FeatureNotEnabledError,
  LimitExceededError,
} from "./subscriptionEntitlement.errors";

export interface EntitlementCheckInput {
  tenantId: string;
  feature?: FeatureKey;
  limitKey?: LimitKey;
  /** How many units this operation would add — default 1. Use for bulk ops,
   *  e.g. inviting 5 staff at once against MAX_STAFF. */
  requestedIncrement?: number;
}

export interface EntitlementCheckResult {
  allowed: true;
  limit: number | null; // null = unlimited
  currentUsage: number | null;
}

export class SubscriptionEntitlementService {
  /**
   * Throws on the first failed check, returns a result object on success.
   * Checks entitlement status → feature → limit, in that order, since a
   * dead subscription or missing feature makes the limit check moot.
   */
  async check(input: EntitlementCheckInput): Promise<EntitlementCheckResult> {
    const subscription = await db().tenantSubscription.findFirst({
      where: { tenantId: input.tenantId },
      select: {
        status: true,
        trialEndsAt: true,
        gracePeriodEndsAt: true,
        currentPeriodEnd: true,
        plan: {
          select: {
            tier: true,
            features: { select: { key: true, enabled: true } },
            limits: { select: { key: true, value: true } },
          },
        },
      },
    });

    if (!subscription) {
      throw new SubscriptionNotEntitledError(
        "No subscription found for tenant",
      );
    }

    this.assertEntitled(subscription);

    // Enterprise tier has unlimited limits and all features unlocked
    if (subscription.plan?.tier === PlanTier.ENTERPRISE) {
      return { allowed: true, limit: null, currentUsage: null };
    }

    if (input.feature) {
      const feature = subscription.plan.features.find(
        (f) => f.key === input.feature,
      );
      if (!feature || !feature.enabled) {
        throw new FeatureNotEnabledError(input.feature);
      }
    }

    if (!input.limitKey) {
      return { allowed: true, limit: null, currentUsage: null };
    }

    const limit = subscription.plan.limits.find(
      (l) => l.key === input.limitKey,
    );
    const limitValue = limit?.value ?? null;

    if (limitValue === null) {
      // no PlanLimit row, or value explicitly null — both mean unlimited
      return { allowed: true, limit: null, currentUsage: null };
    }

    const resolver = limitUsageResolvers[input.limitKey];
    const currentUsage = await resolver(input.tenantId);
    const increment = input.requestedIncrement ?? 1;

    if (currentUsage + increment > limitValue) {
      throw new LimitExceededError(input.limitKey, limitValue, currentUsage);
    }

    return { allowed: true, limit: limitValue, currentUsage };
  }

  /**
   * Mirrors the access rules from the auth middleware — kept here rather
   * than imported from it, since this runs in usecases that don't always
   * go through that middleware (background jobs, admin actions).
   */
  private assertEntitled(subscription: {
    status: string;
    trialEndsAt: Date | null;
    gracePeriodEndsAt: Date | null;
  }): void {
    const now = new Date();

    if (
      subscription.status === "DEACTIVATED" ||
      subscription.status === "CANCELED"
    ) {
      throw new SubscriptionNotEntitledError(
        "Subscription is no longer active",
      );
    }

    if (
      subscription.status === "TRIALING" &&
      subscription.trialEndsAt &&
      subscription.trialEndsAt <= now
    ) {
      throw new SubscriptionNotEntitledError("Trial has expired");
    }

    if (
      subscription.status === "PAST_DUE" &&
      subscription.gracePeriodEndsAt &&
      subscription.gracePeriodEndsAt <= now
    ) {
      throw new SubscriptionNotEntitledError("Grace period has ended");
    }
  }
}
