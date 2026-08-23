import { TenantRepository } from "../domain/tenant.repository";
export declare class GetTenantUseCase {
    private tenant;
    constructor(tenant: TenantRepository);
    execute(identifier: string): Promise<import("..").Tenant>;
}
//# sourceMappingURL=getTenant.usecase.d.ts.map