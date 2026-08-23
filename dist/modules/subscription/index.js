// subscription/index.ts
import { eventBus } from "../../shared/kernel/eventBus";
import { subscriptionRepo } from "../repo";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { createTrialSubscription } from "./application/createTrialSubscription.usecase";
const tenant = new PrismaTenantRepository();
export function registerSubscriptionEventHandlers() {
    eventBus.on("tenant.created", (payload) => createTrialSubscription(payload, subscriptionRepo, tenant));
}
//# sourceMappingURL=index.js.map