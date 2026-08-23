import { Tenant, TenantUpdateInput } from "../domain/tenant.entity";
import { TenantRepository } from "../domain/tenant.repository";
export declare class UpdateTenantProfileUseCase {
    private tenants;
    constructor(tenants: TenantRepository);
    execute(id: string, input: TenantUpdateInput): Promise<Tenant>;
}
//# sourceMappingURL=updatetenant.usecase.d.ts.map