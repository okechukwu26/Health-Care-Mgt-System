import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  TenantSubscriptionEvent,
  TenantSubscriptionEventProps,
} from "../domain/tenantSubscriptionEvent.entity";
import {
  ITenantSubscriptionEventRepository,
  ListTenantSubscriptionEventsOptions,
} from "../domain/tenantSubscriptionEvent.repository";

export class PrismaTenantSubscriptionEventRepository implements ITenantSubscriptionEventRepository {
  async record(
    event: TenantSubscriptionEvent,
  ): Promise<TenantSubscriptionEvent> {
    const props = event.toPersistence();

    const row = await db().tenantSubscriptionEvent.create({
      data: {
        id: props.id,
        subscriptionId: props.subscriptionId,
        tenantId: props.tenantId,
        eventType: props.eventType,
        fromPlanId: props.fromPlanId,
        toPlanId: props.toPlanId,
        fromPlanPriceId: props.fromPlanPriceId,
        toPlanPriceId: props.toPlanPriceId,
        fromStatus: props.fromStatus,
        toStatus: props.toStatus,
        effectiveAt: props.effectiveAt,
        triggeredBy: props.triggeredBy,
        reason: props.reason,
        metadata:
          props.metadata === null
            ? Prisma.JsonNull
            : (props.metadata as Prisma.InputJsonValue),
      },
    });

    return this.toDomain(row);
  }

  async findById(id: string): Promise<TenantSubscriptionEvent | null> {
    const row = await db().tenantSubscriptionEvent.findFirst({
      where: { tenantId: id },
    });
    return row ? this.toDomain(row) : null;
  }

  async listByTenant(
    tenantId: string,
    options?: ListTenantSubscriptionEventsOptions,
  ): Promise<TenantSubscriptionEvent[]> {
    const rows = await db().tenantSubscriptionEvent.findMany({
      where: { tenantId },
      orderBy: { effectiveAt: "desc" },
      take: options?.limit ?? 50,
      ...(options?.cursor ? { cursor: { id: options.cursor }, skip: 1 } : {}),
    });
    return rows.map((row) => this.toDomain(row));
  }

  async listBySubscription(
    subscriptionId: string,
    options?: ListTenantSubscriptionEventsOptions,
  ): Promise<TenantSubscriptionEvent[]> {
    const rows = await db().tenantSubscriptionEvent.findMany({
      where: { subscriptionId },
      orderBy: { effectiveAt: "desc" },
      take: options?.limit ?? 50,
      ...(options?.cursor ? { cursor: { id: options.cursor }, skip: 1 } : {}),
    });
    return rows.map((row) => this.toDomain(row));
  }

  async getTenantSubEvent(
    where: Prisma.TenantSubscriptionEventWhereInput,
    include: Prisma.TenantSubscriptionEventInclude,
  ) {
    const rows = await db().tenantSubscriptionEvent.findMany({
      where,
      include,
      orderBy: { createdAt: "desc" },
    });
    return rows.length ? rows.map((item) => this.toDomain(item)) : [];
  }

  getPaginatedTenantSubEvent(
    page: number,
    limit: number,
    where: Prisma.TenantSubscriptionEventWhereInput,
    include: Prisma.TenantSubscriptionEventInclude,
  ): Promise<PaginatedResult<TenantSubscriptionEvent[] | []>> {
    return paginate("tenantSubscriptionEvent", {
      page,
      limit,
      where,
      include,
      orderBy: { createdAt: "desc" },
    });
  }

  private toDomain(row: any): TenantSubscriptionEvent {
    const props: TenantSubscriptionEventProps = {
      id: row.id,
      subscriptionId: row.subscriptionId,
      tenantId: row.tenantId,
      eventType: row.eventType,
      fromPlanId: row.fromPlanId,
      toPlanId: row.toPlanId,
      fromPlanPriceId: row.fromPlanPriceId,
      toPlanPriceId: row.toPlanPriceId,
      fromStatus: row.fromStatus,
      toStatus: row.toStatus,
      effectiveAt: row.effectiveAt,
      triggeredBy: row.triggeredBy,
      reason: row.reason,
      metadata: (row.metadata as Record<string, unknown> | null) ?? null,
      createdAt: row.createdAt,
    };
    return TenantSubscriptionEvent.fromPersistence(props);
  }
}
