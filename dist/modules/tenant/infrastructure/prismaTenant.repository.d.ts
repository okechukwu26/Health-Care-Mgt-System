import { Tenant, TenantUpdateInput } from "../domain/tenant.entity";
import { TenantRepository } from "../domain/tenant.repository";
export declare class PrismaTenantRepository implements TenantRepository {
    findById(id: string): Promise<Tenant | null>;
    findBySlug(slug: string): Promise<Tenant | null>;
    save(tenant: Tenant): Promise<void>;
    private toDomain;
    private toSubscriptionSnapshot;
    update(id: string, data: TenantUpdateInput): Promise<Tenant>;
}
//# sourceMappingURL=prismaTenant.repository.d.ts.map