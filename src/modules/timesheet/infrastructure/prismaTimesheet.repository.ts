// src/modules/timesheet/infrastructure/prismaTimesheet.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  PaginatedTimesheetProps,
  TimesheetProps,
  TimesheetStatus,
  TimesheetContainerProps,
  TimesheetContainerStatus,
  TimesheetEntryProps,
  TimesheetEntryStatus,
  StaffContainerSummary,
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
        eodReports: {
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
          eodReports: {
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
          eodReports: {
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
        eodReports: { orderBy: { createdAt: "desc" } },
      },
    });

    if (sessions.length === 0) {
      throw new Error(
        "Cannot submit timesheet: No attendance duty sessions recorded for this pay period. You must log at least one shift before submitting.",
      );
    }

    // Condition 3: Ensure all completed duty sessions have an EOD handover report
    const missingEodSessions = sessions.filter(
      (s) => !s.eodReports || s.eodReports.length === 0,
    );
    if (missingEodSessions.length > 0) {
      throw new Error(
        `Cannot submit timesheet: ${missingEodSessions.length} duty shift(s) are missing End-of-Day (EOD) handover reports. All completed shifts must have an EOD report submitted before timesheet submission.`,
      );
    }

    // Condition 4: Ensure no EOD report has unresolved supervisor requested changes
    const changesRequestedCount = sessions.filter(
      (s) => s.eodReports?.[0]?.reviewStatus === "CHANGES_REQUESTED",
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

  // ==========================================
  // TIMESHEET CONTAINERS & ENTRIES (OPTION A)
  // ==========================================
  async getOrCreateCurrentPeriodContainer(
    tenantId: string,
    periodStart: Date,
    periodEnd: Date,
    name?: string,
  ): Promise<TimesheetContainerProps> {
    const formattedName =
      name ||
      `Pay Period ${periodStart.toISOString().slice(0, 10)} to ${periodEnd.toISOString().slice(0, 10)}`;

    const container = await prisma.timesheetContainer.upsert({
      where: {
        tenantId_periodStart_periodEnd: {
          tenantId,
          periodStart,
          periodEnd,
        },
      },
      update: {},
      create: {
        tenantId,
        name: formattedName,
        periodStart,
        periodEnd,
        status: "OPEN",
      },
      include: {
        entries: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            reviewedBy: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return this.mapContainer(container);
  }

  async findContainers(tenantId: string): Promise<TimesheetContainerProps[]> {
    const records = await prisma.timesheetContainer.findMany({
      where: { tenantId },
      orderBy: { periodStart: "desc" },
      include: {
        entries: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            reviewedBy: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return records.map((r) => this.mapContainer(r));
  }

  async findContainerById(
    tenantId: string,
    id: string,
  ): Promise<TimesheetContainerProps | null> {
    const record = await prisma.timesheetContainer.findFirst({
      where: { tenantId, id },
      include: {
        entries: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            reviewedBy: { select: { firstName: true, lastName: true } },
          },
          orderBy: { entryDate: "desc" },
        },
      },
    });

    if (!record) return null;
    return this.mapContainer(record);
  }

  async calculateContainerTotals(
    tenantId: string,
    id: string,
  ): Promise<TimesheetContainerProps> {
    const container = await prisma.timesheetContainer.findFirst({
      where: { tenantId, id },
      include: { entries: true },
    });

    if (!container) throw new Error("Timesheet container not found");

    let totalWorkedSeconds = 0;
    let totalBreakSeconds = 0;
    let totalOvertimeSeconds = 0;
    const totalEntriesCount = container.entries.length;

    for (const entry of container.entries) {
      totalWorkedSeconds += entry.workSeconds || 0;
      totalBreakSeconds += entry.breakSeconds || 0;
      totalOvertimeSeconds += entry.overtimeSeconds || 0;
    }

    const updated = await prisma.timesheetContainer.update({
      where: { id },
      data: {
        totalWorkedSeconds,
        totalBreakSeconds,
        totalOvertimeSeconds,
        totalEntriesCount,
        calculatedAt: new Date(),
      },
      include: {
        entries: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            reviewedBy: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return this.mapContainer(updated);
  }

  async findContainerEntries(
    tenantId: string,
    containerId: string,
    membershipId?: string,
  ): Promise<TimesheetEntryProps[]> {
    const where: any = { tenantId, containerId };
    if (membershipId) where.membershipId = membershipId;

    const entries = await prisma.timesheetEntry.findMany({
      where,
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
      orderBy: { entryDate: "desc" },
    });

    return entries.map((e) => this.mapEntry(e));
  }

  async createManualEntry(
    tenantId: string,
    data: {
      membershipId: string;
      userId: string;
      entryDate: Date;
      workSeconds: number;
      breakSeconds?: number;
      overtimeSeconds?: number;
      notes?: string;
    },
  ): Promise<TimesheetEntryProps> {
    // Resolve container for this entryDate (e.g. monthly)
    const year = data.entryDate.getUTCFullYear();
    const month = data.entryDate.getUTCMonth();
    const periodStart = new Date(Date.UTC(year, month, 1));
    const periodEnd = new Date(Date.UTC(year, month + 1, 0));

    const container = await this.getOrCreateCurrentPeriodContainer(
      tenantId,
      periodStart,
      periodEnd,
    );

    if (container.isLocked) {
      throw new Error(
        "Cannot add entry: This pay period container is locked and finalized for payroll.",
      );
    }

    const created = await prisma.timesheetEntry.create({
      data: {
        tenantId,
        containerId: container.id,
        membershipId: data.membershipId,
        userId: data.userId,
        entryDate: data.entryDate,
        workSeconds: data.workSeconds,
        breakSeconds: data.breakSeconds || 0,
        overtimeSeconds: data.overtimeSeconds || 0,
        status: "PENDING",
        isManual: true,
        notes: data.notes || null,
      },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    });

    // Recompute container totals
    await this.calculateContainerTotals(tenantId, container.id);

    return this.mapEntry(created);
  }

  async reviewEntry(
    tenantId: string,
    entryId: string,
    reviewerUserId: string,
    status: "APPROVED" | "REJECTED",
  ): Promise<TimesheetEntryProps> {
    const entry = await prisma.timesheetEntry.findFirst({
      where: { tenantId, id: entryId },
    });

    if (!entry) throw new Error("Timesheet entry not found");

    const updated = await prisma.timesheetEntry.update({
      where: { id: entryId },
      data: {
        status,
        reviewedById: reviewerUserId,
        reviewedAt: new Date(),
      },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    });

    // Recompute container totals
    await this.calculateContainerTotals(tenantId, entry.containerId);

    return this.mapEntry(updated);
  }

  async syncSessionToTimesheetEntry(
    tenantId: string,
    attendanceSessionId: string,
  ): Promise<TimesheetEntryProps | null> {
    const session = await prisma.shiftAttendance.findFirst({
      where: { tenantId, id: attendanceSessionId },
    });

    if (!session || !session.clockOutTime) {
      return null;
    }

    const sessionDate = new Date(session.shiftDate);
    const year = sessionDate.getUTCFullYear();
    const month = sessionDate.getUTCMonth();
    const periodStart = new Date(Date.UTC(year, month, 1));
    const periodEnd = new Date(Date.UTC(year, month + 1, 0));

    const container = await this.getOrCreateCurrentPeriodContainer(
      tenantId,
      periodStart,
      periodEnd,
    );

    const grossSeconds = session.totalSeconds || 0;
    const breakSeconds = session.totalBreakSeconds || 0;
    const workSeconds = Math.max(0, grossSeconds - breakSeconds);

    const entry = await prisma.timesheetEntry.upsert({
      where: { attendanceId: session.id },
      update: {
        workSeconds,
        breakSeconds,
        overtimeSeconds: session.overtimeSeconds || 0,
        status: "APPROVED",
        entryDate: sessionDate,
      },
      create: {
        tenantId,
        containerId: container.id,
        membershipId: session.membershipId,
        userId: session.userId,
        attendanceId: session.id,
        shiftId: session.shiftId || null,
        entryDate: sessionDate,
        workSeconds,
        breakSeconds,
        overtimeSeconds: session.overtimeSeconds || 0,
        status: "APPROVED",
        isManual: false,
      },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    });

    // Recompute container totals
    await this.calculateContainerTotals(tenantId, container.id);

    return this.mapEntry(entry);
  }

  private mapEntry(record: any): TimesheetEntryProps {
    const staffName = record.user
      ? `${record.user.firstName} ${record.user.lastName}`.trim()
      : undefined;
    const reviewedByName = record.reviewedBy
      ? `${record.reviewedBy.firstName} ${record.reviewedBy.lastName}`.trim()
      : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      containerId: record.containerId,
      membershipId: record.membershipId,
      userId: record.userId,
      attendanceId: record.attendanceId,
      shiftId: record.shiftId,
      entryDate: record.entryDate,
      workSeconds: record.workSeconds,
      breakSeconds: record.breakSeconds,
      overtimeSeconds: record.overtimeSeconds,
      status: record.status as TimesheetEntryStatus,
      isManual: record.isManual,
      notes: record.notes,
      reviewedById: record.reviewedById,
      reviewedAt: record.reviewedAt,
      staffName,
      staffEmail: record.user?.email,
      reviewedByName,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  private mapContainer(record: any): TimesheetContainerProps {
    const entries = (record.entries || []).map((e: any) => this.mapEntry(e));

    // Aggregate staff summaries for management reporting
    const staffMap = new Map<string, StaffContainerSummary>();
    for (const e of entries) {
      let staff = staffMap.get(e.membershipId);
      if (!staff) {
        staff = {
          membershipId: e.membershipId,
          userId: e.userId,
          staffName: e.staffName,
          staffEmail: e.staffEmail,
          totalWorkedSeconds: 0,
          totalWorkedHours: 0,
          totalBreakSeconds: 0,
          totalOvertimeSeconds: 0,
          entriesCount: 0,
        };
        staffMap.set(e.membershipId, staff);
      }
      staff.totalWorkedSeconds += e.workSeconds || 0;
      staff.totalBreakSeconds += e.breakSeconds || 0;
      staff.totalOvertimeSeconds += e.overtimeSeconds || 0;
      staff.entriesCount += 1;
    }

    const staffSummaries = Array.from(staffMap.values()).map((s) => ({
      ...s,
      totalWorkedHours: Number((s.totalWorkedSeconds / 3600).toFixed(2)),
    }));

    return {
      id: record.id,
      tenantId: record.tenantId,
      name: record.name,
      periodStart: record.periodStart,
      periodEnd: record.periodEnd,
      status: record.status as TimesheetContainerStatus,
      isLocked: record.isLocked,
      totalWorkedSeconds: record.totalWorkedSeconds,
      totalWorkedHours: Number(
        ((record.totalWorkedSeconds || 0) / 3600).toFixed(2),
      ),
      totalBreakSeconds: record.totalBreakSeconds,
      totalOvertimeSeconds: record.totalOvertimeSeconds,
      totalEntriesCount: record.totalEntriesCount,
      calculatedAt: record.calculatedAt,
      entries,
      staffSummaries,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
