import { DomainEvents } from "../../../shared/kernel/eventBus";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
export declare function createTrialSubscription(payload: DomainEvents["tenant.created"], repo: TenantSubscriptionRepository, tenantRepo: TenantRepository): Promise<void>;
//# sourceMappingURL=createTrialSubscription.usecase.d.ts.map