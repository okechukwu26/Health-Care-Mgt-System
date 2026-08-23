import { LocationRepository } from "../domain/location.repository";
export declare class GetLocationUseCase {
    private locationRepo;
    constructor(locationRepo: LocationRepository);
    execute(locationId: string, tenantId: string): Promise<import("../domain/location.entity").LocationProps>;
}
//# sourceMappingURL=getLocation.usecase.d.ts.map