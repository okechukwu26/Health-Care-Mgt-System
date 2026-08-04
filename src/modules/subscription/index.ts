// subscription/index.ts
import { eventBus } from "../../shared/kernel/eventBus";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { createTrialSubscription } from "./application/createTrialSubscription.usecase";
import { PrismaSubscriptionRepository } from "./infrastructure/prismaSubscription.repository";

export { subscriptionRoutes } from "./subscription.routes";

const repo = new PrismaSubscriptionRepository();
const tenant = new PrismaTenantRepository();

export function registerSubscriptionEventHandlers(): void {
  eventBus.on("tenant.created", (payload) =>
    createTrialSubscription(payload, repo, tenant),
  );
}
