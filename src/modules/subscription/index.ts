// subscription/index.ts
import { eventBus } from "../../shared/kernel/eventBus";
import { subscriptionRepo, tenantSubEventRepo } from "../repo";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { createTrialSubscription } from "./application/createTrialSubscription.usecase";

const tenant = new PrismaTenantRepository();

export function registerSubscriptionEventHandlers(): void {
  eventBus.on("tenant.created", (payload) =>
    createTrialSubscription(
      payload,
      subscriptionRepo,
      tenant,
      tenantSubEventRepo,
    ),
  );
}
