import { Currency, SubscriptionPlan } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";

import {
  TenantSubscription,
  TenantSubscriptionProps,
} from "../../subscription/domain/tenantSubscription.entity";
import { TenantSubscriptionRepository } from "../../subscription/domain/tenantSubscription.repository";

export class PrismaTenantSubscriptionRepository implements TenantSubscriptionRepository {
  async save(subscription: TenantSubscription): Promise<TenantSubscription> {
    const props = subscription.toProps();
    const row = await db().tenantSubscription.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenant: { connect: { id: props.tenantId } },
        plan: { connect: { id: props.planId } },
        planPrice: { connect: { id: props.planPriceId } },
        status: props.status,
        startedAt: props.startedAt,
        trialEndsAt: props.trialEndsAt,
        currentPeriodStart: props.currentPeriodStart,
        currentPeriodEnd: props.currentPeriodEnd,
        cancelAtPeriodEnd: props.cancelAtPeriodEnd,
        cancelAt: props.cancelAt,
        canceledAt: props.canceledAt,
        deactivatedAt: props.deactivatedAt,
        endedAt: props.endedAt,
        failedPaymentCount: props.failedPaymentCount,
        paymentProvider: props.paymentProvider,
        pendingChangeType: props.pendingChangeType!,
        pendingEffectiveAt: props.pendingEffectiveAt,
        pendingPlanId: props.pendingPlanId,
        pendingPlanPriceId: props.pendingPlanPriceId,
      },
      update: {
        plan: { connect: { id: props.planId } },
        planPrice: { connect: { id: props.planPriceId } },
        status: props.status,
        startedAt: props.startedAt,
        trialEndsAt: props.trialEndsAt,
        currentPeriodStart: props.currentPeriodStart,
        currentPeriodEnd: props.currentPeriodEnd,
        cancelAtPeriodEnd: props.cancelAtPeriodEnd,
        cancelAt: props.cancelAt,
        canceledAt: props.canceledAt,
        deactivatedAt: props.deactivatedAt,
        endedAt: props.endedAt,
        failedPaymentCount: props.failedPaymentCount,
        paymentProvider: props.paymentProvider,
        updatedAt: props.updatedAt,
        pendingChangeType: props.pendingChangeType!,
        pendingEffectiveAt: props.pendingEffectiveAt,
        pendingPlanId: props.pendingPlanId,
        pendingPlanPriceId: props.pendingPlanPriceId,
      },
    });
    return this.toDomain(row);
  }

  async findById(
    id: string,
    tenantId: string,
  ): Promise<TenantSubscription | null> {
    const row = await db().tenantSubscription.findFirst({
      where: { id, tenantId },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByTenantId(
    tenantId: string,
  ): Promise<TenantSubscriptionProps | null> {
    // Most-recent-wins, per the (A) assumption flagged above — revisit
    // if the tenant->subscription cardinality is meant to be many-active,
    // not one-current-plus-history.
    const row = await db().tenantSubscription.findFirst({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      include: {
        planPrice: true,
        plan: {
          select: {
            tier: true,
            name: true,
            limits: {
              select: { key: true, value: true },
            },
            features: {
              select: { key: true, enabled: true },
            },
          },
        },
      },
    });
    return row ? this.toDomain(row).toProps() : null;
  }

  async findDueForRenewal(before: Date): Promise<TenantSubscription[]> {
    const rows = await db().tenantSubscription.findMany({
      where: {
        status: { in: ["ACTIVE", "TRIALING"] },
        currentPeriodEnd: { lte: before },
        cancelAtPeriodEnd: false,
      },
    });
    return rows.map((row) => this.toDomain(row));
  }
  async findAllSubscription(): Promise<SubscriptionPlan[]> {
    const rows = await db().subscriptionPlan.findMany({
      where: { isActive: true },
      include: {
        prices: {
          where: { isActive: true },
        },
        limits: true,
        features: true,
      },
      orderBy: { sortOrder: "asc" },
    });
    return rows;
  }
  async findPlanPriceByCurrency(currency: Currency) {
    const row = await db().planPrice.findFirst({
      where: {
        currency,
      },
    });
    return row;
  }

  private toDomain(row: any): TenantSubscription {
    const props: TenantSubscriptionProps = {
      id: row.id,
      tenantId: row.tenantId,
      planId: row.planId,
      planPriceId: row.planPriceId,
      status: row.status,
      startedAt: row.startedAt,
      trialEndsAt: row.trialEndsAt,
      currentPeriodStart: row.currentPeriodStart,
      currentPeriodEnd: row.currentPeriodEnd,
      cancelAtPeriodEnd: row.cancelAtPeriodEnd,
      cancelAt: row.cancelAt,
      canceledAt: row.canceledAt,
      deactivatedAt: row.deactivatedAt,
      endedAt: row.endedAt,
      failedPaymentCount: row.failedPaymentCount,
      paymentProvider: row.paymentProvider,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      pendingChangeType: row.pendingChangeType,
      pendingEffectiveAt: row.pendingEffectiveAt,
      pendingPlanId: row.pendingPlanId,
      pendingPlanPriceId: row.pendingPlanPriceId,
      gracePeriodEndsAt: row.gracePeriodEndsAt,
      renewalAttempts: row.renewalAttempts,
      nextRenewalAttemptAt: row.nextRenewalAttemptAt,
      plan: row.plan,
      planPrice: row.planPrice,
    };
    return TenantSubscription.reconstitute(props);
  }
}
