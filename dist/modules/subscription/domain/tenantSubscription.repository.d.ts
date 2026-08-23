import { TenantSubscription } from "./tenantSubscription.entity";
export interface TenantSubscriptionRepository {
    save(subscription: TenantSubscription): Promise<TenantSubscription>;
    findById(id: string, tenantId: string): Promise<TenantSubscription | null>;
    findByTenantId(tenantId: string): Promise<TenantSubscription | null>;
    findDueForRenewal(before: Date): Promise<TenantSubscription[]>;
}
//# sourceMappingURL=tenantSubscription.repository.d.ts.map