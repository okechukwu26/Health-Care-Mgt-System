import { BadRequestError } from "../../../errors";
import { LocationRepository } from "../domain/location.repository";

export class GetAllLocationsUseCase {
  constructor(private locationRepo: LocationRepository) {}

  async execute(tenantId: string) {
    if (!tenantId) {
      throw new BadRequestError("Tenant ID is required");
    }

    return this.locationRepo.findAllLocationByTenantId(tenantId);
  }
}
