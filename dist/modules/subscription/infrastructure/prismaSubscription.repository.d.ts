import { Subscription } from "../domain/subscription.entity";
import { SubscriptionRepository } from "../domain/subscription.repository";
export declare class PrismaSubscriptionRepository implements SubscriptionRepository {
    findByTenantId(tenantId: string): Promise<Subscription | null>;
    save(subscription: Subscription): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaSubscription.repository.d.ts.map