import { Subscription } from './subscription.entity';
export interface SubscriptionRepository {
    findByTenantId(tenantId: string): Promise<Subscription | null>;
    save(subscription: Subscription): Promise<void>;
}
//# sourceMappingURL=subscription.repository.d.ts.map