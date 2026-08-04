import { prisma } from "../../../shared/kernel/prisma";
import { Subscription, SubscriptionProps } from "../domain/subscription.entity";
import { SubscriptionRepository } from "../domain/subscription.repository";

export class PrismaSubscriptionRepository implements SubscriptionRepository {
  async findByTenantId(tenantId: string): Promise<Subscription | null> {
    const row = await prisma.subscription.findFirst({
      where: { tenantId, deletedAt: null },
      orderBy: { createdAt: "desc" },
    });
    return row ? this.toDomain(row) : null;
  }

  async save(subscription: Subscription): Promise<void> {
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

  private toDomain(row: any): Subscription {
    const props: SubscriptionProps = {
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
