// infrastructure/limitUsageResolvers.ts
import { db } from "../../../shared/kernel/prisma";
import { LimitKey } from "../../../generated/prisma/enums";

export type LimitUsageResolver = (tenantId: string) => Promise<number>;

function startOfCurrentMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export const limitUsageResolvers: Record<LimitKey, LimitUsageResolver> = {
  [LimitKey.MAX_STAFF]: (tenantId) =>
    db().membership.count({
      where: { tenantId, deletedAt: null, status: "ACTIVE" },
    }),

  [LimitKey.MAX_LOCATIONS]: (tenantId) =>
    db().location.count({
      where: { tenantId, deletedAt: null },
    }),

  [LimitKey.MAX_DEPARTMENTS]: (tenantId) =>
    db().department.count({
      where: { tenantId, deletedAt: null },
    }),

  [LimitKey.MAX_PATIENTS]: (tenantId) =>
    db().patient.count({
      where: { tenantId, deletedAt: null },
    }),

  [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: (tenantId) =>
    db().appointment.count({
      where: { tenantId, createdAt: { gte: startOfCurrentMonth() } },
    }),

  // These four need a dedicated usage-tracking mechanism (running counter
  // table or Redis), not a COUNT(*) — there's no guaranteed row-per-event
  // table to count against for storage/API/email/SMS usage yet. Wiring
  // these to always return 0 would silently let every request through,
  // which is worse than an explicit error — so they throw until real
  // tracking exists.
  [LimitKey.MAX_STORAGE_GB]: () => {
    throw new Error("MAX_STORAGE_GB usage tracking not implemented yet");
  },
  [LimitKey.MAX_API_REQUESTS_PER_MONTH]: () => {
    throw new Error(
      "MAX_API_REQUESTS_PER_MONTH usage tracking not implemented yet",
    );
  },
  [LimitKey.MAX_EMAILS_PER_MONTH]: () => {
    throw new Error("MAX_EMAILS_PER_MONTH usage tracking not implemented yet");
  },
  [LimitKey.MAX_SMS_PER_MONTH]: () => {
    throw new Error("MAX_SMS_PER_MONTH usage tracking not implemented yet");
  },
  [LimitKey.MAX_INVENTORY_ITEMS]: (tenantId) =>
    db().inventoryItem.count({
      where: { tenantId, deletedAt: null },
    }),

  [LimitKey.MAX_LAB_TESTS_PER_MONTH]: (tenantId) =>
    db().labTestCatalog.count({
      where: { tenantId, createdAt: { gte: startOfCurrentMonth() } },
    }),

  [LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH]: (tenantId) =>
    db().radiologyOrder.count({
      where: { tenantId, createdAt: { gte: startOfCurrentMonth() } },
    }),
};
