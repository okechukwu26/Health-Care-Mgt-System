import { BadRequestError } from "../../../errors";
export class LocationUpdateUsecase {
    locationRepo;
    constructor(locationRepo) {
        this.locationRepo = locationRepo;
    }
    async updateLocation(id, tenantId, payload) {
        const location = await this.locationRepo.find(id, tenantId);
        if (!location) {
            throw new BadRequestError("location not found");
        }
        location.updateLocation(payload);
        await this.locationRepo.update(id, payload);
    }
    async updateLocationStatus(id, tenantId, payload) {
        const location = await this.locationRepo.find(id, tenantId);
        if (!location) {
            throw new BadRequestError("location not found");
        }
        location.updateLocation(payload);
        await this.locationRepo.update(id, location.toProps());
    }
}
//# sourceMappingURL=updateLocation.usecase.js.map