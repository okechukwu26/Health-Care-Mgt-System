import { BadRequestError } from "../../../errors";
import { LocationRepository } from "../domain/location.repository";

export class GetLocationUseCase {
  constructor(private locationRepo: LocationRepository) {}

  async execute(locationId: string, tenantId: string) {
    if (!locationId) {
      throw new BadRequestError("Location ID is required");
    }

    const location = await this.locationRepo.findLocationById(
      locationId,
      tenantId,
    );

    if (!location) {
      throw new BadRequestError("Location not found");
    }

    return location;
  }
}
