import { BadRequestError } from "../../../errors";
import { LocationStatus } from "../../../generated/prisma/enums";

import { locationEntity } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";
interface UpdateLocation {
  addressLine1: string;
  addressLine2: string;
  city: string;
  code: string;
  latitude: number;
  longitude: number;
  postalCode: string;
  timeZone: string;
  stateProvince: string;
  country: string;

  name: string;
  phone: string;
}
interface UpdateLocationStatus {
  status: LocationStatus;
}

export class LocationUpdateUsecase {
  constructor(private locationRepo: LocationRepository) {}

  async updateLocation(id: string, tenantId: string, payload: UpdateLocation) {
    const location = await this.locationRepo.find(id, tenantId);
    if (!location) {
      throw new BadRequestError("location not found");
    }
    location.updateLocation(payload);
    await this.locationRepo.update(id, payload);
  }
  async updateLocationStatus(
    id: string,
    tenantId: string,
    payload: UpdateLocationStatus,
  ) {
    const location = await this.locationRepo.find(id, tenantId);
    if (!location) {
      throw new BadRequestError("location not found");
    }
    location.updateLocation(payload);
    await this.locationRepo.update(id, location.toProps());
  }
}
