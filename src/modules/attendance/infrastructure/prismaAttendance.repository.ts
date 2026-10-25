// src/modules/attendance/infrastructure/prismaAttendance.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  AttendanceBreakProps,
  AttendanceClockMethod,
  AttendanceStatus,
  PaginatedAttendanceProps,
  ShiftAttendanceProps,
} from "../domain/attendance.entity";
import {
  AttendanceFilterInput,
  AttendanceRepository,
  CreateAttendanceInput,
  UpdateAttendanceInput,
} from "../domain/attendance.repository";

export class PrismaAttendanceRepository implements AttendanceRepository {
  private readonly attendanceInclude = {
    user: { select: { firstName: true, lastName: true, email: true } },
    membership: { select: { id: true, status: true } },
    department: { select: { name: true } },
    location: { select: { name: true } },
    shiftTemplate: { select: { name: true } },
    shift: { select: { shiftType: true, startsAt: true, endsAt: true } },
    eodReports: { orderBy: { createdAt: "desc" } },
    events: { orderBy: { timestamp: "asc" } },
    breaks: { orderBy: { startedAt: "desc" } },
  } as const;

  async findAttendances(
    filter: AttendanceFilterInput,
  ): Promise<PaginatedAttendanceProps> {
    const page = Math.max(1, filter.page || 1);
    const pageSize = Math.min(100, Math.max(1, filter.pageSize || 20));
    const skip = (page - 1) * pageSize;

    const where: any = {
      tenantId: filter.tenantId,
      deletedAt: null,
    };

    if (filter.shiftId) where.shiftId = filter.shiftId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.membershipId) where.membershipId = filter.membershipId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.status) where.status = filter.status;
    if (filter.isExtraShift !== undefined)
      where.isExtraShift = filter.isExtraShift;

    if (filter.shiftDate) where.shiftDate = new Date(filter.shiftDate);
    if (filter.startDate || filter.endDate) {
      where.shiftDate = {};
      if (filter.startDate) where.shiftDate.gte = new Date(filter.startDate);
      if (filter.endDate) where.shiftDate.lte = new Date(filter.endDate);
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { notes: { contains: q } },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const [total, records] = await Promise.all([
      prisma.shiftAttendance.count({ where }),
      prisma.shiftAttendance.findMany({
        where,
        include: this.attendanceInclude,
        orderBy: { clockInTime: "desc" },
        skip,
        take: pageSize,
      }),
    ]);

    return {
      items: records.map((r) => this.mapAttendance(r)),
      total,
      page,
      pageSize,
    };
  }

  async findAttendanceList(
    filter: AttendanceFilterInput,
  ): Promise<ShiftAttendanceProps[]> {
    const where: any = {
      tenantId: filter.tenantId,
      deletedAt: null,
    };

    if (filter.shiftId) where.shiftId = filter.shiftId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.membershipId) where.membershipId = filter.membershipId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.status) where.status = filter.status;
    if (filter.isExtraShift !== undefined)
      where.isExtraShift = filter.isExtraShift;

    if (filter.shiftDate) where.shiftDate = new Date(filter.shiftDate);
    if (filter.startDate || filter.endDate) {
      where.shiftDate = {};
      if (filter.startDate) where.shiftDate.gte = new Date(filter.startDate);
      if (filter.endDate) where.shiftDate.lte = new Date(filter.endDate);
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { notes: { contains: q } },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const records = await prisma.shiftAttendance.findMany({
      where,
      include: this.attendanceInclude,
      orderBy: { clockInTime: "desc" },
    });

    return records.map((r) => this.mapAttendance(r));
  }

  async findAttendanceById(
    tenantId: string,
    id: string,
  ): Promise<ShiftAttendanceProps | null> {
    const record = await prisma.shiftAttendance.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.attendanceInclude,
    });
    return record ? this.mapAttendance(record) : null;
  }

  async findActiveAttendanceByUserId(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null> {
    const record = await prisma.shiftAttendance.findFirst({
      where: {
        tenantId,
        userId,
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
      },
      include: this.attendanceInclude,
      orderBy: { clockInTime: "desc" },
    });
    return record ? this.mapAttendance(record) : null;
  }

  async findExpiredClockedInAttendances(
    tenantId?: string,
  ): Promise<ShiftAttendanceProps[]> {
    const now = new Date();
    const cutoff = new Date(now.getTime() - 14 * 60 * 60 * 1000); // 14 hours ago

    const records = await prisma.shiftAttendance.findMany({
      where: {
        ...(tenantId ? { tenantId } : {}),
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
        OR: [
          { shift: { endsAt: { lt: now } } },
          { clockInTime: { lt: cutoff } },
        ],
      },
      include: this.attendanceInclude,
    });

    return records.map((r) => this.mapAttendance(r));
  }

  async createAttendance(
    data: CreateAttendanceInput,
  ): Promise<ShiftAttendanceProps> {
    let membershipId = data.membershipId;
    let staffProfileId = data.staffProfileId;

    if (!membershipId) {
      const membership = await prisma.membership.findFirst({
        where: {
          tenantId: data.tenantId,
          userId: data.userId,
          status: "ACTIVE",
        },
        include: { staffProfile: true },
      });
      membershipId = membership?.id;
      staffProfileId = staffProfileId || membership?.staffProfile?.id || null;
    }

    if (!membershipId) {
      throw new Error(`Active membership not found for user ${data.userId}`);
    }

    const clockInTime = data.clockInTime || new Date();

    // Check if shift has an existing attendance session that can be resumed
    if (data.shiftId) {
      const existingForShift = await prisma.shiftAttendance.findFirst({
        where: {
          tenantId: data.tenantId,
          userId: data.userId,
          shiftId: data.shiftId,
          deletedAt: null,
        },
        include: {
          shift: true,
          eodReports: { orderBy: { createdAt: "desc" } },
        },
        orderBy: { clockInTime: "desc" },
      });

      if (existingForShift) {
        if (
          existingForShift.status === "CLOCKED_IN" ||
          existingForShift.status === "ON_BREAK"
        ) {
          return this.mapAttendance(existingForShift);
        }

        // Accidental clock-out recovery:
        // If the shift has not ended yet (or is within 2 hours of scheduled end time for handover,
        // or shift date is today), and has not been locked in a submitted timesheet or approved by supervisor:
        // seamlessly resume the existing session!
        const now = new Date();
        const shift = existingForShift.shift;
        const shiftHasNotFinished = shift
          ? now.getTime() <= shift.endsAt.getTime() + 2 * 60 * 60 * 1000
          : existingForShift.shiftDate.toISOString().slice(0, 10) ===
            now.toISOString().slice(0, 10);

        const latestEod = existingForShift.eodReports?.[0];
        const isEodApproved = latestEod?.reviewStatus === "APPROVED";
        const isLockedInTimesheet = Boolean(existingForShift.timesheetId);

        if (shiftHasNotFinished && !isLockedInTimesheet && !isEodApproved) {
          return this.reopenAttendance(
            data.tenantId,
            existingForShift.id,
            data.userId,
          );
        }

        if (isLockedInTimesheet) {
          throw new Error(
            "An attendance session for this shift is locked in a submitted timesheet.",
          );
        }

        if (isEodApproved) {
          throw new Error(
            "An attendance session has been completed and its End-of-Day handover report was already approved by a supervisor.",
          );
        }

        throw new Error(
          "The scheduled duty hours for this shift entry have already concluded. Attendance can no longer be resumed.",
        );
      }
    } else {
      // Unscheduled clock-in: if user recently clocked out within the last 45 minutes today, resume session
      const existingToday = await prisma.shiftAttendance.findFirst({
        where: {
          tenantId: data.tenantId,
          userId: data.userId,
          shiftDate: new Date(data.shiftDate),
          deletedAt: null,
          status: { in: ["CLOCKED_OUT", "AUTO_CLOCKED_OUT"] },
          timesheetId: null,
        },
        include: {
          shift: true,
          eodReports: { orderBy: { createdAt: "desc" } },
        },
        orderBy: { clockOutTime: "desc" },
      });

      if (existingToday && existingToday.clockOutTime) {
        const diffMinutes =
          (new Date().getTime() - existingToday.clockOutTime.getTime()) /
          (1000 * 60);
        const latestEod = existingToday.eodReports?.[0];
        const isEodApproved = latestEod?.reviewStatus === "APPROVED";

        if (diffMinutes <= 45 && !isEodApproved) {
          return this.reopenAttendance(
            data.tenantId,
            existingToday.id,
            data.userId,
          );
        }
      }
    }

    // Check if shift has lateness
    let lateSeconds = 0;
    if (data.shiftId) {
      const shift = await prisma.shift.findUnique({
        where: { id: data.shiftId },
      });
      if (shift && clockInTime > shift.startsAt) {
        lateSeconds = Math.floor(
          (clockInTime.getTime() - shift.startsAt.getTime()) / 1000,
        );
      }
    }

    const record = await prisma.$transaction(async (tx) => {
      const created = await tx.shiftAttendance.create({
        data: {
          tenantId: data.tenantId,
          userId: data.userId,
          membershipId,
          staffProfileId: staffProfileId || null,
          shiftId: data.shiftId || null,
          shiftTemplateId: data.shiftTemplateId || null,
          locationId: data.locationId || null,
          departmentId: data.departmentId || null,
          clockInTime,
          clockInMethod: data.clockInMethod || "WEB",
          status: data.status || "CLOCKED_IN",
          activeKey: membershipId, // Guards one active session per membership
          isExtraShift: data.isExtraShift || false,
          shiftDate: new Date(data.shiftDate),
          totalBreakSeconds: 0,
          lateSeconds,
          earlyDepartureSeconds: 0,
          overtimeSeconds: 0,
          notes: data.notes || null,
          ipAddress: data.ipAddress || null,
          deviceInfo: data.deviceInfo || null,
        },
      });

      await tx.attendanceEvent.create({
        data: {
          tenantId: data.tenantId,
          attendanceId: created.id,
          userId: data.userId,
          eventType: "CLOCK_IN",
          ipAddress: data.ipAddress || null,
          deviceInfo: data.deviceInfo || null,
        },
      });

      return tx.shiftAttendance.findUnique({
        where: { id: created.id },
        include: this.attendanceInclude,
      });
    });

    return this.mapAttendance(record!);
  }

  async updateAttendance(
    tenantId: string,
    id: string,
    data: UpdateAttendanceInput,
  ): Promise<ShiftAttendanceProps> {
    const updateData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined),
    );

    const result = await prisma.shiftAttendance.updateMany({
      where: { tenantId, id, deletedAt: null },
      data: updateData,
    });

    if (!result.count) throw new Error("Attendance record not found");

    if (data.status === "CLOCKED_OUT" || data.status === "AUTO_CLOCKED_OUT") {
      const existing = await prisma.shiftAttendance.findUnique({ where: { id } });
      if (existing) {
        await prisma.attendanceEvent.create({
          data: {
            tenantId,
            attendanceId: id,
            userId: existing.userId,
            eventType: data.status === "AUTO_CLOCKED_OUT" ? "AUTO_CLOCK_OUT" : "CLOCK_OUT",
            reason: data.notes || null,
          },
        });
      }
    }

    return (await this.findAttendanceById(tenantId, id))!;
  }

  async deleteAttendance(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftAttendance.updateMany({
      where: { tenantId, id },
      data: { deletedAt: new Date(), activeKey: null },
    });
    return true;
  }

  async startAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
    reason?: string,
  ): Promise<ShiftAttendanceProps> {
    const startedAt = new Date();

    await prisma.$transaction(async (tx) => {
      // Ensure attendance exists and is CLOCKED_IN
      const attendance = await tx.shiftAttendance.findFirst({
        where: { tenantId, id: attendanceId, userId, deletedAt: null },
      });
      if (!attendance) throw new Error("Attendance session not found");
      if (attendance.status === "ON_BREAK")
        throw new Error("A break is already active on this session");
      if (attendance.status !== "CLOCKED_IN")
        throw new Error("Attendance session is not currently active");

      // Create break with openKey to enforce at most one open break
      await tx.shiftAttendanceBreak.create({
        data: {
          tenantId,
          attendanceId,
          userId,
          startedAt,
          openKey: attendanceId,
          reason: reason || null,
        },
      });

      await tx.shiftAttendance.update({
        where: { id: attendanceId },
        data: { status: "ON_BREAK" },
      });

      await tx.attendanceEvent.create({
        data: {
          tenantId,
          attendanceId,
          userId,
          eventType: "BREAK_START",
          reason: reason || null,
        },
      });
    });

    return (await this.findAttendanceById(tenantId, attendanceId))!;
  }

  async endAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps> {
    const endedAt = new Date();

    await prisma.$transaction(async (tx) => {
      const openBreak = await tx.shiftAttendanceBreak.findFirst({
        where: { tenantId, attendanceId, userId, endedAt: null },
        orderBy: { startedAt: "desc" },
      });

      if (!openBreak) throw new Error("No active open break found to end");

      const durationSeconds = Math.max(
        1,
        Math.floor((endedAt.getTime() - openBreak.startedAt.getTime()) / 1000),
      );

      await tx.shiftAttendanceBreak.update({
        where: { id: openBreak.id },
        data: {
          endedAt,
          durationSeconds,
          openKey: null,
        },
      });

      await tx.shiftAttendance.update({
        where: { id: attendanceId },
        data: {
          status: "CLOCKED_IN",
          totalBreakSeconds: { increment: durationSeconds },
        },
      });

      await tx.attendanceEvent.create({
        data: {
          tenantId,
          attendanceId,
          userId,
          eventType: "BREAK_END",
        },
      });
    });

    return (await this.findAttendanceById(tenantId, attendanceId))!;
  }

  async reopenAttendance(
    tenantId: string,
    attendanceId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps> {
    const attendance = await prisma.shiftAttendance.findFirst({
      where: { tenantId, id: attendanceId, userId, deletedAt: null },
      include: {
        shift: true,
        eodReports: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!attendance) {
      throw new Error("Attendance session not found");
    }

    if (attendance.timesheetId) {
      throw new Error(
        "Cannot reopen attendance: session is already locked in a submitted or approved timesheet.",
      );
    }

    const latestEod = attendance.eodReports?.[0];
    if (
      latestEod &&
      latestEod.reviewStatus === "APPROVED"
    ) {
      throw new Error(
        "Cannot reopen attendance: End-of-Day handover report has already been approved by a supervisor.",
      );
    }

    // Check if member currently has another active session
    const existingActive = await prisma.shiftAttendance.findFirst({
      where: {
        tenantId,
        membershipId: attendance.membershipId,
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
        id: { not: attendanceId },
      },
    });

    if (existingActive) {
      throw new Error(
        "You already have another active duty session in progress. Please clock out of that session before reopening this one.",
      );
    }

    const now = new Date();
    let interimBreakSeconds = 0;
    if (attendance.clockOutTime) {
      interimBreakSeconds = Math.max(
        0,
        Math.floor((now.getTime() - attendance.clockOutTime.getTime()) / 1000),
      );
    }

    await prisma.$transaction(async (tx) => {
      // If an unreviewed EOD report was submitted on accidental clockout, remove it so author can do proper handover when really finishing
      await tx.shiftEodReport.deleteMany({
        where: {
          tenantId,
          OR: [
            { attendanceId },
            {
              membershipId: attendance.membershipId,
              reportDate: attendance.shiftDate,
            },
          ],
          reviewStatus: { not: "APPROVED" },
        },
      });

      // If there was an interim gap between clockout and resumption, save it as a break so timer resumes from exact stopped point
      if (interimBreakSeconds > 0 && attendance.clockOutTime) {
        await tx.shiftAttendanceBreak.create({
          data: {
            tenantId,
            attendanceId,
            userId,
            startedAt: attendance.clockOutTime,
            endedAt: now,
            durationSeconds: interimBreakSeconds,
            reason: "Interim Clock-out Resumption",
          },
        });
      }

      // If a temporary timesheet entry was synced on clock-out, remove it while session is active again
      await tx.timesheetEntry.deleteMany({
        where: { attendanceId },
      });

      await tx.shiftAttendance.update({
        where: { id: attendanceId },
        data: {
          status: "CLOCKED_IN",
          clockOutTime: null,
          clockOutMethod: null,
          activeKey: attendance.membershipId,
          totalSeconds: null,
          earlyDepartureSeconds: 0,
          totalBreakSeconds: { increment: interimBreakSeconds },
        },
      });

      await tx.attendanceEvent.create({
        data: {
          tenantId,
          attendanceId,
          userId,
          eventType: "CLOCK_IN",
          reason: "Resumed duty session after clock-out",
        },
      });
    });

    return (await this.findAttendanceById(tenantId, attendanceId))!;
  }

  async manualAdjustAttendance(
    tenantId: string,
    attendanceId: string,
    supervisorUserId: string,
    data: {
      clockInTime?: Date;
      clockOutTime?: Date;
      totalBreakSeconds?: number;
      adjustmentReason: string;
      notes?: string;
    },
  ): Promise<ShiftAttendanceProps> {
    const attendance = await prisma.shiftAttendance.findFirst({
      where: { tenantId, id: attendanceId, deletedAt: null },
      include: { shift: true },
    });
    if (!attendance) throw new Error("Attendance record not found");

    if (attendance.timesheetId) {
      throw new Error(
        "Cannot adjust attendance attached to a locked or submitted timesheet",
      );
    }

    const clockIn = data.clockInTime || attendance.clockInTime;
    const clockOut = data.clockOutTime || attendance.clockOutTime;
    const totalBreaks =
      data.totalBreakSeconds !== undefined
        ? data.totalBreakSeconds
        : attendance.totalBreakSeconds;

    let totalSeconds = attendance.totalSeconds;
    let lateSeconds = attendance.lateSeconds;
    let earlyDepartureSeconds = attendance.earlyDepartureSeconds;
    let overtimeSeconds = attendance.overtimeSeconds;

    if (clockOut) {
      totalSeconds = Math.max(
        0,
        Math.floor((clockOut.getTime() - clockIn.getTime()) / 1000) -
          totalBreaks,
      );

      if (attendance.shift) {
        if (clockIn > attendance.shift.startsAt) {
          lateSeconds = Math.floor(
            (clockIn.getTime() - attendance.shift.startsAt.getTime()) / 1000,
          );
        } else {
          lateSeconds = 0;
        }

        if (clockOut < attendance.shift.endsAt) {
          earlyDepartureSeconds = Math.floor(
            (attendance.shift.endsAt.getTime() - clockOut.getTime()) / 1000,
          );
        } else {
          earlyDepartureSeconds = 0;
        }

        if (clockOut > attendance.shift.endsAt) {
          overtimeSeconds = Math.floor(
            (clockOut.getTime() - attendance.shift.endsAt.getTime()) / 1000,
          );
        } else {
          overtimeSeconds = 0;
        }
      }
    }

    const updated = await prisma.shiftAttendance.update({
      where: { id: attendanceId },
      data: {
        clockInTime: clockIn,
        clockOutTime: clockOut,
        totalBreakSeconds: totalBreaks,
        totalSeconds,
        lateSeconds,
        earlyDepartureSeconds,
        overtimeSeconds,
        adjustedById: supervisorUserId,
        adjustmentReason: data.adjustmentReason,
        clockInMethod: "MANUAL",
        clockOutMethod: clockOut ? "MANUAL" : attendance.clockOutMethod,
        notes: data.notes !== undefined ? data.notes : attendance.notes,
      },
      include: this.attendanceInclude,
    });

    return this.mapAttendance(updated);
  }

  async findAttendanceEvents(
    tenantId: string,
    attendanceId: string,
  ): Promise<import("../domain/attendance.entity").AttendanceEventProps[]> {
    const events = await prisma.attendanceEvent.findMany({
      where: { tenantId, attendanceId },
      orderBy: { timestamp: "asc" },
    });

    return events.map((ev) => ({
      id: ev.id,
      tenantId: ev.tenantId,
      attendanceId: ev.attendanceId,
      userId: ev.userId,
      eventType: ev.eventType,
      timestamp: ev.timestamp,
      reason: ev.reason,
      ipAddress: ev.ipAddress,
      deviceInfo: ev.deviceInfo,
      metadata: ev.metadata,
      createdAt: ev.createdAt,
    }));
  }

  private mapAttendance(record: any): ShiftAttendanceProps {
    const staffName = record.user
      ? `${record.user.firstName} ${record.user.lastName}`.trim()
      : undefined;

    const openBreak = (record.breaks || []).find((b: any) => !b.endedAt);
    const breakStartedAt = openBreak
      ? openBreak.startedAt
      : record.status === "ON_BREAK"
        ? record.updatedAt
        : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      shiftId: record.shiftId,
      userId: record.userId,
      membershipId: record.membershipId,
      staffProfileId: record.staffProfileId,
      shiftTemplateId: record.shiftTemplateId,
      locationId: record.locationId,
      departmentId: record.departmentId,
      timesheetId: record.timesheetId,
      clockInTime: record.clockInTime,
      clockOutTime: record.clockOutTime,
      clockInMethod: record.clockInMethod as AttendanceClockMethod,
      clockOutMethod: record.clockOutMethod as
        | AttendanceClockMethod
        | null
        | undefined,
      status: record.status as AttendanceStatus,
      activeKey: record.activeKey,
      isExtraShift: record.isExtraShift,
      shiftDate: record.shiftDate,
      totalSeconds: record.totalSeconds,
      totalBreakSeconds: record.totalBreakSeconds || 0,
      overtimeSeconds: record.overtimeSeconds || 0,
      lateSeconds: record.lateSeconds || 0,
      earlyDepartureSeconds: record.earlyDepartureSeconds || 0,
      adjustedById: record.adjustedById,
      adjustmentReason: record.adjustmentReason,
      notes: record.notes,
      ipAddress: record.ipAddress,
      deviceInfo: record.deviceInfo,
      staffName,
      staffEmail: record.user?.email,
      departmentName: record.department?.name,
      locationName: record.location?.name,
      shiftTemplateName: record.shiftTemplate?.name,
      shiftType: record.shift?.shiftType,
      shiftStartsAt: record.shift?.startsAt,
      shiftEndsAt: record.shift?.endsAt,
      breakStartedAt,
      breaks: (record.breaks || []).map((b: any) => ({
        id: b.id,
        tenantId: b.tenantId,
        attendanceId: b.attendanceId,
        userId: b.userId,
        startedAt: b.startedAt,
        endedAt: b.endedAt,
        durationSeconds: b.durationSeconds,
        openKey: b.openKey,
        reason: b.reason,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
      })),
      events: (record.events || []).map((ev: any) => ({
        id: ev.id,
        tenantId: ev.tenantId,
        attendanceId: ev.attendanceId,
        userId: ev.userId,
        eventType: ev.eventType,
        timestamp: ev.timestamp,
        reason: ev.reason,
        ipAddress: ev.ipAddress,
        deviceInfo: ev.deviceInfo,
        metadata: ev.metadata,
        createdAt: ev.createdAt,
      })),
      eodReport: record.eodReports?.[0] || undefined,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      deletedAt: record.deletedAt,
    };
  }
}
