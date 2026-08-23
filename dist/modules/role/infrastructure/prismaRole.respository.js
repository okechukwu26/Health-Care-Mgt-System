import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { Role } from "../domain/role.entity";
export class PrismaRoleRepository {
    async save(input) {
        try {
            await db().role.upsert({
                where: {
                    id: input.id,
                },
                create: {
                    id: input.id,
                    name: input.name,
                    code: input.code,
                    description: input.description,
                    tenantId: input.tenantId,
                    isSystem: input.isSystem,
                    isEditable: input.isEditable,
                },
                update: {
                    name: input.name,
                    description: input.description,
                },
            });
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                return;
            }
            throw err;
        }
    }
    async getTenantRoles(where, select) {
        const rows = await db().role.findMany({
            where,
            select,
        });
        return rows.length ? rows.map((row) => this.toDomain(row)) : [];
    }
    async getPaginatedTenantRoles(page, limit, where, select) {
        return paginate("role", {
            page,
            limit,
            where,
            select,
            orderBy: {
                createdAt: "desc",
            },
        });
    }
    async getTenantRole(id, tenantId) {
        const row = await db().role.findUnique({
            where: {
                id,
                tenantId,
            },
            include: {
                rolePermissions: {
                    include: {
                        permission: true,
                    },
                },
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByCode(code, tenantId) {
        const row = await db().role.findFirst({
            where: {
                code,
                tenantId,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async update(id, role) {
        await db().role.update({
            where: { id },
            data: {
                name: role.name,
                description: role.description,
            },
        });
    }
    async assignPermissions(roleId, permissionIds) {
        if (!permissionIds.length)
            return;
        await db().rolePermission.createMany({
            data: permissionIds.map((permissionId) => ({
                roleId,
                permissionId,
            })),
            skipDuplicates: true,
        });
    }
    async removePermissions(roleId, permissionIds) {
        if (!permissionIds.length)
            return;
        await db().rolePermission.deleteMany({
            where: {
                roleId,
                permissionId: { in: permissionIds },
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            code: row.code,
            tenantId: row.tenantId,
            name: row.name,
            isSystem: row.isSystem,
            isEditable: row.isEditable,
            description: row.description,
            rolePermission: row.rolePermissions?.length
                ? row.rolePermissions.map((rp) => ({
                    roleId: rp.roleId,
                    permissionId: rp.permissionId,
                    permission: rp.permission ? [rp.permission] : [],
                }))
                : null,
        };
        return Role.reconstitute(props);
    }
}
//# sourceMappingURL=prismaRole.respository.js.map