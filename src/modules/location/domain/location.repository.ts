import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  locationEntity,
  LocationProps,
  LocationUpdateInput,
} from "./location.entity";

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
  save(location: locationEntity): Promise<locationEntity>;
  update(id: string, data: LocationUpdateInput): Promise<void>;
  findByCode(code: string, tenantId: string): Promise<locationEntity | null>;
}
