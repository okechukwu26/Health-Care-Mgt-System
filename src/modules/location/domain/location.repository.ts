import { locationEntity } from "./location.entity";

export interface LocationRepository {
  findAllLocationByTenantId(tenantId: string): Promise<locationEntity[] | []>;
  findLocationById(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null>;
  save(location: locationEntity): Promise<locationEntity>;
}
