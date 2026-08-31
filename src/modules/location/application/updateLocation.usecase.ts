import { BadRequestError } from "../../../errors";
import { LocationStatus, LocationType } from "../../../generated/prisma/enums";

import { locationEntity } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";
import { LocationImageInput } from "./createLocation.usecase";
export interface UpdateLocation {
  name?: string;
  type?: LocationType;
  isOperational?: string;
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  phone?: string;
  email?: string;
  countryId?: string;
  stateId?: string;
  cityId?: string;
  cityName?: string;
  status?: LocationStatus;
  timezone?: string;
}

interface UpdateLocationStatus {
  status: LocationStatus;
}

export class LocationUpdateUsecase {
  constructor(private locationRepo: LocationRepository) {}

  async updateLocation(
    id: string,
    tenantId: string,
    payload: UpdateLocation,
    newImageFiles: LocationImageInput[],
  ) {
    const location = await this.locationRepo.find(id, tenantId);
    if (!location) {
      throw new BadRequestError("location not found");
    }

    await this.locationRepo.update(
      id,
      payload,

      newImageFiles,
    );
  }
  async updateLocationStatus(
    id: string,
    tenantId: string,
    payload: UpdateLocationStatus,
  ) {
    const location = await this.locationRepo.getLocationForUpdate(id, tenantId);
    if (!location) {
      throw new BadRequestError("location not found");
    }

    await this.locationRepo.update(id, payload);
  }
  async deleteLocationImage(
    locationId: string,
    imageId: string,
    tenantId: string,
  ) {
    const image = await this.locationRepo.getLocationImage(imageId, locationId);
    if (!image) {
      throw new BadRequestError("location image not found");
    }
    await this.locationRepo.deleteImage(
      locationId,
      imageId,
      tenantId,
      image.isPrimary!,
    );
  }
}
