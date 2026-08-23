import { LocationStatus } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { locationEntity } from "../domain/location.entity";
export class PrismaLocationRepository {
    async findAllLocationByTenantId(where, select) {
        const data = await db().location.findMany({
            where,
            select,
            orderBy: {
                createdAt: "desc",
            },
        });
        return data.map((item) => this.toDomain(item).toProps());
    }
    async getAllPaginatedLocationByTenantId(page, limit, where, select) {
        const data = await paginate("location", {
            page,
            limit,
            where,
            select,
            orderBy: {
                createdAt: "desc",
            },
        });
        return data;
    }
    async findLocationById(locationId, tenantId) {
        const row = await db().location.findUnique({
            where: {
                id: locationId,
                tenantId,
                status: LocationStatus.ACTIVE,
            },
            select: {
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
                tenantId: true,
                timezone: true,
                parentLocationId: true,
                memberCreatedById: true,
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
            },
        });
        if (!row) {
            return null;
        }
        return this.toDomain(row).toProps();
    }
    async find(locationId, tenantId) {
        const row = await db().location.findUnique({
            where: {
                id: locationId,
                tenantId,
                status: LocationStatus.ACTIVE,
            },
            select: {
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
                tenantId: true,
                timezone: true,
                parentLocationId: true,
                memberCreatedById: true,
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
            },
        });
        if (!row) {
            return null;
        }
        return this.toDomain(row);
    }
    async save(location) {
        const row = await db().location.upsert({
            where: {
                id: location.id,
            },
            create: {
                id: location.id,
                tenantId: location.tenantId,
                code: location.code,
                name: location.name,
                type: location.type,
                memberCreatedById: location.membershipId,
                isOperational: location.isOperational,
                country: location.country,
                ...(location.parentLocationId && {
                    parentLocationId: location.parentLocationId,
                }),
                ...(location.stateProvince !== undefined && {
                    stateProvince: location.stateProvince,
                }),
                ...(location.city !== undefined && {
                    city: location.city,
                }),
                ...(location.addressLine1 !== undefined && {
                    addressLine1: location.addressLine1,
                }),
                ...(location.addressLine2 !== undefined && {
                    addressLine2: location.addressLine2,
                }),
                ...(location.postalCode !== undefined && {
                    postalCode: location.postalCode,
                }),
                ...(location.timezone !== undefined && {
                    timezone: location.timezone,
                }),
                ...(location.phone !== undefined && {
                    phone: location.phone,
                }),
                ...(location.latitude !== undefined && {
                    latitude: location.latitude,
                }),
                ...(location.longitude !== undefined && {
                    longitude: location.longitude,
                }),
                ...(location.email !== undefined && {
                    email: location.email,
                }),
            },
            update: {
                tenantId: location.tenantId,
                code: location.code,
                name: location.name,
                type: location.type,
                isOperational: location.isOperational,
                country: location.country,
                ...(location.stateProvince !== undefined && {
                    stateProvince: location.stateProvince,
                }),
                ...(location.city !== undefined && {
                    city: location.city,
                }),
                ...(location.addressLine1 !== undefined && {
                    addressLine1: location.addressLine1,
                }),
                ...(location.addressLine2 !== undefined && {
                    addressLine2: location.addressLine2,
                }),
                ...(location.postalCode !== undefined && {
                    postalCode: location.postalCode,
                }),
                ...(location.timezone !== undefined && {
                    timezone: location.timezone,
                }),
                ...(location.phone !== undefined && {
                    phone: location.phone,
                }),
                ...(location.latitude !== undefined && {
                    latitude: location.latitude,
                }),
                ...(location.longitude !== undefined && {
                    longitude: location.longitude,
                }),
                ...(location.email !== undefined && {
                    email: location.email,
                }),
            },
        });
        return this.toDomain(row);
    }
    async update(id, payload) {
        await db().location.update({
            where: {
                id,
            },
            data: {
                ...payload,
                ...(payload.status &&
                    payload.status === LocationStatus.ACTIVE && {
                    deletedAt: null,
                }),
                ...(payload.status &&
                    payload.status === LocationStatus.ARCHIVED && {
                    deletedAt: new Date(),
                }),
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            code: row.code,
            name: row.name,
            type: row.type,
            isOperational: row.isOperational,
            country: row.country,
            stateProvince: row.stateProvince ?? undefined,
            city: row.city ?? undefined,
            status: row.status,
            addressLine1: row.addressLine1 ?? undefined,
            addressLine2: row.addressLine2 ?? undefined,
            postalCode: row.postalCode ?? undefined,
            timezone: row.timezone ?? undefined,
            phone: row.phone ?? undefined,
            latitude: row.latitude ?? undefined,
            longitude: row.longitude ?? undefined,
            email: row.email ?? undefined,
            parentLocationId: row.parentLocationId,
            memberCreatedById: row.memberCreatedById,
            memberCreatedBy: row.memberCreatedBy,
            parentLocation: row.parentLocation,
        };
        return locationEntity.reconstitute(props);
    }
}
//# sourceMappingURL=prismaLocationRepository.js.map