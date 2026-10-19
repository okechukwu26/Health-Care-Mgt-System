// src/modules/attendance/attendance.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaAttendanceRepository } from "./infrastructure/prismaAttendance.repository";
import { AttendanceUseCases } from "./application/attendance.usecases";
import { AttendanceFilterInput } from "./domain/attendance.repository";
import { AttendanceStatus } from "./domain/attendance.entity";
import { attendanceBroadcaster } from "./infrastructure/attendanceBroadcaster";

const AttendanceRouter = Router();
const attendanceRepository = new PrismaAttendanceRepository();
const attendanceUseCases = new AttendanceUseCases(attendanceRepository);

// GET /api/v1/attendance/stream (SSE real-time event stream)
AttendanceRouter.get(
  "/stream",
  (req: Request, res: Response) => {
    const auth = req.auth as AuthContext;
    if (!auth?.tenantId || !auth?.userId) {
      res.status(401).json({ message: "Unauthorized SSE subscription" });
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });

    const clientId = `${auth.tenantId}:${auth.userId}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
    attendanceBroadcaster.addClient({
      id: clientId,
      tenantId: auth.tenantId,
      userId: auth.userId,
      res,
    });

    req.on("close", () => {
      attendanceBroadcaster.removeClient(clientId);
    });
  },
);

// GET /api/v1/attendance (Paginated logs with filters)
AttendanceRouter.get(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: AttendanceFilterInput = {
        tenantId: auth.tenantId,
        page,
        pageSize,
      };

      if (req.query.shiftId) filter.shiftId = String(req.query.shiftId);
      if (req.query.userId) filter.userId = String(req.query.userId);
      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);
      if (req.query.status)
        filter.status = String(req.query.status) as AttendanceStatus;
      if (req.query.isExtraShift !== undefined) {
        filter.isExtraShift = req.query.isExtraShift === "true";
      }
      if (req.query.shiftDate) filter.shiftDate = String(req.query.shiftDate);
      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.search) filter.search = String(req.query.search);

      const result = await attendanceUseCases.getAttendances(
        auth.tenantId,
        filter,
      );
      successHandler(res, {
        data: result,
        message: "Attendance logs retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/attendance/my-attendance (Paginated personal attendance logs)
AttendanceRouter.get(
  "/my-attendance",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: Omit<AttendanceFilterInput, "tenantId" | "userId"> = {
        page,
        pageSize,
      };

      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.status)
        filter.status = String(req.query.status) as AttendanceStatus;
      if (req.query.search) filter.search = String(req.query.search);
      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);

      const result = await attendanceUseCases.getMyAttendance(
        auth.tenantId,
        auth.userId,
        filter,
      );

      successHandler(res, {
        data: result,
        message: "My attendance logs retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/attendance/active
AttendanceRouter.get(
  "/active",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const active = await attendanceUseCases.getMyActiveAttendance(
        auth.tenantId,
        auth.userId,
      );
      successHandler(res, {
        data: active,
        message: active
          ? "Active attendance session found"
          : "No active clocked-in session",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/clock-in
AttendanceRouter.post(
  "/clock-in",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const ipAddress =
        req.ip || (req.headers["x-forwarded-for"] as string) || undefined;
      const deviceInfo = (req.headers["user-agent"] as string) || undefined;

      const attendance = await attendanceUseCases.clockIn(
        auth.tenantId,
        auth.userId,
        {
          ...req.body,
          ipAddress,
          deviceInfo,
        },
      );

      attendanceBroadcaster.broadcast({
        action: "CLOCK_IN",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: attendance.id,
        timestamp: new Date().toISOString(),
        data: attendance,
      });

      successHandler(res, {
        data: attendance,
        message: attendance.isExtraShift
          ? "Clocked in for extra shift duty successfully"
          : "Clocked in for shift duty successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/clock-out
AttendanceRouter.post(
  "/clock-out",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const attendance = await attendanceUseCases.clockOut(
        auth.tenantId,
        auth.userId,
        req.body,
      );

      attendanceBroadcaster.broadcast({
        action: "CLOCK_OUT",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: attendance.id,
        timestamp: new Date().toISOString(),
        data: attendance,
      });

      successHandler(res, {
        data: attendance,
        message:
          "Clocked out successfully. Please complete your End of Day report.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/:id/breaks/start
AttendanceRouter.post(
  "/:id/breaks/start",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const attendance = await attendanceUseCases.startAttendanceBreak(
        auth.tenantId,
        auth.userId,
        String(req.params.id),
        req.body.reason,
      );

      attendanceBroadcaster.broadcast({
        action: "BREAK_START",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: attendance.id,
        timestamp: new Date().toISOString(),
        data: attendance,
      });

      successHandler(res, {
        data: attendance,
        message: "Break started. Your shift timer is paused.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/:id/breaks/end
AttendanceRouter.post(
  "/:id/breaks/end",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const attendance = await attendanceUseCases.endAttendanceBreak(
        auth.tenantId,
        auth.userId,
        String(req.params.id),
      );

      attendanceBroadcaster.broadcast({
        action: "BREAK_END",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: attendance.id,
        timestamp: new Date().toISOString(),
        data: attendance,
      });

      successHandler(res, {
        data: attendance,
        message:
          "Break ended and recorded in seconds. Live shift timer resumed.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/:id/reopen (Accidental clock-out reopen/resume)
AttendanceRouter.post(
  "/:id/reopen",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const attendance = await attendanceUseCases.reopenAttendance(
        auth.tenantId,
        auth.userId,
        String(req.params.id),
      );

      attendanceBroadcaster.broadcast({
        action: "REOPEN",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: attendance.id,
        timestamp: new Date().toISOString(),
        data: attendance,
      });

      successHandler(res, {
        data: attendance,
        message: "Shift attendance session reopened successfully. You are now clocked in.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/attendance/auto-clock-out
AttendanceRouter.post(
  "/auto-clock-out",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const result = await attendanceUseCases.autoClockOutExpiredAttendances(
        auth.tenantId,
      );

      attendanceBroadcaster.broadcast({
        action: "AUTO_CLOCK_OUT",
        tenantId: auth.tenantId,
        userId: auth.userId,
        timestamp: new Date().toISOString(),
        data: result,
      });

      successHandler(res, {
        data: result,
        message: `System auto-clocked out ${result.autoClockedOutCount} expired shifts.`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/attendance/:id/adjust
AttendanceRouter.patch(
  "/:id/adjust",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const adjusted = await attendanceUseCases.manualAdjustAttendance(
        auth.tenantId,
        auth.userId,
        id,
        {
          clockInTime: req.body.clockInTime
            ? new Date(req.body.clockInTime)
            : undefined,
          clockOutTime: req.body.clockOutTime
            ? new Date(req.body.clockOutTime)
            : undefined,
          totalBreakSeconds:
            req.body.totalBreakSeconds !== undefined
              ? Number(req.body.totalBreakSeconds)
              : undefined,
          adjustmentReason: req.body.adjustmentReason,
          notes: req.body.notes || undefined,
        },
      );

      attendanceBroadcaster.broadcast({
        action: "ADJUSTMENT",
        tenantId: auth.tenantId,
        userId: auth.userId,
        attendanceId: adjusted.id,
        timestamp: new Date().toISOString(),
        data: adjusted,
      });

      successHandler(res, {
        data: adjusted,
        message: "Attendance manually adjusted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/attendance/:id
AttendanceRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const attendance = await attendanceUseCases.getAttendanceById(
        auth.tenantId,
        id,
      );
      successHandler(res, {
        data: attendance,
        message: "Attendance record retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/attendance/:id/events (Event audit log)
AttendanceRouter.get(
  "/:id/events",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const events = await attendanceUseCases.getAttendanceEvents(
        auth.tenantId,
        id,
      );
      successHandler(res, {
        data: events,
        message: "Attendance session events retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { AttendanceRouter, attendanceRepository, attendanceUseCases };
