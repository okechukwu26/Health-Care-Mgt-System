// src/modules/timesheet/infrastructure/prismaTimesheet.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  PaginatedTimesheetProps,
  TimesheetProps,
  TimesheetStatus,
} from "../domain/timesheet.entity";
import {
  GetOrCreateTimesheetInput,
  TimesheetFilterInput,
  TimesheetRepository,
} from "../domain/timesheet.repository";

export class PrismaTimesheetRepository implements TimesheetRepository {
  private readonly timesheetInclude = {
    membership: {
      include: {
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        primaryDepartment: { select: { name: true } },
        primaryLocation: { select: { name: true } },
        staffProfile: { select: { jobTitle: true } },
      },
    },
    reviewedBy: {
      select: { firstName: true, lastName: true, email: true },
    },
    attendances: {
      where: { deletedAt: null },
      include: {
        breaks: { orderBy: { startedAt: "desc" } },
        shift: { select: { shiftType: true, startsAt: true, endsAt: true } },
        eodReport: {
          select: {
            id: true,
            reviewStatus: true,
            summary: true,
            createdAt: true,
          },
        },
      },
      orderBy: { clockInTime: "asc" },
    },
  } as const;

  async findTimesheets(
    filter: TimesheetFilterInput,
  ): Promise<PaginatedTimesheetProps> {
    const page = Math.max(1, filter.page || 1);
    const pageSize = Math.min(100, Math.max(1, filter.pageSize || 20));
    const skip = (page - 1) * pageSize;

    const where: any = {
      tenantId: filter.tenantId,
    };

    if (filter.membershipId) where.membershipId = filter.membershipId;
    if (filter.userId) where.membership = { userId: filter.userId };
    if (filter.status) where.status = filter.status;

    if (filter.departmentId) {
      where.membership = {
        ...(where.membership || {}),
        OR: [
          { primaryDepartmentId: filter.departmentId },
          { staffProfile: { departmentId: filter.departmentId } },
        ],
      };
    }

    if (filter.locationId) {
      where.membership = {
        ...(where.membership || {}),
        OR: [
          { primaryLocationId: filter.locationId },
          { staffProfile: { locationId: filter.locationId } },
        ],
      };
    }

    if (filter.periodStart) {
      where.periodStart = { gte: new Date(filter.periodStart) };
    }
    if (filter.periodEnd) {
      where.periodEnd = { lte: new Date(filter.periodEnd) };
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.membership = {
        ...(where.membership || {}),
        user: {
          OR: [
            { firstName: { contains: q } },
            { lastName: { contains: q } },
            { email: { contains: q } },
          ],
        },
      };
    }

    const [total, records] = await Promise.all([
      prisma.timesheet.count({ where }),
      prisma.timesheet.findMany({
        where,
        include: this.timesheetInclude,
        orderBy: [{ periodStart: "desc" }, { createdAt: "desc" }],
        skip,
        take: pageSize,
      }),
    ]);

    return {
      items: records.map((r) => this.mapTimesheet(r)),
      total,
      page,
      pageSize,
    };
  }

  async findTimesheetById(
    tenantId: string,
    id: string,
  ): Promise<TimesheetProps | null> {
    const record = await prisma.timesheet.findFirst({
      where: { tenantId, id },
      include: this.timesheetInclude,
    });
    if (!record) return null;

    if (record.status === "OPEN") {
      const liveAttendances = await prisma.shiftAttendance.findMany({
        where: {
          tenantId,
          membershipId: record.membershipId,
          shiftDate: {
            gte: record.periodStart,
            lte: record.periodEnd,
          },
          deletedAt: null,
        },
        include: {
          breaks: { orderBy: { startedAt: "desc" } },
          shift: { select: { shiftType: true, startsAt: true, endsAt: true } },
          eodReport: {
            select: {
              id: true,
              reviewStatus: true,
              summary: true,
              createdAt: true,
            },
          },
        },
        orderBy: { clockInTime: "asc" },
      });

      let workedSeconds = 0;
      let breakSeconds = 0;
      let overtimeSeconds = 0;
      let lateSeconds = 0;
      let earlyDepartureSeconds = 0;
      let exceptionCount = 0;

      for (const s of liveAttendances) {
        workedSeconds += s.totalSeconds || 0;
        breakSeconds += s.totalBreakSeconds || 0;
        overtimeSeconds += s.overtimeSeconds || 0;
        lateSeconds += s.lateSeconds || 0;
        earlyDepartureSeconds += s.earlyDepartureSeconds || 0;

        if (
          s.lateSeconds > 0 ||
          s.earlyDepartureSeconds > 0 ||
          s.status === "AUTO_CLOCKED_OUT" ||
          s.clockInMethod === "MANUAL"
        ) {
          exceptionCount++;
        }
      }

      const mapped = this.mapTimesheet(record);
      return {
        ...mapped,
        shiftsWorked: liveAttendances.length,
        workedSeconds,
        breakSeconds,
        overtimeSeconds,
        lateSeconds,
        earlyDepartureSeconds,
        exceptionCount,
        attendances: liveAttendances,
      };
    }

    return this.mapTimesheet(record);
  }

