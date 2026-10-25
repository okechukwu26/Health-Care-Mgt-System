// src/modules/eod/infrastructure/prismaEod.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  EodReviewStatus,
  IncidentProps,
  IncidentSeverity,
  IncidentStatus,
  PaginatedEodProps,
  ShiftEodReportProps,
} from "../domain/eod.entity";
import {
  CreateEodReportInput,
  EodReportFilterInput,
  EodRepository,
  UpdateEodReportInput,
} from "../domain/eod.repository";

export class PrismaEodRepository implements EodRepository {
  private readonly eodInclude = {
    user: { select: { firstName: true, lastName: true, email: true } },
    handoverTo: { select: { firstName: true, lastName: true, email: true } },
    reviewedBy: { select: { firstName: true, lastName: true, email: true } },
    department: { select: { name: true } },
    location: { select: { name: true } },
    attendance: {
      include: {
        breaks: { orderBy: { startedAt: "desc" } },
      },
    },
    shift: {
      select: {
        id: true,
        shiftType: true,
        status: true,
        shiftDate: true,
        startsAt: true,
        endsAt: true,
        role: true,
        wardOrLocation: true,
      },
    },
    incidents: true,
  } as const;

  async findEodReports(
    filter: EodReportFilterInput,
  ): Promise<PaginatedEodProps> {
    const page = Math.max(1, filter.page || 1);
    const pageSize = Math.min(100, Math.max(1, filter.pageSize || 20));
    const skip = (page - 1) * pageSize;

    const where: any = {
      tenantId: filter.tenantId,
    };

    if (filter.shiftId) where.shiftId = filter.shiftId;
    if (filter.attendanceId) where.attendanceId = filter.attendanceId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.handoverToUserId) where.handoverToUserId = filter.handoverToUserId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.reviewStatus) where.reviewStatus = filter.reviewStatus;

    if (filter.startDate || filter.endDate) {
      where.createdAt = {};
      if (filter.startDate) where.createdAt.gte = new Date(filter.startDate);
      if (filter.endDate) where.createdAt.lte = new Date(filter.endDate);
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { summary: { contains: q } },
        { dutiesCompleted: { contains: q } },
        { pendingTasks: { contains: q } },
        { handoverNotes: { contains: q } },
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const [total, records] = await Promise.all([
      prisma.shiftEodReport.count({ where }),
      prisma.shiftEodReport.findMany({
        where,
        include: this.eodInclude,
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
      }),
    ]);

    return {
      items: records.map((r) => this.mapEod(r)),
      total,
      page,
      pageSize,
    };
  }

  async findEodReportList(
    filter: EodReportFilterInput,
  ): Promise<ShiftEodReportProps[]> {
    const where: any = { tenantId: filter.tenantId };
    if (filter.shiftId) where.shiftId = filter.shiftId;
    if (filter.attendanceId) where.attendanceId = filter.attendanceId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.handoverToUserId) where.handoverToUserId = filter.handoverToUserId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.reviewStatus) where.reviewStatus = filter.reviewStatus;

    if (filter.startDate || filter.endDate) {
      where.createdAt = {};
      if (filter.startDate) where.createdAt.gte = new Date(filter.startDate);
      if (filter.endDate) where.createdAt.lte = new Date(filter.endDate);
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { summary: { contains: q } },
        { dutiesCompleted: { contains: q } },
        { pendingTasks: { contains: q } },
        { handoverNotes: { contains: q } },
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const records = await prisma.shiftEodReport.findMany({
      where,
      include: this.eodInclude,
      orderBy: { createdAt: "desc" },
    });

    return records.map((r) => this.mapEod(r));
  }

  async findEodReportById(
    tenantId: string,
    id: string,
  ): Promise<ShiftEodReportProps | null> {
    const record = await prisma.shiftEodReport.findFirst({
      where: { tenantId, id },
      include: this.eodInclude,
    });
    return record ? this.mapEod(record) : null;
  }

  async findEodReportByAttendanceId(
    tenantId: string,
    attendanceId: string,
  ): Promise<ShiftEodReportProps | null> {
    const record = await prisma.shiftEodReport.findFirst({
      where: { tenantId, attendanceId },
      include: this.eodInclude,
    });
    return record ? this.mapEod(record) : null;
  }

  async createEodReport(
    data: CreateEodReportInput,
  ): Promise<ShiftEodReportProps> {

    console.log(data)
    if (!data.summary || data.summary.trim().length < 5) {
      throw new Error(
        "Duty summary is required and must be at least 5 characters.",
      );
    }

    let membershipId = data.membershipId;
    if (!membershipId) {
      const member = await prisma.membership.findFirst({
        where: { tenantId: data.tenantId, userId: data.userId, status: "ACTIVE" },
      });
      membershipId = member?.id;
    }

    if (!membershipId) {
      throw new Error(`Active membership not found for user ${data.userId}`);
    }

    let reportDate: Date;
    if (data.reportDate) {
      reportDate = typeof data.reportDate === "string"
        ? new Date(data.reportDate.slice(0, 10))
        : data.reportDate;
    } else {
      const todayStr = new Date().toISOString().slice(0, 10);
      reportDate = new Date(todayStr);
    }

    // 1. Guard: EOD report is strictly once a day per staff member
    const existingEod = await prisma.shiftEodReport.findUnique({
      where: {
        tenantId_membershipId_reportDate: {
          tenantId: data.tenantId,
          membershipId,
          reportDate,
        },
      },
    });

    if (existingEod) {
      throw new Error(
        "You have already submitted an End of Day report for today. Only one EOD report is permitted per day.",
      );
    }

    // 2. Guard: Cannot submit EOD if any session is still ongoing
    const ongoingSession = await prisma.shiftAttendance.findFirst({
      where: {
        tenantId: data.tenantId,
        membershipId,
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
      },
    });

    if (ongoingSession) {
      throw new Error(
        "Cannot submit End of Day report: You have an active attendance session ongoing. Please clock out of all shifts first.",
      );
    }

    // 3. Guard: Cannot submit EOD if staff still has shifts to clock into today
    const todayShifts = await prisma.shift.findMany({
      where: {
        tenantId: data.tenantId,
        membershipId,
        shiftDate: reportDate,
        status: { in: ["SCHEDULED", "CONFIRMED"] },
        deletedAt: null,
      },
      include: {
        attendance: true,
      },
    });

    const pendingShifts = todayShifts.filter(
      (s) =>
        !s.attendance ||
        !["CLOCKED_OUT", "AUTO_CLOCKED_OUT"].includes(s.attendance.status),
    );

    if (pendingShifts.length > 0) {
      throw new Error(
        `Cannot submit End of Day report: You still have ${pendingShifts.length} scheduled shift(s) today that have not been completed.`,
      );
    }

    const created = await prisma.$transaction(async (tx) => {
      const report = await tx.shiftEodReport.create({
        data: {
          tenantId: data.tenantId,
          membershipId,
          userId: data.userId,
          reportDate,
          attendanceId: data.attendanceId || null,
          shiftId: data.shiftId || (todayShifts[0]?.id ?? null),
          handoverToUserId: data.handoverToUserId || null,
          locationId: data.locationId || (todayShifts[0]?.locationId ?? null),
          departmentId: data.departmentId || (todayShifts[0]?.departmentId ?? null),
          summary: data.summary.trim(),
          dutiesCompleted: data.dutiesCompleted ? data.dutiesCompleted.trim() : null,
          patientsAttendedCount: data.patientsAttendedCount || 0,
          patientHighlights: data.patientHighlights ? data.patientHighlights.trim() : null,
          equipmentOrSupplyIssues: data.equipmentOrSupplyIssues ? data.equipmentOrSupplyIssues.trim() : null,
          pendingTasks: data.pendingTasks ? data.pendingTasks.trim() : null,
          handoverNotes: data.handoverNotes ? data.handoverNotes.trim() : null,
          reviewStatus: "PENDING",
        },
        include: this.eodInclude,
      });

      if (data.incidents && data.incidents.length > 0) {
        for (const inc of data.incidents) {
          await tx.incident.create({
            data: {
              tenantId: data.tenantId,
              eodReportId: report.id,
              attendanceId: data.attendanceId || null,
              shiftId: data.shiftId || null,
              locationId: data.locationId || null,
              departmentId: data.departmentId || null,
              reportedById: data.userId,
              severity: inc.severity,
              status: "OPEN",
              occurredAt: inc.occurredAt || new Date(),
              description: inc.description,
              actionTaken: inc.actionTaken || null,
            },
          });
        }
      }

      return report;
    });

    return (await this.findEodReportById(data.tenantId, created.id))!;
  }

  async updateEodReport(
    tenantId: string,
    id: string,
    data: UpdateEodReportInput,
  ): Promise<ShiftEodReportProps> {
    const report = await prisma.shiftEodReport.findFirst({
      where: { tenantId, id },
    });
    if (!report) throw new Error("EOD report not found");

    if (report.reviewStatus === "APPROVED") {
      throw new Error(
        "Cannot edit an End of Day report that has already been approved by a supervisor.",
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.shiftEodReport.update({
        where: { id },
        data: {
          ...(data.summary !== undefined ? { summary: data.summary } : {}),
          ...(data.dutiesCompleted !== undefined
            ? { dutiesCompleted: data.dutiesCompleted }
            : {}),
          ...(data.patientsAttendedCount !== undefined
            ? { patientsAttendedCount: data.patientsAttendedCount }
            : {}),
          ...(data.patientHighlights !== undefined
            ? { patientHighlights: data.patientHighlights }
            : {}),
          ...(data.equipmentOrSupplyIssues !== undefined
            ? { equipmentOrSupplyIssues: data.equipmentOrSupplyIssues }
            : {}),
          ...(data.pendingTasks !== undefined
            ? { pendingTasks: data.pendingTasks }
            : {}),
          ...(data.handoverNotes !== undefined
            ? { handoverNotes: data.handoverNotes }
            : {}),
          ...(data.handoverToUserId !== undefined
            ? { handoverToUserId: data.handoverToUserId }
            : {}),
          ...(data.locationId !== undefined
            ? { locationId: data.locationId }
            : {}),
          ...(data.departmentId !== undefined
            ? { departmentId: data.departmentId }
            : {}),
          // Resets review fields on author edit
          reviewStatus: "PENDING",
          reviewedById: null,
          reviewedAt: null,
        },
      });

      if (data.incidents && data.incidents.length > 0) {
        for (const inc of data.incidents) {
          await tx.incident.create({
            data: {
              tenantId,
              eodReportId: id,
              attendanceId: report.attendanceId,
              shiftId: report.shiftId,
              locationId: data.locationId || report.locationId,
              departmentId: data.departmentId || report.departmentId,
              reportedById: report.userId,
              severity: inc.severity,
              status: "OPEN",
              occurredAt: inc.occurredAt || new Date(),
              description: inc.description,
              actionTaken: inc.actionTaken || null,
            },
          });
        }
      }
    });

    return (await this.findEodReportById(tenantId, id))!;
  }

  async reviewEodReport(
    tenantId: string,
    id: string,
    supervisorUserId: string,
    status: "APPROVED" | "CHANGES_REQUESTED",
    supervisorFeedback?: string,
  ): Promise<ShiftEodReportProps> {
    const report = await prisma.shiftEodReport.findFirst({
      where: { tenantId, id },
    });
    if (!report) throw new Error("EOD report not found");

    if (report.userId === supervisorUserId) {
      throw new Error("You cannot review your own End of Day report");
    }

    const updated = await prisma.shiftEodReport.update({
      where: { id },
      data: {
        reviewStatus: status,
        reviewedById: supervisorUserId,
        reviewedAt: new Date(),
        supervisorFeedback: supervisorFeedback || null,
      },
      include: this.eodInclude,
    });

    return this.mapEod(updated);
  }

  async deleteEodReport(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftEodReport.delete({
      where: { id },
    });
    return true;
  }

  async canSubmitEod(
    tenantId: string,
    userId: string,
    date?: string | Date,
  ): Promise<{
    canSubmit: boolean;
    reason?: string;
    hasActiveSession: boolean;
    hasPendingShifts: boolean;
    alreadySubmitted: boolean;
  }> {
    const member = await prisma.membership.findFirst({
      where: { tenantId, userId, status: "ACTIVE" },
    });

    if (!member) {
      return {
        canSubmit: false,
        reason: "Active membership not found in this organization.",
        hasActiveSession: false,
        hasPendingShifts: false,
        alreadySubmitted: false,
      };
    }

    const membershipId = member.id;

    let reportDate: Date;
    if (date) {
      reportDate =
        typeof date === "string" ? new Date(date.slice(0, 10)) : date;
    } else {
      const todayStr = new Date().toISOString().slice(0, 10);
      reportDate = new Date(todayStr);
    }

    // 1. Guard: Already submitted EOD today
    const existingEod = await prisma.shiftEodReport.findUnique({
      where: {
        tenantId_membershipId_reportDate: {
          tenantId,
          membershipId,
          reportDate,
        },
      },
    });

    if (existingEod) {
      return {
        canSubmit: false,
        reason:
          "You have already submitted an End of Day report for today. Only one EOD report is permitted per day.",
        hasActiveSession: false,
        hasPendingShifts: false,
        alreadySubmitted: true,
      };
    }

    // 2. Guard: Active attendance session ongoing
    const ongoingSession = await prisma.shiftAttendance.findFirst({
      where: {
        tenantId,
        membershipId,
        status: { in: ["CLOCKED_IN", "ON_BREAK"] },
        deletedAt: null,
      },
    });

    if (ongoingSession) {
      return {
        canSubmit: false,
        reason:
          "You have an active attendance session ongoing. Please clock out of your shift before submitting EOD.",
        hasActiveSession: true,
        hasPendingShifts: false,
        alreadySubmitted: false,
      };
    }

    // 3. Guard: Scheduled shifts remaining today not completed
    const todayShifts = await prisma.shift.findMany({
      where: {
        tenantId,
        membershipId,
        shiftDate: reportDate,
        status: { in: ["SCHEDULED", "CONFIRMED"] },
        deletedAt: null,
      },
      include: {
        attendance: true,
      },
    });

    const pendingShifts = todayShifts.filter(
      (s) =>
        !s.attendance ||
        !["CLOCKED_OUT", "AUTO_CLOCKED_OUT"].includes(s.attendance.status),
    );

    if (pendingShifts.length > 0) {
      return {
        canSubmit: false,
        reason: `You still have ${pendingShifts.length} scheduled shift(s) today that have not been completed.`,
        hasActiveSession: false,
        hasPendingShifts: true,
        alreadySubmitted: false,
      };
    }

    return {
      canSubmit: true,
      hasActiveSession: false,
      hasPendingShifts: false,
      alreadySubmitted: false,
    };
  }

  private mapEod(record: any): ShiftEodReportProps {
    const authorName = record.user
      ? `${record.user.firstName} ${record.user.lastName}`.trim()
      : undefined;
    const handoverToName = record.handoverTo
      ? `${record.handoverTo.firstName} ${record.handoverTo.lastName}`.trim()
      : undefined;
    const reviewedByName = record.reviewedBy
      ? `${record.reviewedBy.firstName} ${record.reviewedBy.lastName}`.trim()
      : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      attendanceId: record.attendanceId,
      shiftId: record.shiftId,
      userId: record.userId,
      handoverToUserId: record.handoverToUserId,
      locationId: record.locationId,
      departmentId: record.departmentId,
      summary: record.summary,
      dutiesCompleted: record.dutiesCompleted,
      patientsAttendedCount: record.patientsAttendedCount,
      patientHighlights: record.patientHighlights,
      equipmentOrSupplyIssues: record.equipmentOrSupplyIssues,
      pendingTasks: record.pendingTasks,
      handoverNotes: record.handoverNotes,
      reviewStatus: record.reviewStatus as EodReviewStatus,
      reviewedById: record.reviewedById,
      reviewedAt: record.reviewedAt,
      supervisorFeedback: record.supervisorFeedback,
      authorName,
      authorEmail: record.user?.email,
      handoverToName,
      reviewedByName,
      departmentName: record.department?.name,
      locationName: record.location?.name,
      shiftDate: record.shift?.shiftDate,
      shiftType: record.shift?.shiftType,
      clockInTime: record.attendance?.clockInTime,
      clockOutTime: record.attendance?.clockOutTime,
      incidents: (record.incidents || []).map((inc: any) => ({
        id: inc.id,
        tenantId: inc.tenantId,
        shiftId: inc.shiftId,
        attendanceId: inc.attendanceId,
        eodReportId: inc.eodReportId,
        locationId: inc.locationId,
        departmentId: inc.departmentId,
        reportedById: inc.reportedById,
        assigneeId: inc.assigneeId,
        severity: inc.severity as IncidentSeverity,
        status: inc.status as IncidentStatus,
        occurredAt: inc.occurredAt,
        description: inc.description,
        actionTaken: inc.actionTaken,
        resolution: inc.resolution,
        resolvedAt: inc.resolvedAt,
        createdAt: inc.createdAt,
        updatedAt: inc.updatedAt,
      })),
      attendance: record.attendance,
      shift: record.shift,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
