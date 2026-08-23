import { TenantSubscription } from "../../subscription/domain/tenantSubscription.entity";
import { TenantSubscriptionRepository } from "../../subscription/domain/tenantSubscription.repository";
export declare class PrismaTenantSubscriptionRepository implements TenantSubscriptionRepository {
    save(subscription: TenantSubscription): Promise<TenantSubscription>;
    findById(id: string, tenantId: string): Promise<TenantSubscription | null>;
    findByTenantId(tenantId: string): Promise<TenantSubscription | null>;
    findDueForRenewal(before: Date): Promise<TenantSubscription[]>;
    private toDomain;
}
//# sourceMappingURL=tenantSubscription.repository.prisma.d.ts.map