import { BillingInterval } from "../../../generated/prisma/enums";

const MS_PER_SECOND = 1000;

export interface CalculateRenewalInput {
  now?: Date;

  currentPlanPrice: number;
  currentPeriodStart: Date | null;
  currentPeriodEnd: Date | null;

  newPlanPrice: number;
  newInterval: BillingInterval;

  newPeriodSeconds: number;

  isCurrentlyEntitled: boolean;

  isDifferentSubscription: boolean;
}

export interface RenewalPeriodResult {
  periodStart: Date;
  periodEnd: Date;

  totalPeriodSeconds: number;

  remainingOldSeconds: number;
  oldPlanUnusedValue: number;
  creditSeconds: number;

  newPlanSeconds: number;

  isUpgrade: boolean;
}

export function calculateRenewalPeriodEnd(
  input: CalculateRenewalInput,
): RenewalPeriodResult {
  const now = input.now ?? new Date();

  /**
   * Safety fallback:
   *
   * Since this runs inside a webhook, never allow a bad
   * proration calculation to break payment processing.
   *
   * We give the customer the newly purchased period
   * without applying old-plan credit.
   */
  const fallback = (): RenewalPeriodResult => {
    const periodStart = new Date(now);

    const periodEnd = addBillingInterval(periodStart, input.newInterval);

    const totalPeriodSeconds = Math.floor(
      (periodEnd.getTime() - periodStart.getTime()) / MS_PER_SECOND,
    );

    return {
      periodStart,
      periodEnd,
      totalPeriodSeconds,

      remainingOldSeconds: 0,
      oldPlanUnusedValue: 0,
      creditSeconds: 0,

      newPlanSeconds: totalPeriodSeconds,

      isUpgrade: false,
    };
  };

  /**
   * New subscription or expired subscription.
   */
  if (
    !input.isCurrentlyEntitled ||
    !input.currentPeriodStart ||
    !input.currentPeriodEnd
  ) {
    return fallback();
  }

  /**
   * Same subscription renewal.
   *
   * Extend from the existing period end.
   */
  if (!input.isDifferentSubscription) {
    const periodStart = new Date(input.currentPeriodEnd);

    const periodEnd = addBillingInterval(periodStart, input.newInterval);

    const totalPeriodSeconds = Math.floor(
      (periodEnd.getTime() - periodStart.getTime()) / MS_PER_SECOND,
    );

    return {
      periodStart,
      periodEnd,
      totalPeriodSeconds,

      remainingOldSeconds: 0,
      oldPlanUnusedValue: 0,
      creditSeconds: 0,

      newPlanSeconds: totalPeriodSeconds,

      isUpgrade: false,
    };
  }

  /**
   * Different subscription.
   *
   * Customer paid the FULL new subscription price.
   *
   * Convert unused old subscription value into
   * additional seconds on the new subscription.
   */

  const oldPeriodSeconds = Math.floor(
    (input.currentPeriodEnd.getTime() - input.currentPeriodStart.getTime()) /
      MS_PER_SECOND,
  );

  /**
   * Invalid old period.
   *
   * Do not break the webhook.
   * Simply don't give old-plan credit.
   */
  if (oldPeriodSeconds <= 0) {
    return fallback();
  }

  /**
   * Invalid new period.
   *
   * Do not break the webhook.
   */
  if (input.newPeriodSeconds <= 0) {
    return fallback();
  }

  /**
   * Invalid new price.
   *
   * We cannot calculate credit safely.
   */
  if (input.newPlanPrice <= 0) {
    return fallback();
  }

  const remainingOldSeconds = Math.max(
    0,
    Math.floor(
      (input.currentPeriodEnd.getTime() - now.getTime()) / MS_PER_SECOND,
    ),
  );

  /**
   * Unused monetary value of the old subscription.
   */
  const oldPlanUnusedValue =
    (input.currentPlanPrice * remainingOldSeconds) / oldPeriodSeconds;

  /**
   * Convert old subscription value into
   * equivalent seconds on the new subscription.
   */
  const creditSeconds = Math.max(
    0,
    Math.floor(
      (oldPlanUnusedValue * input.newPeriodSeconds) / input.newPlanPrice,
    ),
  );

  const totalPeriodSeconds = input.newPeriodSeconds + creditSeconds;

  const periodStart = new Date(now);

  const periodEnd = new Date(
    periodStart.getTime() + totalPeriodSeconds * MS_PER_SECOND,
  );

  return {
    periodStart,
    periodEnd,

    totalPeriodSeconds,

    remainingOldSeconds,
    oldPlanUnusedValue,
    creditSeconds,

    newPlanSeconds: input.newPeriodSeconds,

    isUpgrade: true,
  };
}

function addBillingInterval(start: Date, interval: BillingInterval): Date {
  const result = new Date(start);

  if (interval === "MONTH") {
    result.setMonth(result.getMonth() + 1);
  } else {
    result.setFullYear(result.getFullYear() + 1);
  }

  return result;
}

export function calculatePeriodSeconds(
  start: Date,
  interval: BillingInterval,
): number {
  const end = new Date(start);

  if (interval === "MONTH") {
    end.setMonth(end.getMonth() + 1);
  } else {
    end.setFullYear(end.getFullYear() + 1);
  }

  return Math.floor((end.getTime() - start.getTime()) / MS_PER_SECOND);
}
