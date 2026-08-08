import { extractTimestampFromUUIDv7 } from "../../../util/validate";
import { TenantNotFoundError } from "../domain/tenant.errors";
import { TenantRepository } from "../domain/tenant.repository";

export class GetAllTenantUseCase {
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
