import { prisma } from "../../../shared/kernel/prisma";
import { Subscription } from "../domain/subscription.entity";
export class PrismaSubscriptionRepository {
    async findByTenantId(tenantId) {
        const row = await prisma.subscription.findFirst({
            where: { tenantId, deletedAt: null },
            orderBy: { createdAt: "desc" },
        });
        return row ? this.toDomain(row) : null;
    }
    async save(subscription) {
        const props = subscription.toProps();
        await prisma.subscription.upsert({
            where: { id: props.id },
            create: {
                id: props.id,
                tenantId: props.tenantId,
                planId: props.planId,
                status: props.status,
                startsAt: props.startsAt,
                endsAt: props.endsAt ?? null,
                trialEndsAt: props.trialEndsAt ?? null,
                seatsUsed: props.seatsUsed,
                seatsLimit: props.seatsLimit ?? null,
            },
            update: {
                status: props.status,
                endsAt: props.endsAt ?? null,
                seatsUsed: props.seatsUsed,
                seatsLimit: props.seatsLimit ?? null,
                updatedAt: props.updatedAt,
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            planId: row.planId,
            status: row.status,
            startsAt: row.startsAt,
            endsAt: row.endsAt,
            trialEndsAt: row.trialEndsAt,
            seatsUsed: row.seatsUsed,
            seatsLimit: row.seatsLimit,
            updatedAt: row.updatedAt,
        };
        return Subscription.reconstitute(props);
    }
}
//# sourceMappingURL=prismaSubscription.repository.js.map