import { TenantNotFoundError } from "../domain/tenant.errors";
// application/updateTenantProfile.usecase.ts
export class UpdateTenantProfileUseCase {
    tenants;
    constructor(tenants) {
        this.tenants = tenants;
    }
    async execute(id, input) {
        const tenant = await this.tenants.findById(id);
        if (!tenant)
            throw new TenantNotFoundError(id);
        tenant.updateProfile(input); // validation happens here
        return this.tenants.update(id, input);
    }
}
//# sourceMappingURL=updatetenant.usecase.js.map