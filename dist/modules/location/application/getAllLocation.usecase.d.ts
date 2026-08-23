import { LocationStatus } from "../../../generated/prisma/client";
import { LocationRepository } from "../domain/location.repository";
export interface locationQuery {
    tenantId: string;
    page: number;
    limit: number;
    search: string;
    status: LocationStatus;
}
export declare class GetAllLocationsUseCase {
    private locationRepo;
    constructor(locationRepo: LocationRepository);
    execute(payload: locationQuery): Promise<import("../domain/location.entity").LocationProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/location.entity").locationEntity[] | []>>;
}
//# sourceMappingURL=getAllLocation.usecase.d.ts.map