import { Prisma } from "../../../generated/prisma/client";
import { PlanTier, SubscriptionStatus } from "../../../generated/prisma/enums";
import { SubscriptionNotFoundError } from "../domain/subscription.errors";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { ITenantSubscriptionEventRepository } from "../domain/tenantSubscriptionEvent.repository";

export class GetCurrentTenantSubscription {
  constructor(
    private subscriptionEventRepo: ITenantSubscriptionEventRepository,
    private subscriptionRepo: TenantSubscriptionRepository,
  ) {}

  async getCurrentTenantSub(id: string) {
    const sub = await this.subscriptionRepo.findByTenantId(id);
    if (!sub) {
      throw new SubscriptionNotFoundError();
    }
    return sub.toProps();
  }

  async getTenantTransactionHistory(input: {
    tenantId: string;
    page: number;
    limit: number;
    search: string;
    status: SubscriptionStatus;
  }) {
    const { tenantId, page, limit, search, status } = input;

    let where: Prisma.TenantSubscriptionEventWhereInput = {
      tenantId,
    };
    const and: Prisma.TenantSubscriptionEventWhereInput[] = [];

    if (search) {
      const searchClauses: Prisma.TenantSubscriptionEventWhereInput[] = [
        { toPlan: { name: { contains: search } } },
        { fromPlan: { name: { contains: search } } },
      ];
      if (this.isValidPlanTier(search)) {
        searchClauses.push(
          { toPlan: { tier: search } },
          { fromPlan: { tier: search } },
        );
      }
      and.push({ OR: searchClauses });
    }

    if (status) {
      and.push({ OR: [{ fromStatus: status }, { toStatus: status }] });
    }

    if (and.length) where.AND = and;

    const include: Prisma.TenantSubscriptionEventInclude = {
      fromPlan: true,
      toPlan: true,
      fromPlanPrice: true,
      toPlanPrice: true,
    };
    if (!page || !limit) {
      return this.subscriptionEventRepo.getTenantSubEvent(where, include);
    }
    return this.subscriptionEventRepo.getPaginatedTenantSubEvent(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }
  isValidPlanTier(value: string): value is PlanTier {
    return Object.values(PlanTier).includes(value as PlanTier);
  }
}
