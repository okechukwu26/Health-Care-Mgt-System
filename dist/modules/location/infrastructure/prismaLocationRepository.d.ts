import { LocationUpdateInput } from "./../../../generated/prisma/models/Location";
import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { locationEntity, LocationProps } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";
export declare class PrismaLocationRepository implements LocationRepository {
    findAllLocationByTenantId(where: Prisma.LocationWhereInput, select: Prisma.LocationSelect): Promise<LocationProps[] | []>;
    getAllPaginatedLocationByTenantId(page: number, limit: number, where: Prisma.LocationWhereInput, select: Prisma.LocationSelect): Promise<PaginatedResult<locationEntity[] | []>>;
    findLocationById(locationId: string, tenantId: string): Promise<LocationProps | null>;
    find(locationId: string, tenantId: string): Promise<locationEntity | null>;
    save(location: locationEntity): Promise<locationEntity>;
    update(id: string, payload: LocationUpdateInput): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaLocationRepository.d.ts.map