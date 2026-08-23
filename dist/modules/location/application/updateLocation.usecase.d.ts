import { LocationStatus } from "../../../generated/prisma/enums";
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
export declare class LocationUpdateUsecase {
    private locationRepo;
    constructor(locationRepo: LocationRepository);
    updateLocation(id: string, tenantId: string, payload: UpdateLocation): Promise<void>;
    updateLocationStatus(id: string, tenantId: string, payload: UpdateLocationStatus): Promise<void>;
}
export {};
//# sourceMappingURL=updateLocation.usecase.d.ts.map