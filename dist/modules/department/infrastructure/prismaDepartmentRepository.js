import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { DepartmentEntity } from "../domain/department.entity";
export class PrismaDepartmentRepository {
    async save(payload) {
        await db().department.upsert({
            where: {
                id: payload.id,
            },
            create: {
                id: payload.id,
                code: payload.code,
                name: payload.name,
                description: payload.description ?? null,
                isActive: payload.isActive,
                tenantId: payload.tenantId,
                ...(payload.locationId && {
                    locationId: payload.locationId,
                }),
            },
            update: {
                code: payload.code,
                name: payload.code,
                description: payload.description ?? null,
                isActive: payload.isActive,
                ...(payload.locationId && {
                    locationId: payload.locationId,
                }),
            },
        });
    }
    async findById(id, tenantId) {
        const row = await db().department.findUnique({
            where: {
                id,
                tenantId,
            },
            include: {
                tenant: true,
                location: true,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByLocation(id, locationId, tenantId) {
        const row = await db().department.findUnique({
            where: {
                id,
                locationId,
                tenantId,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByName(name, locationId, tenantId) {
        const row = await db().department.findFirst({
            where: {
                name,
                locationId,
                tenantId,
            },
            include: {
                tenant: true,
                location: true,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findDepartments(where, select) {
        const data = await db().department.findMany({
            where,
            select,
            orderBy: {
                createdAt: "desc",
            },
        });
        return data.map((item) => this.toDomain(item).toProps());
    }
    async getPaginatedDepartments(page, limit, where, select) {
        return await paginate("department", {
            page,
            limit,
            where,
            select,
            orderBy: {
                createdAt: "desc",
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            location: row.location,
            tenant: row.tenant,
            isActive: row.isActive,
            locationId: row.locationId,
            code: row.code,
            name: row.name,
            description: row.description,
            deleteAt: row.deleteAt,
        };
        return DepartmentEntity.reconstitute(props);
    }
}
//# sourceMappingURL=prismaDepartmentRepository.js.map