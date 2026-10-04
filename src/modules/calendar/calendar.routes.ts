// src/modules/calendar/calendar.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { prisma } from "../../shared/kernel/prisma";
import { calendarService } from "./calendar.service";

const CalendarRouter = Router();

// GET /api/v1/calendar/my-calendar (Centralized calendar for a staff member: Shifts + Leave Requests + Personal Events)
CalendarRouter.get(
  "/my-calendar",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const membershipId =
        (req.query.membershipId as string) || auth.membershipId;

      if (!membershipId) {
        throw new Error("Active membership is required");
      }

      // Default date range: current month +/- 1 month if not supplied
      const now = new Date();
      const defaultStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
      const defaultEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 2, 0, 23, 59, 59));

      const startDate = req.query.startDate
        ? new Date(String(req.query.startDate))
        : defaultStart;
      const endDate = req.query.endDate
        ? new Date(String(req.query.endDate))
        : defaultEnd;

      // 1. Fetch Member Shifts
      const shifts = await prisma.shift.findMany({
        where: {
          tenantId: auth.tenantId,
          membershipId,
          shiftDate: {
            gte: startDate,
            lte: endDate,
          },
          deletedAt: null,
        },
        include: {
          shiftTemplate: { select: { name: true, color: true } },
          department: { select: { id: true, name: true } },
          location: { select: { id: true, name: true } },
          attendances: {
            where: { deletedAt: null },
            select: {
              id: true,
              status: true,
              clockInTime: true,
              clockOutTime: true,
              totalSeconds: true,
              totalBreakSeconds: true,
              eodReport: { select: { id: true, reviewStatus: true } },
            },
          },
        },
        orderBy: [{ shiftDate: "asc" }, { startsAt: "asc" }],
      });

      // 2. Fetch Member Leave Requests
      const leaveRequests = await prisma.leaveRequest.findMany({
        where: {
          tenantId: auth.tenantId,
          membershipId,
          deletedAt: null,
          OR: [
            {
              startDate: { gte: startDate, lte: endDate },
            },
            {
              endDate: { gte: startDate, lte: endDate },
            },
            {
              AND: [
                { startDate: { lte: startDate } },
                { endDate: { gte: endDate } },
              ],
            },
          ],
        },
        include: {
          department: { select: { id: true, name: true } },
          location: { select: { id: true, name: true } },
          reviewedBy: {
            select: { firstName: true, lastName: true, email: true },
          },
        },
        orderBy: { startDate: "asc" },
      });

      // 3. Fetch Personal Calendar Events / Appointments
      const events = await prisma.calendarEvent.findMany({
        where: {
          tenantId: auth.tenantId,
          userId: auth.userId,
          startsAt: { gte: startDate, lte: endDate },
          deletedAt: null,
        },
        include: {
          location: { select: { name: true } },
          department: { select: { name: true } },
        },
        orderBy: { startsAt: "asc" },
      });

      // Format shifts for calendar timeline
      const formattedShifts = shifts.map((s) => ({
        id: s.id,
        itemType: "SHIFT" as const,
        title: s.shiftTemplate?.name || `${s.shiftType} Shift`,
        shiftType: s.shiftType,
        status: s.status,
        date: s.shiftDate,
        startsAt: s.startsAt,
        endsAt: s.endsAt,
        role: s.role,
        wardOrLocation: s.wardOrLocation,
        departmentId: s.departmentId,
        departmentName: s.department?.name,
        locationId: s.locationId,
        locationName: s.location?.name,
        color: s.shiftTemplate?.color || "#3B82F6",
        isExtraShift: s.isExtraShift,
        isOpen: s.isOpen,
        attendance: s.attendances?.[0] || null,
      }));

      // Format leaves for calendar timeline
      const formattedLeaves = leaveRequests.map((l) => ({
        id: l.id,
        itemType: "LEAVE" as const,
        title: `${l.leaveType} Leave (${l.status})`,
        leaveType: l.leaveType,
        status: l.status,
        startDate: l.startDate,
        endDate: l.endDate,
        daysCount: l.daysCount,
        reason: l.reason,
        reviewNote: l.reviewNote,
        reviewedByName: l.reviewedBy
          ? `${l.reviewedBy.firstName} ${l.reviewedBy.lastName}`.trim()
          : undefined,
        departmentName: l.department?.name,
        locationName: l.location?.name,
        color:
          l.status === "APPROVED"
            ? "#10B981"
            : l.status === "REJECTED"
              ? "#EF4444"
              : "#F59E0B",
      }));

      // Format general events
      const formattedEvents = events.map((e) => ({
        id: e.id,
        itemType: "EVENT" as const,
        title: e.title,
        eventType: e.eventType,
        description: e.description,
        startsAt: e.startsAt,
        endsAt: e.endsAt,
        durationMinutes: e.durationMinutes,
        locationName: e.locationName || e.location?.name,
        departmentName: e.departmentName || e.department?.name,
        color: "#8B5CF6",
      }));

      const summary = {
        totalShifts: shifts.length,
        scheduledShifts: shifts.filter((s) => s.status === "SCHEDULED").length,
        completedShifts: shifts.filter((s) => s.status === "COMPLETED").length,
        leaveRequestsCount: leaveRequests.length,
        approvedLeaveDays: leaveRequests
          .filter((l) => l.status === "APPROVED")
          .reduce((sum, l) => sum + l.daysCount, 0),
        pendingLeaveDays: leaveRequests
          .filter((l) => l.status === "PENDING")
          .reduce((sum, l) => sum + l.daysCount, 0),
      };

      successHandler(res, {
        data: {
          shifts: formattedShifts,
          leaveRequests: formattedLeaves,
          events: formattedEvents,
          summary,
        },
        message: "Staff member calendar retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/calendar/facility (Tenant/Facility Calendar with location and department filters)
CalendarRouter.get(
  "/facility",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;

      const now = new Date();
      const defaultStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      const defaultEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59));

      const startDate = req.query.startDate
        ? new Date(String(req.query.startDate))
        : defaultStart;
      const endDate = req.query.endDate
        ? new Date(String(req.query.endDate))
        : defaultEnd;

      const whereShifts: any = {
        tenantId: auth.tenantId,
        shiftDate: {
          gte: startDate,
          lte: endDate,
        },
        deletedAt: null,
      };

      const whereLeaves: any = {
        tenantId: auth.tenantId,
        deletedAt: null,
        OR: [
          { startDate: { gte: startDate, lte: endDate } },
          { endDate: { gte: startDate, lte: endDate } },
          {
            AND: [
              { startDate: { lte: startDate } },
              { endDate: { gte: endDate } },
            ],
          },
        ],
      };

      const whereEvents: any = {
        tenantId: auth.tenantId,
        startsAt: { gte: startDate, lte: endDate },
        deletedAt: null,
      };

      if (req.query.locationId && req.query.locationId !== "all") {
        whereShifts.locationId = String(req.query.locationId);
        whereLeaves.locationId = String(req.query.locationId);
        whereEvents.locationId = String(req.query.locationId);
      }

      if (req.query.departmentId && req.query.departmentId !== "all") {
        whereShifts.departmentId = String(req.query.departmentId);
        whereLeaves.departmentId = String(req.query.departmentId);
        whereEvents.departmentId = String(req.query.departmentId);
      }

      if (req.query.shiftType && req.query.shiftType !== "all") {
        whereShifts.shiftType = String(req.query.shiftType);
      }

      if (req.query.status && req.query.status !== "all") {
        whereShifts.status = String(req.query.status);
      }

      if (req.query.leaveStatus && req.query.leaveStatus !== "all") {
        whereLeaves.status = String(req.query.leaveStatus);
      }

      const [shifts, leaves, events] = await Promise.all([
        prisma.shift.findMany({
          where: whereShifts,
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            shiftTemplate: { select: { name: true, color: true } },
            department: { select: { id: true, name: true } },
            location: { select: { id: true, name: true } },
            attendances: {
              where: { deletedAt: null },
              select: {
                id: true,
                status: true,
                clockInTime: true,
                clockOutTime: true,
              },
            },
          },
          orderBy: [{ shiftDate: "asc" }, { startsAt: "asc" }],
        }),
        prisma.leaveRequest.findMany({
          where: whereLeaves,
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            department: { select: { id: true, name: true } },
            location: { select: { id: true, name: true } },
            reviewedBy: { select: { firstName: true, lastName: true } },
          },
          orderBy: { startDate: "asc" },
        }),
        prisma.calendarEvent.findMany({
          where: whereEvents,
          include: {
            user: { select: { firstName: true, lastName: true } },
            department: { select: { name: true } },
            location: { select: { name: true } },
          },
          orderBy: { startsAt: "asc" },
        }),
      ]);

      const formattedShifts = shifts.map((s) => ({
        id: s.id,
        itemType: "SHIFT" as const,
        staffName: s.user ? `${s.user.firstName} ${s.user.lastName}`.trim() : "Staff",
        staffEmail: s.user?.email,
        userId: s.userId,
        membershipId: s.membershipId,
        title: `${s.user ? s.user.firstName : "Staff"} - ${s.shiftTemplate?.name || s.shiftType}`,
        shiftType: s.shiftType,
        status: s.status,
        date: s.shiftDate,
        startsAt: s.startsAt,
        endsAt: s.endsAt,
        role: s.role,
        wardOrLocation: s.wardOrLocation,
        departmentId: s.departmentId,
        departmentName: s.department?.name,
        locationId: s.locationId,
        locationName: s.location?.name,
        color: s.shiftTemplate?.color || "#3B82F6",
        isExtraShift: s.isExtraShift,
        isOpen: s.isOpen,
        attendance: s.attendances?.[0] || null,
      }));

      const formattedLeaves = leaves.map((l) => ({
        id: l.id,
        itemType: "LEAVE" as const,
        staffName: l.user ? `${l.user.firstName} ${l.user.lastName}`.trim() : "Staff",
        staffEmail: l.user?.email,
        userId: l.userId,
        membershipId: l.membershipId,
        title: `${l.user ? l.user.firstName : "Staff"} - ${l.leaveType} Leave`,
        leaveType: l.leaveType,
        status: l.status,
        startDate: l.startDate,
        endDate: l.endDate,
        daysCount: l.daysCount,
        reason: l.reason,
        reviewNote: l.reviewNote,
        departmentId: l.departmentId,
        departmentName: l.department?.name,
        locationId: l.locationId,
        locationName: l.location?.name,
        color:
          l.status === "APPROVED"
            ? "#10B981"
            : l.status === "REJECTED"
              ? "#EF4444"
              : "#F59E0B",
      }));

      const formattedEvents = events.map((e) => ({
        id: e.id,
        itemType: "EVENT" as const,
        title: e.title,
        eventType: e.eventType,
        description: e.description,
        startsAt: e.startsAt,
        endsAt: e.endsAt,
        durationMinutes: e.durationMinutes,
        locationName: e.locationName || e.location?.name,
        departmentName: e.departmentName || e.department?.name,
        color: "#8B5CF6",
      }));

      const summary = {
        totalShifts: shifts.length,
        totalLeaves: leaves.length,
        activeLeavesNow: leaves.filter((l) => l.status === "APPROVED").length,
        totalEvents: events.length,
      };

      successHandler(res, {
        data: {
          shifts: formattedShifts,
          leaveRequests: formattedLeaves,
          events: formattedEvents,
          summary,
        },
        message: "Facility calendar records retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { CalendarRouter, calendarService };
