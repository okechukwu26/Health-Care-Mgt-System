import { Tenant, TenantUpdateInput } from "./tenant.entity";
export interface TenantRepository {
    findById(id: string): Promise<Tenant | null>;
    findBySlug(slug: string): Promise<Tenant | null>;
    update(id: string, data: TenantUpdateInput): Promise<Tenant>;
    save(tenant: Tenant): Promise<void>;
}
//# sourceMappingURL=tenant.repository.d.ts.map