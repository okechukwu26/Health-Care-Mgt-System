// subscription/index.ts
import { eventBus } from "../../shared/kernel/eventBus";
import { subscriptionRepo } from "../repo";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { createTrialSubscription } from "./application/createTrialSubscription.usecase";
import { PrismaSubscriptionRepository } from "./infrastructure/prismaSubscription.repository";

export { subscriptionRoutes } from "./subscription.routes";

const tenant = new PrismaTenantRepository();

export function registerSubscriptionEventHandlers(): void {
  eventBus.on("tenant.created", (payload) =>
    createTrialSubscription(payload, subscriptionRepo, tenant),
  );
}
