import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  TenantSubscriptionEvent,
  TenantSubscriptionEventProps,
} from "./tenantSubscriptionEvent.entity";

export interface ListTenantSubscriptionEventsOptions {
  limit?: number;
  cursor?: string; // event id to page after, ordered by effectiveAt desc
}

/**
 * Port for the domain layer. Implemented by
 * infrastructure/tenantSubscriptionEvent.prisma-repository.ts.
 *
 * `record` takes a Prisma.TransactionClient because every write to this
 * table must happen inside the same $transaction as the TenantSubscription
 * mutation it's logging — see subscriptionEntitlement docs on why this
 * table exists (append-only history alongside a mutate-in-place row).
 */
export interface ITenantSubscriptionEventRepository {
  record(
    event: TenantSubscriptionEvent,
    tx?: unknown, // Prisma.TransactionClient — kept as unknown here to avoid a Prisma import in the domain layer
  ): Promise<TenantSubscriptionEvent>;

  findById(id: string): Promise<TenantSubscriptionEvent | null>;

  listByTenant(
    tenantId: string,
    options?: ListTenantSubscriptionEventsOptions,
  ): Promise<TenantSubscriptionEvent[]>;

  listBySubscription(
    subscriptionId: string,
    options?: ListTenantSubscriptionEventsOptions,
  ): Promise<TenantSubscriptionEvent[]>;
  getTenantSubEvent(
    where: Prisma.TenantSubscriptionEventWhereInput,
    select: Prisma.TenantSubscriptionEventSelect,
  ): Promise<TenantSubscriptionEventProps[] | []>;
  getPaginatedTenantSubEvent(
    page: number,
    limit: number,
    where: Prisma.TenantSubscriptionEventWhereInput,
    select: Prisma.TenantSubscriptionEventSelect,
  ): Promise<PaginatedResult<TenantSubscriptionEvent[] | []>>;
}
