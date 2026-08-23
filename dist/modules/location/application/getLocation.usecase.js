import { BadRequestError } from "../../../errors";
export class GetLocationUseCase {
    locationRepo;
    constructor(locationRepo) {
        this.locationRepo = locationRepo;
    }
    async execute(locationId, tenantId) {
        if (!locationId) {
            throw new BadRequestError("Location ID is required");
        }
        const location = await this.locationRepo.findLocationById(locationId, tenantId);
        if (!location) {
            throw new BadRequestError("Location not found");
        }
        return location;
    }
}
//# sourceMappingURL=getLocation.usecase.js.map