import { db } from "../../../shared/kernel/prisma";
import { MembershipInviteRole, } from "../domain/membershipInviteRole.entity";
export class PrismaMembershipInviteRole {
    async save(input) {
        const row = await db().membershipInviteRole.upsert({
            where: {
                id: input.id,
            },
            create: {
                id: input.id,
                membershipInviteId: input.membershipInviteId,
                roleId: input.roleId,
                ...(input.locationId && {
                    locationId: input.locationId,
                }),
            },
            update: {
                ...(input.locationId && {
                    locationId: input.locationId,
                }),
                roleId: input.roleId,
            },
        });
        return this.toDomain(row);
    }
    async findByInviteId(id) {
        const row = await db().membershipInviteRole.findMany({
            where: {
                membershipInviteId: id,
            },
            include: {
                role: true,
            },
        });
        console.log(row);
        return row ? row.map((item) => this.toDomain(item).toProps()) : null;
    }
    toDomain(row) {
        const props = {
            id: row.id,
            membershipInviteId: row.membershipInviteId,
            roleId: row.roleId,
            locationId: row.locationId ?? undefined,
            role: row.role,
        };
        return MembershipInviteRole.reconstitute(props);
    }
}
//# sourceMappingURL=prismaInviteRole.repository.js.map