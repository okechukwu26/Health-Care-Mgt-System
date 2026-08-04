import { TenantRepository } from "../domain/tenant.repository";
import { TenantNotFoundError } from "../domain/tenant.errors";

export class GetTenantUseCase {
  constructor(private tenant: TenantRepository) {}

  async execute(identifier: string) {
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
