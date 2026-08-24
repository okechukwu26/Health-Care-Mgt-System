import { BadRequestError } from "../../../errors";
import { FeatureKey, LimitKey, } from "../../../generated/prisma/enums";
import { locationEntity } from "../domain/location.entity";
export class CreateLocationUseCase {
    tenantRepo;
    locationRepo;
    subscriptionEntitlementServiceRepo;
    constructor(tenantRepo, locationRepo, subscriptionEntitlementServiceRepo) {
        this.tenantRepo = tenantRepo;
        this.locationRepo = locationRepo;
        this.subscriptionEntitlementServiceRepo = subscriptionEntitlementServiceRepo;
    }
    async execute(input) {
        await this.subscriptionEntitlementServiceRepo.check({
            tenantId: input.tenantId,
            feature: FeatureKey.MULTI_LOCATION,
            limitKey: LimitKey.MAX_LOCATIONS,
        });
        const tenant = await this.tenantRepo.findById(input.tenantId);
        if (!tenant) {
            throw new BadRequestError("Tenant not found");
        }
        if (input.parentLocationId) {
            const location = await this.locationRepo.findLocationById(input.parentLocationId, input.tenantId);
            if (!location) {
                throw new BadRequestError("parent location not found");
            }
        }
        const location = locationEntity.create({
            tenantId: input.tenantId,
            memberCreatedById: input.membershipId,
            code: input.code,
            status: input.status,
            name: input.name,
            locationType: input.type,
            isOperational: input.isOperational,
            country: input.country,
            ...(input.parentLocationId && {
                parentLocationId: input.parentLocationId,
            }),
            ...(input.stateProvince !== undefined && {
                stateProvince: input.stateProvince,
            }),
            ...(input.city !== undefined && {
                city: input.city,
            }),
            ...(input.addressLine1 !== undefined && {
                addressLine1: input.addressLine1,
            }),
            ...(input.addressLine2 !== undefined && {
                addressLine2: input.addressLine2,
            }),
            ...(input.postalCode !== undefined && {
                postalCode: input.postalCode,
            }),
            ...(input.timezone !== undefined && {
                timezone: input.timezone,
            }),
            ...(input.phone !== undefined && {
                phone: input.phone,
            }),
            ...(input.latitude !== undefined && {
                latitude: input.latitude,
            }),
            ...(input.longitude !== undefined && {
                longitude: input.longitude,
            }),
            ...(input.email !== undefined && {
                email: input.email,
            }),
        });
        await this.locationRepo.save(location);
    }
}
//# sourceMappingURL=createLocation.usecase.js.map