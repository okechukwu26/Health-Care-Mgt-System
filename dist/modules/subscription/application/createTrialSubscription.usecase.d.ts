import { DomainEvents } from "../../../shared/kernel/eventBus";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { ITenantSubscriptionEventRepository } from "../domain/tenantSubscriptionEvent.repository";
export declare function createTrialSubscription(payload: DomainEvents["tenant.created"], repo: TenantSubscriptionRepository, tenantRepo: TenantRepository, subscriptionEventRepo: ITenantSubscriptionEventRepository): Promise<void>;
//# sourceMappingURL=createTrialSubscription.usecase.d.ts.map