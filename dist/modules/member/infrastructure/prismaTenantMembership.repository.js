import { db } from "../../../shared/kernel/prisma";
export class PrismaTenantMembershipRepository {
    async findAllByUser(userId) {
        const rows = await db().membership.findMany({
            where: {
                userId,
                deletedAt: null,
                status: { not: "SUSPENDED" },
                tenant: { deletedAt: null, status: "ACTIVE" },
            },
            include: {
                tenant: {
                    select: { id: true, name: true, slug: true },
                },
            },
            orderBy: { createdAt: "asc" },
        });
        return rows.map((row) => ({
            membershipId: row.id,
            tenantId: row.tenant.id,
            tenantName: row.tenant.name,
            tenantSlug: row.tenant.slug,
            role: row.role,
            status: row.status,
        }));
    }
}
//# sourceMappingURL=prismaTenantMembership.repository.js.map