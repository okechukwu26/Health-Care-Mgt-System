import {
  Currency,
  Prisma,
  SubscriptionPlan,
} from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  TenantSubscription,
  TenantSubscriptionProps,
} from "./tenantSubscription.entity";

export interface TenantSubscriptionRepository {
  save(subscription: TenantSubscription): Promise<TenantSubscription>;
  findById(id: string, tenantId: string): Promise<TenantSubscription | null>;
  findByTenantId(tenantId: string): Promise<TenantSubscriptionProps | null>;
  findDueForRenewal(before: Date): Promise<TenantSubscription[]>;
  findAllSubscription(): Promise<SubscriptionPlan[]>;
  findPlanPriceByCurrency(currency: Currency): Promise<any>;
}