  async getOrCreateTimesheet(
    data: GetOrCreateTimesheetInput,
  ): Promise<TimesheetProps> {
    const record = await prisma.timesheet.upsert({
      where: {
        tenantId_membershipId_periodStart: {
          tenantId: data.tenantId,
          membershipId: data.membershipId,
          periodStart: data.periodStart,
        },
      },
      create: {
        tenantId: data.tenantId,
        membershipId: data.membershipId,
        periodStart: data.periodStart,
        periodEnd: data.periodEnd,
        status: "OPEN",
      },
      update: {},
      include: this.timesheetInclude,
    });

    if (record.status === "OPEN") {
      const liveAttendances = await prisma.shiftAttendance.findMany({
        where: {
          tenantId: data.tenantId,
          membershipId: data.membershipId,
          shiftDate: {
            gte: data.periodStart,
            lte: data.periodEnd,
          },
          deletedAt: null,
        },
        include: {
          breaks: { orderBy: { startedAt: "desc" } },
          shift: { select: { shiftType: true, startsAt: true, endsAt: true } },
          eodReport: {
            select: {
              id: true,
              reviewStatus: true,
              summary: true,
              createdAt: true,
            },
          },
        },
        orderBy: { clockInTime: "asc" },
      });

      let workedSeconds = 0;
      let breakSeconds = 0;
      let overtimeSeconds = 0;
      let lateSeconds = 0;
      let earlyDepartureSeconds = 0;
      let exceptionCount = 0;

      for (const s of liveAttendances) {
        workedSeconds += s.totalSeconds || 0;
        breakSeconds += s.totalBreakSeconds || 0;
        overtimeSeconds += s.overtimeSeconds || 0;
        lateSeconds += s.lateSeconds || 0;
        earlyDepartureSeconds += s.earlyDepartureSeconds || 0;

        if (
          s.lateSeconds > 0 ||
          s.earlyDepartureSeconds > 0 ||
          s.status === "AUTO_CLOCKED_OUT" ||
          s.clockInMethod === "MANUAL"
        ) {
          exceptionCount++;
        }
      }

      const mapped = this.mapTimesheet(record);
      return {
        ...mapped,
        shiftsWorked: liveAttendances.length,
        workedSeconds,
        breakSeconds,
        overtimeSeconds,
        lateSeconds,
        earlyDepartureSeconds,
        exceptionCount,
        attendances: liveAttendances,
      };
    }

    return this.mapTimesheet(record);
  }

