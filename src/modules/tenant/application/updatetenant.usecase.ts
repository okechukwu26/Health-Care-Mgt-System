import { Tenant, TenantUpdateInput } from "../domain/tenant.entity";
import { TenantNotFoundError } from "../domain/tenant.errors";
import { TenantRepository } from "../domain/tenant.repository";

// application/updateTenantProfile.usecase.ts
export class UpdateTenantProfileUseCase {
  constructor(private tenants: TenantRepository) {}

  async execute(id: string, input: TenantUpdateInput): Promise<Tenant> {
    const tenant = await this.tenants.findById(id);
    if (!tenant) throw new TenantNotFoundError(id);

    tenant.updateProfile(input); // validation happens here
    return this.tenants.update(id, input);
  }
}
