import { TenantNotFoundError } from "../domain/tenant.errors";
export class GetAllTenantUseCase {
    tenant;
    constructor(tenant) {
        this.tenant = tenant;
    }
    async execute(identifier) {
        let tenant = await this.tenant.findById(identifier);
        if (!tenant) {
            tenant = await this.tenant.findBySlug(identifier);
        }
        if (!tenant) {
            throw new TenantNotFoundError(identifier);
        }
        return tenant;
    }
}
//# sourceMappingURL=getAllUsersTenant.js.map