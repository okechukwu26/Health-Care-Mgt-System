import { Tenant, TenantUpdateInput } from "./tenant.entity";

// Tenant is the one aggregate that ISN'T itself tenant-scoped — it IS the
// tenant. These methods never call currentTenantId(); they run during
// signup/login flows, before any tenant context exists.
export interface TenantRepository {
  findById(id: string): Promise<Tenant | null>;
  findBySlug(slug: string): Promise<Tenant | null>;
  update(id: string, data: TenantUpdateInput): Promise<Tenant>;
  save(tenant: Tenant): Promise<void>;
}
