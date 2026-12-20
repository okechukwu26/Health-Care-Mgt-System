import { db } from "../../shared/kernel/prisma";

export type AnalyticsRange = "7d" | "30d" | "90d";

function daysForRange(range: AnalyticsRange): number {
  if (range === "7d") return 7;
  if (range === "90d") return 90;
  return 30;
}

function toDayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function buildDaySeries(days: number, now: Date): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setUTCHours(0, 0, 0, 0);
    d.setUTCDate(d.getUTCDate() - i);
    keys.push(toDayKey(d));
  }
  return keys;
}

export class AdminAnalyticsService {
  async getDashboardAnalytics(tenantId: string, range: AnalyticsRange) {
    const now = new Date();
    const days = daysForRange(range);
    const rangeStart = new Date(now);
    rangeStart.setUTCHours(0, 0, 0, 0);
    rangeStart.setUTCDate(rangeStart.getUTCDate() - (days - 1));

    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const startOfToday = new Date(now);
    startOfToday.setUTCHours(0, 0, 0, 0);

    const prisma = db();

    const [
      totalUsers,
      newUsers7d,
      newUsers30d,
      activeSessionsToday,
      openTickets,
      ticketsInRange,
      ticketsByTypeRaw,
      ticketsByStatusRaw,
      membershipsInRange,
    ] = await Promise.all([
      prisma.membership.count({
        where: { tenantId, deletedAt: null, status: { not: "DEACTIVATED" } },
      }),
      prisma.membership.count({
        where: { tenantId, deletedAt: null, createdAt: { gte: sevenDaysAgo } },
      }),
      prisma.membership.count({
        where: { tenantId, deletedAt: null, createdAt: { gte: thirtyDaysAgo } },
      }),
      prisma.session.findMany({
        where: {
          membership: { tenantId },
          lastUsedAt: { gte: startOfToday },
          revokedAt: null,
        },
        distinct: ["userId"],
        select: { userId: true },
      }),
      prisma.ticket.count({
        where: {
          tenantId,
          deletedAt: null,
          status: { in: ["OPEN", "IN_PROGRESS", "WAITING_ON_USER"] },
        },
      }),
      prisma.ticket.findMany({
        where: {
          tenantId,
          deletedAt: null,
          OR: [
            { createdAt: { gte: rangeStart } },
            { resolvedAt: { gte: rangeStart } },
          ],
        },
        select: {
          createdAt: true,
          firstRespondedAt: true,
          resolvedAt: true,
        },
      }),
      prisma.ticket.groupBy({
        by: ["type"],
        where: { tenantId, deletedAt: null, createdAt: { gte: rangeStart } },
        _count: { _all: true },
      }),
      prisma.ticket.groupBy({
        by: ["status"],
        where: { tenantId, deletedAt: null, createdAt: { gte: rangeStart } },
        _count: { _all: true },
      }),
      prisma.membership.findMany({
        where: { tenantId, deletedAt: null, createdAt: { gte: rangeStart } },
        select: { createdAt: true },
      }),
    ]);

    let firstResponseSumMs = 0;
    let firstResponseCount = 0;
    let resolutionSumMs = 0;
    let resolutionCount = 0;

    const dayKeys = buildDaySeries(days, now);
    const signupMap = new Map<string, number>(dayKeys.map((k) => [k, 0]));
    const ticketSeriesMap = new Map<
      string,
      { date: string; created: number; resolved: number }
    >(dayKeys.map((k) => [k, { date: k, created: 0, resolved: 0 }]));

    for (const m of membershipsInRange) {
      const key = toDayKey(m.createdAt);
      if (signupMap.has(key)) {
        signupMap.set(key, (signupMap.get(key) ?? 0) + 1);
      }
    }

    for (const t of ticketsInRange) {
      const createdKey = toDayKey(t.createdAt);
      const createdEntry = ticketSeriesMap.get(createdKey);
      if (createdEntry && t.createdAt >= rangeStart) {
        createdEntry.created += 1;
      }

      if (t.resolvedAt) {
        const resolvedKey = toDayKey(t.resolvedAt);
        const resolvedEntry = ticketSeriesMap.get(resolvedKey);
        if (resolvedEntry && t.resolvedAt >= rangeStart) {
          resolvedEntry.resolved += 1;
        }
        resolutionSumMs += t.resolvedAt.getTime() - t.createdAt.getTime();
        resolutionCount += 1;
      }

      if (t.firstRespondedAt) {
        firstResponseSumMs +=
          t.firstRespondedAt.getTime() - t.createdAt.getTime();
        firstResponseCount += 1;
      }
    }

    return {
      range,
      kpis: {
        totalUsers,
        newUsers7d,
        newUsers30d,
        activeUsersToday: activeSessionsToday.length,
        openTickets,
        avgFirstResponseMinutes:
          firstResponseCount > 0
            ? Math.round(firstResponseSumMs / firstResponseCount / 60_000)
            : 0,
        avgResolutionMinutes:
          resolutionCount > 0
            ? Math.round(resolutionSumMs / resolutionCount / 60_000)
            : 0,
      },
      charts: {
        signupsOverTime: dayKeys.map((date) => ({
          date,
          count: signupMap.get(date) ?? 0,
        })),
        ticketsCreatedVsResolved: Array.from(ticketSeriesMap.values()),
        ticketsByType: ticketsByTypeRaw.map((row) => ({
          type: row.type,
          count: row._count._all,
        })),
        ticketsByStatus: ticketsByStatusRaw.map((row) => ({
          status: row.status,
          count: row._count._all,
        })),
      },
    };
  }
}
