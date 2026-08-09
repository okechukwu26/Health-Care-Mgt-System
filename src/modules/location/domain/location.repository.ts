import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { locationEntity } from "./location.entity";

export interface LocationRepository {
  findAllLocationByTenantId(
    page: number,
    limit: number,
    where: Prisma.LocationWhereInput,
    select: Prisma.LocationSelect,
  ): Promise<PaginatedResult<locationEntity[] | []>>;
  findLocationById(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null>;
  save(location: locationEntity): Promise<locationEntity>;
}
