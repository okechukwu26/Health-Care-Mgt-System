import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import {
  MembershipWithTenant,
  TenantMemberShipRepository,
} from "../domain/tenantMembership.repository";

export class PrismaTenantMembershipRepository implements TenantMemberShipRepository {
  async findAllByUser(userId: string): Promise<MembershipWithTenant[]> {
    const rows = await db().membership.findMany({
      where: {
        userId,
        deletedAt: null,
        status: { not: "SUSPENDED" },
        tenant: { deletedAt: null, status: "ACTIVE" },
      },
      distinct: ["tenantId"],
      include: {
        roles: {
          select: {
            role: {
              select: {
                name: true,
              },
            },
          },
        },
        tenant: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return rows.map((row: any) => ({
      membershipId: row.id,
      tenantId: row.tenant.id,
      tenantName: row.tenant.name,
      tenantSlug: row.tenant.slug,
      role: row.roles,
      status: row.status,
    }));
  }
}