  async submitTimesheet(
    tenantId: string,
    timesheetId: string,
    membershipId: string,
  ): Promise<TimesheetProps> {
    const timesheet = await prisma.timesheet.findFirst({
      where: { tenantId, id: timesheetId, membershipId },
    });

    if (!timesheet) {
      throw new Error("Timesheet not found");
    }

    if (timesheet.status === "SUBMITTED" || timesheet.status === "APPROVED") {
      throw new Error(
        `Timesheet is already ${timesheet.status.toLowerCase()}.`,
      );
    }

    // Condition 1: Check if membership has any active clock-in or break
    const activeSession = await prisma.shiftAttendance.findFirst({
      where: {
        tenantId,
        membershipId,
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
      },
    });

    if (activeSession) {
      throw new Error(
        "Cannot submit timesheet while an attendance duty session is currently open (Clocked In or On Break). Please clock out of all duty shifts first.",
      );
    }

    // Condition 2: Find all attendance sessions in period range
    const sessions = await prisma.shiftAttendance.findMany({
      where: {
        tenantId,
        membershipId,
        shiftDate: {
          gte: timesheet.periodStart,
          lte: timesheet.periodEnd,
        },
        deletedAt: null,
      },
      include: {
        eodReport: true,
      },
    });

    if (sessions.length === 0) {
      throw new Error(
        "Cannot submit timesheet: No attendance duty sessions recorded for this pay period. You must log at least one shift before submitting.",
      );
    }

    // Condition 3: Ensure all completed duty sessions have an EOD handover report
    const missingEodSessions = sessions.filter((s) => !s.eodReport);
    if (missingEodSessions.length > 0) {
      throw new Error(
        `Cannot submit timesheet: ${missingEodSessions.length} duty shift(s) are missing End-of-Day (EOD) handover reports. All completed shifts must have an EOD report submitted before timesheet submission.`,
      );
    }

    // Condition 4: Ensure no EOD report has unresolved supervisor requested changes
    const changesRequestedCount = sessions.filter(
      (s) => s.eodReport?.reviewStatus === "CHANGES_REQUESTED",
    ).length;
    if (changesRequestedCount > 0) {
      throw new Error(
        `Cannot submit timesheet: ${changesRequestedCount} End-of-Day report(s) have supervisor requested changes. Please resolve and resubmit your EOD report(s) before submitting your timesheet.`,
      );
    }

    let workedSeconds = 0;
    let breakSeconds = 0;
    let overtimeSeconds = 0;
    let lateSeconds = 0;
    let earlyDepartureSeconds = 0;
    let exceptionCount = 0;

    for (const s of sessions) {
      workedSeconds += s.totalSeconds || 0;
      breakSeconds += s.totalBreakSeconds || 0;
      overtimeSeconds += s.overtimeSeconds || 0;
      lateSeconds += s.lateSeconds || 0;
      earlyDepartureSeconds += s.earlyDepartureSeconds || 0;

      if (
        s.lateSeconds > 0 ||
        s.earlyDepartureSeconds > 0 ||
        s.status === "AUTO_CLOCKED_OUT" ||
        s.clockInMethod === "MANUAL"
      ) {
        exceptionCount++;
      }
    }

    const submitted = await prisma.$transaction(async (tx) => {
      const updatedTimesheet = await tx.timesheet.update({
        where: { id: timesheetId },
        data: {
          status: "SUBMITTED",
          shiftsWorked: sessions.length,
          workedSeconds,
          breakSeconds,
          overtimeSeconds,
          lateSeconds,
          earlyDepartureSeconds,
          exceptionCount,
          submittedAt: new Date(),
        },
        include: this.timesheetInclude,
      });

      // Lock attendances with timesheetId
      await tx.shiftAttendance.updateMany({
        where: {
          id: { in: sessions.map((s) => s.id) },
        },
        data: {
          timesheetId,
        },
      });

      return updatedTimesheet;
    });

    return this.mapTimesheet(submitted);
  }

  async reviewTimesheet(
    tenantId: string,
    timesheetId: string,
    supervisorUserId: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string,
  ): Promise<TimesheetProps> {
    const timesheet = await prisma.timesheet.findFirst({
      where: { tenantId, id: timesheetId },
      include: { membership: true },
    });

    if (!timesheet) {
      throw new Error("Timesheet not found");
    }

    if (timesheet.membership.userId === supervisorUserId) {
      throw new Error("You cannot review your own timesheet");
    }

    if (timesheet.status !== "SUBMITTED") {
      throw new Error("Only submitted timesheets can be reviewed");
    }

    const reviewed = await prisma.$transaction(async (tx) => {
      const updated = await tx.timesheet.update({
        where: { id: timesheetId },
        data: {
          status,
          reviewedById: supervisorUserId,
          reviewedAt: new Date(),
          reviewNote: reviewNote || null,
        },
        include: this.timesheetInclude,
      });

      // If rejected, unlock attendances by clearing timesheetId
      if (status === "REJECTED") {
        await tx.shiftAttendance.updateMany({
          where: { timesheetId },
          data: { timesheetId: null },
        });
      }

      return updated;
    });

    return this.mapTimesheet(reviewed);
  }

  private mapTimesheet(record: any): TimesheetProps {
    const user = record.membership?.user;
    const staffName = user
      ? `${user.firstName} ${user.lastName}`.trim()
      : undefined;
    const reviewedByName = record.reviewedBy
      ? `${record.reviewedBy.firstName} ${record.reviewedBy.lastName}`.trim()
      : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      membershipId: record.membershipId,
      userId: user?.id,
      periodStart: record.periodStart,
      periodEnd: record.periodEnd,
      status: record.status as TimesheetStatus,
      shiftsWorked: record.shiftsWorked,
      absentShifts: record.absentShifts,
      workedSeconds: record.workedSeconds,
      breakSeconds: record.breakSeconds,
      overtimeSeconds: record.overtimeSeconds,
      lateSeconds: record.lateSeconds,
      earlyDepartureSeconds: record.earlyDepartureSeconds,
      exceptionCount: record.exceptionCount,
      submittedAt: record.submittedAt,
      reviewedById: record.reviewedById,
      reviewedAt: record.reviewedAt,
      reviewNote: record.reviewNote,
      staffName,
      staffEmail: user?.email,
      departmentName: record.membership?.primaryDepartment?.name,
      locationName: record.membership?.primaryLocation?.name,
      reviewedByName,
      attendances: record.attendances,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
