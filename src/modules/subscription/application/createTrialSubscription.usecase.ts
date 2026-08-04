import { prisma, runInTransaction } from "../../../shared/kernel/prisma";
import { Subscription } from "../domain/subscription.entity";
import { SubscriptionRepository } from "../domain/subscription.repository";
import { DomainEvents } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { TenantRepository } from "../../tenant/domain/tenant.repository";

const TRIAL_DAYS = 14;
const DEFAULT_PLAN_CODE = "BASIC";

export async function createTrialSubscription(
  payload: DomainEvents["tenant.created"],
  repo: SubscriptionRepository,
  tenant: TenantRepository,
): Promise<void> {
  await runWithTenantContext({ tenantId: payload.tenantId }, async () => {
    const plan = await prisma.subscriptionPlan.findUnique({
      where: { code: DEFAULT_PLAN_CODE },
    });
    if (!plan) {
      console.error(
        `[subscription] no "${DEFAULT_PLAN_CODE}" plan found — run prisma/seed.ts`,
      );
      return;
    }
 console.log("sub event")
    const subscription = Subscription.startTrial({
      tenantId: payload.tenantId,
      planId: plan.id,
      trialDays: TRIAL_DAYS,
    });

    await runInTransaction(async () => {
      await repo.save(subscription);
      await tenant.update(payload.tenantId, {
        currentSubscriptionId: subscription.id,
      } as any); // see note below on TenantUpdateInput
    });
  });
}
