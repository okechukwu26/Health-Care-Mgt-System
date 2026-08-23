import { TenantRepository } from "../domain/tenant.repository";
export declare class GetAllTenantUseCase {
    private tenant;
    constructor(tenant: TenantRepository);
    execute(identifier: string): Promise<import("..").Tenant>;
}
//# sourceMappingURL=getAllUsersTenant.d.ts.map