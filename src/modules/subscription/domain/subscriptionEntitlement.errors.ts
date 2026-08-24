// domain/subscriptionEntitlement.errors.ts
import { DomainError } from "../../../shared/kernel/domainError";
import { FeatureKey, LimitKey } from "../../../generated/prisma/enums";

export class SubscriptionNotEntitledError extends DomainError {
  readonly statusCode = 403;
  readonly code = "SUBSCRIPTION_NOT_ENTITLED";
  constructor(reason: string) {
    super(reason);
  }
}

export class FeatureNotEnabledError extends DomainError {
  readonly statusCode = 403;
  readonly code = "FEATURE_NOT_ENABLED";
  constructor(feature: FeatureKey) {
    super(`Your plan does not include ${feature}`);
  }
}

export class LimitExceededError extends DomainError {
  readonly statusCode = 403;
  readonly code = "LIMIT_EXCEEDED";
  constructor(
    public readonly limitKey: LimitKey,
    public readonly limit: number,
    public readonly currentUsage: number,
  ) {
    super(
      `Limit reached for ${limitKey}: ${currentUsage}/${limit}. Upgrade your plan to continue.`,
    );
  }
}
