import { db, runInTransaction } from "../../../shared/kernel/prisma";

import { DomainEvents } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import {
  PlanTier,
  PaymentProvider,
  BillingInterval,
  SubscriptionStatus,
  Currency,
} from "../../../generated/prisma/enums";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { TenantSubscription } from "../domain/tenantSubscription.entity";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { BadRequestError } from "../../../errors";
import { TenantSubscriptionEvent } from "../domain/tenantSubscriptionEvent.entity";
import { ITenantSubscriptionEventRepository } from "../domain/tenantSubscriptionEvent.repository";

const TRIAL_DAYS = 14;
const DEFAULT_PLAN_TIER = PlanTier.BASIC;

export async function createTrialSubscription(
  payload: DomainEvents["tenant.created"],
  repo: TenantSubscriptionRepository,
  tenantRepo: TenantRepository,
  subscriptionEventRepo: ITenantSubscriptionEventRepository,
): Promise<void> {
  await runWithTenantContext({ tenantId: payload.tenantId }, async () => {
    // Idempotency guard — tenant.created firing twice (redelivery, retry)
    // must not create two trial subscriptions for the same tenant.
    const existing = await repo.findByTenantId(payload.tenantId);
    if (existing) {
      console.warn(
        `[subscription] tenant ${payload.tenantId} already has a subscription — skipping trial creation`,
      );
      return;
    }

    const tenant = await tenantRepo.findById(payload.tenantId);
    if (!tenant) {
      throw new BadRequestError("tenant not found");
    }

    const targetCurrency = (tenant.toProps().defaultCurrency as Currency) || Currency.USD;

    const plan = await db().subscriptionPlan.findUnique({
      where: { tier: DEFAULT_PLAN_TIER },
      include: { prices: { where: { isActive: true } } },
    });

    if (!plan) {
      console.error(
        `[subscription] no "${DEFAULT_PLAN_TIER}" plan found — run the plan seeder`,
      );
      return;
    }

    // Match price for the tenant's currency, with fallback to any active monthly price
    const defaultPrice =
      plan.prices.find(
        (p) => p.interval === BillingInterval.MONTH && p.currency === targetCurrency,
      ) ||
      plan.prices.find((p) => p.interval === BillingInterval.MONTH) ||
      plan.prices[0];

    if (!defaultPrice) {
      console.error(
        `[subscription] "${DEFAULT_PLAN_TIER}" plan has no active price for ${targetCurrency} — cannot start trial`,
      );
      return;
    }

    const subscription = TenantSubscription.create({
      tenantId: payload.tenantId,
      planId: plan.id,
      planPriceId: defaultPrice.id,
      paymentProvider:
        targetCurrency === Currency.NGN || targetCurrency === Currency.GHS || targetCurrency === Currency.KES
          ? PaymentProvider.PAYSTACK
          : PaymentProvider.STRIPE,
    });

    subscription.activateTrial(
      new Date(Date.now() + TRIAL_DAYS * 24 * 60 * 60 * 1000),
    );

    tenant.updateSub(subscription.id);
    const subRecord = TenantSubscriptionEvent.create({
      subscriptionId: subscription.toProps().id,
      tenantId: payload.tenantId,
      eventType: "CREATED",
      fromPlanId: null,
      toPlanId: plan.id,
      fromPlanPriceId: null,
      toPlanPriceId: defaultPrice.id,
      fromStatus: null,
      toStatus: SubscriptionStatus.TRIALING,
      triggeredBy: "tenant",
      reason: null,
      metadata: {
        currency: targetCurrency,
        priceId: defaultPrice.id,
        amount: defaultPrice.amount,
      } as any,
    });

    await runInTransaction(async () => {
      await repo.save(subscription);
      await tenantRepo.save(tenant);
      await subscriptionEventRepo.record(subRecord);
    });
  });
}
