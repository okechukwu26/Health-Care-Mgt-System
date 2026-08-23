import { LocationStatus } from "../../../generated/prisma/client";
export class GetAllLocationsUseCase {
    locationRepo;
    constructor(locationRepo) {
        this.locationRepo = locationRepo;
    }
    async execute(payload) {
        const { page, limit, search, tenantId, status } = payload;
        const where = {
            tenantId,
            status: LocationStatus.ACTIVE,
        };
        if (search) {
            where.OR = [
                {
                    name: {
                        contains: search,
                    },
                },
                {
                    code: {
                        contains: search,
                    },
                },
            ];
        }
        if (status) {
            where.status = status;
        }
        const select = {
            id: true,
            addressLine1: true,
            name: true,
            addressLine2: true,
            city: true,
            code: true,
            isOperational: true,
            stateProvince: true,
            tenant: {
                select: {
                    name: true,
                    id: true,
                },
            },
            status: true,
            country: true,
            postalCode: true,
            timezone: true,
            parentLocation: {
                select: {
                    id: true,
                    name: true,
                    code: true,
                    addressLine1: true,
                    addressLine2: true,
                },
            },
            latitude: true,
            longitude: true,
            memberCreatedBy: {
                select: {
                    user: {
                        select: {
                            firstName: true,
                            lastName: true,
                            email: true,
                            id: true,
                        },
                    },
                },
            },
        };
        if (!page || !limit) {
            return this.locationRepo.findAllLocationByTenantId(where, select);
        }
        return this.locationRepo.getAllPaginatedLocationByTenantId(Number(page), Number(limit), where, select);
    }
}
//# sourceMappingURL=getAllLocation.usecase.js.map