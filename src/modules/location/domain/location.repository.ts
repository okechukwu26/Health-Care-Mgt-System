import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  locationEntity,
  LocationImageProps,
  LocationProps,
  LocationUpdateInput,
} from "./location.entity";
import { LocationType, LocationStatus } from "../../../generated/prisma/enums";

import { LocationGeographyInput } from "../infra/geography.resolver";

// Geography as names — resolved to IDs inside the repository's transaction.

// Everything the repository needs to create a location, minus the IDs
// it resolves itself.
export interface CreateLocationRepoInput extends LocationGeographyInput {
  tenantId: string;
  code: string;
  name: string;
  status: LocationStatus;
  locationType: LocationType;
  isOperational: boolean;
  memberCreatedById: string;
  parentLocationId?: string;
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  timezone?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  email?: string;
  locationImages?: LocationImageProps[];
}

export interface LocationRepository {
  getAllPaginatedLocationByTenantId(
    page: number,
    limit: number,
    where: Prisma.LocationWhereInput,
    select: Prisma.LocationSelect,
  ): Promise<PaginatedResult<locationEntity[] | []>>;
  findAllLocationByTenantId(
    where: Prisma.LocationWhereInput,
    select: Prisma.LocationSelect,
  ): Promise<LocationProps[] | []>;
  findLocationById(
    locationId: string,
    tenantId: string,
  ): Promise<LocationProps | null>;
  find(locationId: string, tenantId: string): Promise<locationEntity | null>;
  getLocationForUpdate(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null>;
  create(input: CreateLocationRepoInput): Promise<locationEntity>;
  update(
    id: string,
    data: LocationUpdateInput & Partial<LocationGeographyInput>,
    images?: LocationImageProps[] | [],
  ): Promise<void>;
  findByCode(code: string, tenantId: string): Promise<locationEntity | null>;
  getLocationStats(
    tenantId: string,
  ): Promise<{ active: number; inActive: number }>;
  deleteImage(
    locationId: string,
    imageId: string,
    tenantId: string,
    isPrimary: boolean,
  ): Promise<void>;
  getLocationImage(
    id: string,
    tenantId: string,
  ): Promise<LocationImageProps | null>;
  findLocations(tenantId: string): Promise<LocationProps[] | []>;
}
