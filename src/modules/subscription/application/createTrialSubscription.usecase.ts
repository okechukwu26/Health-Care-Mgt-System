import { db, runInTransaction } from "../../../shared/kernel/prisma";

import { DomainEvents } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import {
  PlanTier,
  PaymentProvider,
  BillingInterval,
} from "../../../generated/prisma/enums";
import { TenantSubscriptionRepository } from "../../payment/domain/tenantSubscription.repository";
import { TenantSubscription } from "../../payment/domain/tenantSubscription.entity";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { BadRequestError } from "../../../errors";

const TRIAL_DAYS = 14;
const DEFAULT_PLAN_TIER = PlanTier.BASIC;

export async function createTrialSubscription(
  payload: DomainEvents["tenant.created"],
  repo: TenantSubscriptionRepository,
  tenantRepo: TenantRepository,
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

    // Trial needs a concrete price selected up front (even though no
    // charge happens during the trial itself) since planPriceId is
    // required on TenantSubscription. Defaulting to the monthly price —
    // if the tenant later picks yearly, that's a plan-change flow, not
    // something to guess here.
    const defaultPrice = plan.prices.find(
      (p) => p.interval === BillingInterval.MONTH,
    );
    if (!defaultPrice) {
      console.error(
        `[subscription] "${DEFAULT_PLAN_TIER}" plan has no active MONTH price — cannot start trial`,
      );
      return;
    }

    const subscription = TenantSubscription.create({
      tenantId: payload.tenantId,
      planId: plan.id,
      planPriceId: defaultPrice.id,

      paymentProvider: PaymentProvider.PAYSTACK,
    });

    subscription.activateTrial(
      new Date(Date.now() + TRIAL_DAYS * 24 * 60 * 60 * 1000),
    );
    const tenant = await tenantRepo.findById(payload.tenantId);
    if (!tenant) {
      throw new BadRequestError("tenant not found");
    }

    tenant.updateSub(subscription.id);

    await runInTransaction(async () => {
      await repo.save(subscription);
      await tenantRepo.save(tenant);
    });
  });
}
