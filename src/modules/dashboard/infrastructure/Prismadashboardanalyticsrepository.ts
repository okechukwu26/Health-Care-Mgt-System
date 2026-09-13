import { LimitKey, LocationStatus } from "../../../generated/prisma/enums";
import { db } from "../../../shared/kernel/prisma";
import {
  DashboardOverviewMetrics,
  IDashboardAnalyticsRepository,
} from "../domain/dashboard.repository";

const startOfMonth = (d = new Date()) =>
  new Date(d.getFullYear(), d.getMonth(), 1);
const startOfWeek = (d = new Date()) => {
  const x = new Date(d);
  x.setDate(x.getDate() - x.getDay());
  x.setHours(0, 0, 0, 0);
  return x;
};

export class PrismaDashboardAnalyticsRepository implements IDashboardAnalyticsRepository {
  async getOverview(tenantId: string): Promise<DashboardOverviewMetrics> {
    const prisma = db();

    const [
      totalPatients,
      newPatientsThisWeek,
      newPatientsThisMonth,
      activeStaffCount,
      totalLocation,

      // staffByRole,
      departments,
      tenant,
      growthTrend,
      currentSubscription,
    ] = await Promise.all([
      prisma.patient.count({ where: { tenantId } }),
      prisma.patient.count({
        where: { tenantId, createdAt: { gte: startOfWeek() } },
      }),
      prisma.patient.count({
        where: { tenantId, createdAt: { gte: startOfMonth() } },
      }),
      prisma.staffProfile.count({ where: { tenantId } }),
      prisma.location.count({
        where: { tenantId, deletedAt: null, status: LocationStatus.ACTIVE },
      }),

      // prisma.membership.groupBy({
      //   by: ["r"],
      //   where: { tenantId, status: "ACTIVE" },
      //   _count: { _all: true },
      // }),
      prisma.department.findMany({
        where: { tenantId },
        include: { _count: { select: { staffAssignments: true } } },
      }),
      prisma.tenant.findUniqueOrThrow({
        where: { id: tenantId },
        select: {
          id: true,
        },
      }),
      this.getPatientGrowthTrend(tenantId),
      prisma.tenantSubscription.findFirst({
        where: {
          tenantId,
        },
        select: {
          id: true,
          status: true,
          trialEndsAt: true,
          gracePeriodEndsAt: true,
          currentPeriodEnd: true,
          planPrice: {
            select: {
              id: true,
              currency: true,
              interval: true,
              amount: true,
            },
          },

          plan: {
            select: {
              tier: true,

              features: { select: { key: true, enabled: true } },
              limits: { select: { key: true, value: true } },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
    ]);

    const [revenue, beds, appointments] = await Promise.all([
      this.getRevenue(tenantId).catch(() => this.emptyRevenue()),
      this.getBedOccupancy(tenantId).catch(() => this.emptyBeds()),
      this.getAppointmentFunnel(tenantId).catch(() => this.emptyAppointments()),
    ]);

    const recentAuditLogs = await this.getRecentAuditLogs(tenantId).catch(
      () => [],
    );
    const staffLimit = currentSubscription?.plan?.limits?.find(
      (item) => item.key === LimitKey.MAX_STAFF,
    );

    return {
      revenue,
      patients: {
        totalRegistered: totalPatients,
        newThisWeek: newPatientsThisWeek,
        newThisMonth: newPatientsThisMonth,
        growthTrend,
      },
      staff: {
        activeCount: activeStaffCount,
        planLimit: Number(staffLimit?.value!),
        utilizationPercent: staffLimit
          ? Math.round(
              (activeStaffCount / Number(staffLimit?.value! ?? 1)) * 100,
            )
          : 0,
        byRole: [],
      },
      beds,
      appointments,
      totals: {
        locations: totalLocation,
        departments: departments.length,
      },
      currentSubscription,
      departments: departments.map((d) => ({
        name: d.name,
        activePatients: 0, // TODO: wire once an Encounter/Visit model exists
        staffCount: d._count.staffAssignments,
        status: "ACTIVE",
      })),
      planQuota: this.buildPlanQuota(
        { staffAccountLimit: Number(staffLimit?.value!) },
        activeStaffCount,
      ),
      recentAuditLogs,
      generatedAt: new Date().toISOString(),
    };
  }

  private async resolveRoleNames(
    rows: { roleId: string; _count: { _all: number } }[],
  ) {
    const prisma = db();
    const roles = await prisma.role.findMany({
      where: { id: { in: rows.map((r) => r.roleId) } },
    });
    const nameById = new Map(roles.map((r) => [r.id, r.name]));
    return rows.map((r) => ({
      role: nameById.get(r.roleId) ?? "Unknown",
      count: r._count._all,
    }));
  }

  private buildPlanQuota(
    tenant: { staffAccountLimit?: number | null },
    activeStaffCount: number,
  ) {
    return [
      {
        key: "Staff Accounts",
        current: activeStaffCount,
        max: tenant.staffAccountLimit ?? 0,
        percent: tenant.staffAccountLimit
          ? Math.round((activeStaffCount / tenant.staffAccountLimit) * 100)
          : 0,
      },
      // TODO: add Monthly Appointments / Storage / SMS-Email rows once those
      // quotas are tracked somewhere (Tenant, Subscription, or a UsageCounter table).
    ];
  }

  private async getPatientGrowthTrend(tenantId: string) {
    const prisma = db();
    const rows: { date: Date; count: bigint }[] = await prisma.$queryRaw`
      SELECT DATE(createdAt) as date, COUNT(*) as count
      FROM Patient
      WHERE tenantId = ${tenantId} AND createdAt >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(createdAt)
      ORDER BY date ASC
    `;
    return rows.map((r) => ({
      date: r.date.toISOString().slice(0, 10),
      count: Number(r.count),
    }));
  }

  // --- Not-yet-confirmed modules below. Replace the throw with a real query
  // once the corresponding Prisma model exists in your schema. ---

  private async getRevenue(
    tenantId: string,
  ): Promise<DashboardOverviewMetrics["revenue"]> {
    const prisma = db();
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const [currentMonthAgg, prevMonthAgg, dailyRows] = await Promise.all([
      prisma.invoice.aggregate({
        where: {
          tenantId,
          deletedAt: null,
          status: { in: ["PAID", "PARTIALLY_PAID"] },
          issuedAt: { gte: startOfCurrentMonth },
        },
        _sum: { grandTotal: true, balanceDue: true },
      }),
      prisma.invoice.aggregate({
        where: {
          tenantId,
          deletedAt: null,
          status: { in: ["PAID", "PARTIALLY_PAID"] },
          issuedAt: { gte: startOfPrevMonth, lt: startOfCurrentMonth },
        },
        _sum: { grandTotal: true, balanceDue: true },
      }),
      prisma.$queryRaw<{ date: Date; total: bigint }[]>`
        SELECT DATE(issuedAt) as date, SUM(grandTotal - balanceDue) as total
        FROM Invoice
        WHERE tenantId = ${tenantId}
          AND status IN ('PAID', 'PARTIALLY_PAID')
          AND issuedAt >= DATE_SUB(NOW(), INTERVAL 30 DAY)
        GROUP BY DATE(issuedAt)
        ORDER BY date ASC
      `,
    ]);

    const currentGrand = Number(currentMonthAgg._sum.grandTotal ?? 0);
    const currentBalance = Number(currentMonthAgg._sum.balanceDue ?? 0);
    const currentMonthTotal = Math.max(0, currentGrand - currentBalance);

    const prevGrand = Number(prevMonthAgg._sum.grandTotal ?? 0);
    const prevBalance = Number(prevMonthAgg._sum.balanceDue ?? 0);
    const previousMonthTotal = Math.max(0, prevGrand - prevBalance);

    const percentChange =
      previousMonthTotal > 0
        ? Math.round(
            ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) *
              100,
          )
        : currentMonthTotal > 0
          ? 100
          : 0;

    const dailyTrend = dailyRows.map((r) => ({
      date: r.date.toISOString().slice(0, 10),
      total: Number(r.total),
    }));

    return {
      currentMonthTotal,
      previousMonthTotal,
      percentChange,
      currency: "USD",
      dailyTrend,
    };
  }
  private emptyRevenue(): DashboardOverviewMetrics["revenue"] {
    return {
      currentMonthTotal: 0,
      previousMonthTotal: 0,
      percentChange: 0,
      currency: "USD",
      dailyTrend: [],
    };
  }

  private async getBedOccupancy(
    tenantId: string,
  ): Promise<DashboardOverviewMetrics["beds"]> {
    const prisma = db();
    const beds = await prisma.bed.findMany({
      where: {
        tenantId,
        deletedAt: null,
      },
      select: {
        id: true,
        status: true,
        room: {
          select: {
            ward: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    const total = beds.length;
    let occupied = 0;
    const wardMap = new Map<
      string,
      { ward: string; occupied: number; total: number }
    >();

    for (const b of beds) {
      const isOccupied = b.status === "OCCUPIED";
      if (isOccupied) occupied++;

      const wardName = b.room?.ward?.name ?? "General";
      let w = wardMap.get(wardName);
      if (!w) {
        w = { ward: wardName, occupied: 0, total: 0 };
        wardMap.set(wardName, w);
      }
      w.total++;
      if (isOccupied) w.occupied++;
    }

    const occupancyPercent =
      total > 0 ? Math.round((occupied / total) * 100) : 0;
    const byWard = Array.from(wardMap.values());

    return {
      total,
      occupied,
      occupancyPercent,
      byWard,
    };
  }
  private emptyBeds(): DashboardOverviewMetrics["beds"] {
    return { total: 0, occupied: 0, occupancyPercent: 0, byWard: [] };
  }

  private async getAppointmentFunnel(
    tenantId: string,
  ): Promise<DashboardOverviewMetrics["appointments"]> {
    const prisma = db();
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
    );
    const endOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
    );
    const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const [todayTotal, todayCompleted, todayPending, upcoming7Days] =
      await Promise.all([
        prisma.appointment.count({
          where: {
            tenantId,
            deletedAt: null,
            scheduledAt: { gte: startOfToday, lte: endOfToday },
          },
        }),
        prisma.appointment.count({
          where: {
            tenantId,
            deletedAt: null,
            scheduledAt: { gte: startOfToday, lte: endOfToday },
            status: "COMPLETED",
          },
        }),
        prisma.appointment.count({
          where: {
            tenantId,
            deletedAt: null,
            scheduledAt: { gte: startOfToday, lte: endOfToday },
            status: { in: ["PENDING", "CONFIRMED", "CHECKED_IN", "IN_PROGRESS"] },
          },
        }),
        prisma.appointment.count({
          where: {
            tenantId,
            deletedAt: null,
            scheduledAt: { gt: endOfToday, lte: in7Days },
            status: { in: ["PENDING", "CONFIRMED"] },
          },
        }),
      ]);

    return {
      todayTotal,
      todayCompleted,
      todayPending,
      upcoming7Days,
    };
  }
  private emptyAppointments(): DashboardOverviewMetrics["appointments"] {
    return {
      todayTotal: 0,
      todayCompleted: 0,
      todayPending: 0,
      upcoming7Days: 0,
    };
  }

  private async getRecentAuditLogs(
    tenantId: string,
  ): Promise<DashboardOverviewMetrics["recentAuditLogs"]> {
    const prisma = db();
    // Assumes an AuditLog model — adjust field names to match yours.
    const logs = await prisma.auditLog.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 10,
    });
    return logs.map((l: any) => ({
      id: l.id,
      action: l.action,
      actorName: l.actorName ?? "System",
      target: l.target ?? "",
      module: l.module ?? "AUTH",
      occurredAt: l.createdAt.toISOString(),
    }));
  }
}
