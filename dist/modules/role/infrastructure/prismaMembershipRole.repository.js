// infrastructure/prismaMembershipRole.repository.ts
import { Prisma } from "@prisma/client";
import { v7 as uuidv7 } from "uuid";
import { db } from "../../../shared/kernel/prisma";
import { MembershipRole, } from "../domain/membershipRole.entity";
import { BadRequestError } from "../../../errors";
export class PrismaMembershipRoleRepository {
    async assign(input) {
        try {
            console.log({ input });
            await db().membershipRole.create({
                data: {
                    id: uuidv7(),
                    membershipId: input.membershipId,
                    roleId: input.roleId,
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
    async findRoleById(id) {
        const role = await db().role.findUnique({
            where: { id },
            include: {
                rolePermissions: { include: { permission: true } },
            },
        });
        if (!role) {
            throw new BadRequestError("role not found");
        }
        return {
            id: role.id,
            code: role.code,
            name: role.name,
            description: role.description,
            isSystem: role.isSystem,
            permissions: role.rolePermissions.map((rp) => ({
                id: rp.permission.id,
                code: rp.permission.code,
                name: rp.permission.name,
                module: rp.permission.module,
                resource: rp.permission.resource,
                action: rp.permission.action,
                group: rp.permission.group,
            })),
        };
    }
    async findRoleIdsByMembership(membershipId) {
        const rows = await db().membershipRole.findMany({
            where: { membershipId },
            select: { roleId: true },
        });
        return rows.map((r) => r.roleId);
    }
    async unassign(membershipId, roleId) {
        await db().membershipRole.deleteMany({ where: { membershipId, roleId } });
    }
    async findByMembershipWithAccess(membershipId) {
        const rows = await db().membershipRole.findMany({
            where: { membershipId },
            include: {
                role: {
                    include: {
                        rolePermissions: { include: { permission: true } },
                    },
                },
            },
        });
        return rows.map((mr) => MembershipRole.reconstitute({
            id: mr.id,
            membershipId: mr.membershipId,
            roleId: mr.roleId,
            createdAt: mr.createdAt,
            role: {
                id: mr.role.id,
                code: mr.role.code,
                name: mr.role.name,
                description: mr.role.description,
                isSystem: mr.role.isSystem,
            },
            permissions: mr.role.rolePermissions.map((rp) => ({
                id: rp.permission.id,
                code: rp.permission.code,
                name: rp.permission.name,
                module: rp.permission.module,
                resource: rp.permission.resource,
                action: rp.permission.action,
                group: rp.permission.group,
            })),
        }));
    }
}
//# sourceMappingURL=prismaMembershipRole.repository.js.map