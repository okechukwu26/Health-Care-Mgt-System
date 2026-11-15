import { Request, Response, NextFunction } from "express";
import { FeatureKey, LimitKey } from "../../generated/prisma/enums";
import { AuthContext } from "../../types/express";
import { subscriptionEntitlementServiceRepo } from "../../modules/repo";

/**
 * Middleware that guards routes requiring a specific Subscription Feature.
 * Enterprise plans bypass all restrictions.
 */
export function validateSubscriptionFeature(feature: FeatureKey) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { tenantId } = req.auth as AuthContext;
      if (!tenantId) {
        next();
        return;
      }

      await subscriptionEntitlementServiceRepo.check({
        tenantId,
        feature,
      });

      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Middleware that guards creation routes subject to a plan limit.
 * Enterprise plans bypass all restrictions.
 */
export function validateSubscriptionLimit(limitKey: LimitKey, increment = 1) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { tenantId } = req.auth as AuthContext;
      if (!tenantId) {
        next();
        return;
      }

      await subscriptionEntitlementServiceRepo.check({
        tenantId,
        limitKey,
        requestedIncrement: increment,
      });

      next();
    } catch (error) {
      next(error);
    }
  };
}

