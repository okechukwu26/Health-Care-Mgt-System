// src/modules/rota/rota.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaRotaRepository } from "./infrastructure/prismaRota.repository";
import { RotaUseCases } from "./application/rota.usecases";
import { ShiftFilterInput } from "./domain/rota.repository";
import { ShiftStatus, ShiftType } from "./domain/rota.entity";
import { RotaEmailService } from "./application/rotaEmail.service";

const RotaRouter = Router();
const rotaRepository = new PrismaRotaRepository();
const rotaUseCases = new RotaUseCases(rotaRepository, new RotaEmailService());

/**
 * @openapi
 * /api/v1/rota/shift-templates/presets:
 *   get:
 *     summary: Retrieve default shift template presets (Morning, Afternoon, Night, On-Call)
 *     tags: [Rota]
 */
RotaRouter.get("/shift-templates/presets", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const presets = rotaUseCases.getPresetShiftTemplates();
    successHandler(res, {
      data: presets,
      message: "Default shift template presets retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shift-templates:
 *   get:
 *     summary: Retrieve facility time-specific shift definitions
 *     tags: [Rota]
 */
RotaRouter.get("/shift-templates", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: any = {};
    if (req.query.departmentId) filter.departmentId = String(req.query.departmentId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.shiftType) filter.shiftType = String(req.query.shiftType) as ShiftType;
    if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === "true";
    if (req.query.search) filter.search = String(req.query.search);

    const templates = await rotaUseCases.getShiftTemplates(auth.tenantId, filter);
    successHandler(res, {
      data: templates,
      message: "Shift definitions retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shift-templates/:id:
 *   get:
 *     summary: Retrieve a single shift definition
 *     tags: [Rota]
 */
RotaRouter.get("/shift-templates/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const template = await rotaUseCases.getShiftTemplateById(auth.tenantId, id);
    successHandler(res, {
      data: template,
      message: "Shift definition retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shift-templates:
 *   post:
 *     summary: Create a new time-specific shift definition
 *     tags: [Rota]
 */
RotaRouter.post("/shift-templates", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const created = await rotaUseCases.createShiftTemplate(auth.tenantId, req.body);
    successHandler(res, {
      data: created,
      message: `Shift definition "${created.name}" created successfully`,
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shift-templates/:id:
 *   patch:
 *     summary: Update an existing shift definition
 *     tags: [Rota]
 */
RotaRouter.patch("/shift-templates/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const updated = await rotaUseCases.updateShiftTemplate(auth.tenantId, id, req.body);
    successHandler(res, {
      data: updated,
      message: "Shift definition updated successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shift-templates/:id:
 *   delete:
 *     summary: Remove/archive a shift definition
 *     tags: [Rota]
 */
RotaRouter.delete("/shift-templates/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    await rotaUseCases.deleteShiftTemplate(auth.tenantId, id);
    successHandler(res, {
      data: { success: true },
      message: "Shift definition deleted",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts:
 *   get:
 *     summary: Retrieve duty rota shifts
 *     tags: [Rota]
 */
RotaRouter.get("/shifts", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: ShiftFilterInput = {
      tenantId: auth.tenantId,
    };

    if (req.query.shiftTemplateId) filter.shiftTemplateId = String(req.query.shiftTemplateId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.membershipId) filter.membershipId = String(req.query.membershipId);
    if (req.query.departmentId) filter.departmentId = String(req.query.departmentId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.shiftType) filter.shiftType = String(req.query.shiftType) as ShiftType;
    if (req.query.status) filter.status = String(req.query.status) as ShiftStatus;
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const shifts = await rotaUseCases.getShifts(auth.tenantId, filter);

    successHandler(res, {
      data: shifts,
      message: "Duty roster shifts retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/my-shifts:
 *   get:
 *     summary: Retrieve logged-in staff member's personal duty shifts
 *     tags: [Rota]
 */
RotaRouter.get("/my-shifts", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: Omit<ShiftFilterInput, "tenantId" | "userId"> = {};

    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.status) filter.status = String(req.query.status) as ShiftStatus;

    const shifts = await rotaUseCases.getMyShifts(auth.tenantId, auth.userId, filter);

    successHandler(res, {
      data: shifts,
      message: "Personal duty shifts retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/staff:
 *   get:
 *     summary: Retrieve active staff members available for duty scheduling
 *     tags: [Rota]
 */
RotaRouter.get("/staff", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const departmentId = req.query.departmentId ? String(req.query.departmentId) : undefined;
    const locationId = req.query.locationId ? String(req.query.locationId) : undefined;

    const staff = await rotaUseCases.getActiveStaff(auth.tenantId, departmentId, locationId);

    successHandler(res, {
      data: staff,
      message: "Active clinical staff list retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts:
 *   post:
 *     summary: Schedule a manual duty shift with zero overlap validation
 *     tags: [Rota]
 */
RotaRouter.post("/shifts", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const shift = await rotaUseCases.scheduleShift(
      auth.tenantId,
      auth.userId,
      req.body,
      auth.tenantName || "Healthcare Network",
    );

    successHandler(res, {
      data: shift,
      message: "Duty shift scheduled and notified successfully",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/generate:
 *   post:
 *     summary: Automatically generate rota shifts for a period with overlap protection and fair rotation
 *     tags: [Rota]
 */
RotaRouter.post("/generate", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const result = await rotaUseCases.autoGenerateRota(
      auth.tenantId,
      auth.userId,
      req.body,
      auth.tenantName || "Healthcare Network",
    );

    successHandler(res, {
      data: result,
      message: `Duty rota automatically generated: ${result.totalShiftsCreated} shifts scheduled across ${result.staffCount} staff members.`,
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts/:id:
 *   patch:
 *     summary: Update shift status, timing, or swap assignment
 *     tags: [Rota]
 */
RotaRouter.patch("/shifts/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);

    const updated = await rotaUseCases.updateShift(
      auth.tenantId,
      id,
      req.body,
      auth.tenantName || "Healthcare Network",
    );

    successHandler(res, {
      data: updated,
      message: "Shift updated successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts/:id:
 *   delete:
 *     summary: Cancel and remove a scheduled shift
 *     tags: [Rota]
 */
RotaRouter.delete("/shifts/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);

    await rotaUseCases.deleteShift(auth.tenantId, id);

    successHandler(res, {
      data: { success: true },
      message: "Shift removed from rota",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/notify:
 *   post:
 *     summary: Publish and send email notifications to staff for their duty schedule
 *     tags: [Rota]
 */
RotaRouter.post("/notify", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const result = await rotaUseCases.sendRotaNotifications(
      auth.tenantId,
      req.body,
      auth.tenantName || "Healthcare Network",
    );

    successHandler(res, {
      data: result,
      message: `Duty roster notifications sent to ${result.sentCount} staff members.`,
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

// ==========================================
// OPEN SHIFTS & EXTRA SHIFTS ROUTES
// ==========================================
/**
 * @openapi
 * /api/v1/rota/shifts/open:
 *   get:
 *     summary: Retrieve open shifts available for claiming by clinical staff
 *     tags: [Rota]
 */
RotaRouter.get("/shifts/open", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: ShiftFilterInput = { tenantId: auth.tenantId };
    if (req.query.departmentId) filter.departmentId = String(req.query.departmentId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.shiftType) filter.shiftType = String(req.query.shiftType) as ShiftType;
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const openShifts = await rotaUseCases.getOpenShifts(auth.tenantId, filter);
    successHandler(res, {
      data: openShifts,
      message: "Open shifts retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts/:id/claim:
 *   post:
 *     summary: Claim an open shift by a staff member
 *     tags: [Rota]
 */
RotaRouter.post("/shifts/:id/claim", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const claimed = await rotaUseCases.claimOpenShift(auth.tenantId, auth.userId, id);
    successHandler(res, {
      data: claimed,
      message: "Shift claimed successfully as extra duty",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/shifts/extra:
 *   post:
 *     summary: Request / pick an extra shift
 *     tags: [Rota]
 */
RotaRouter.post("/shifts/extra", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const shift = await rotaUseCases.requestExtraShift(
      auth.tenantId,
      auth.userId,
      req.body,
      auth.tenantName || "Healthcare Network",
    );
    successHandler(res, {
      data: shift,
      message: "Extra shift scheduled successfully",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

// ==========================================
// ATTENDANCE ROUTES (Clock In, Clock Out, Auto Clock-Out)
// ==========================================
/**
 * @openapi
 * /api/v1/rota/attendance/clock-in:
 *   post:
 *     summary: Clock in for a scheduled or extra duty shift
 *     tags: [Rota]
 */
RotaRouter.post("/attendance/clock-in", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const ipAddress = req.ip || (req.headers["x-forwarded-for"] as string) || undefined;
    const deviceInfo = (req.headers["user-agent"] as string) || undefined;

    const attendance = await rotaUseCases.clockIn(auth.tenantId, auth.userId, {
      ...req.body,
      ipAddress,
      deviceInfo,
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
});

/**
 * @openapi
 * /api/v1/rota/attendance/clock-out:
 *   post:
 *     summary: Clock out of active shift duty
 *     tags: [Rota]
 */
RotaRouter.post("/attendance/clock-out", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const attendance = await rotaUseCases.clockOut(auth.tenantId, auth.userId, req.body);
    successHandler(res, {
      data: attendance,
      message: "Clocked out successfully. Please complete your End of Day report.",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/attendance/active:
 *   get:
 *     summary: Get currently active clocked-in session for logged-in staff member
 *     tags: [Rota]
 */
RotaRouter.get("/attendance/active", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const active = await rotaUseCases.getMyActiveAttendance(auth.tenantId, auth.userId);
    successHandler(res, {
      data: active,
      message: active ? "Active attendance session found" : "No active clocked-in session",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/attendance/auto-clock-out:
 *   post:
 *     summary: Trigger system auto-clock-out for expired duty shifts
 *     tags: [Rota]
 */
RotaRouter.post("/attendance/auto-clock-out", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const result = await rotaUseCases.autoClockOutExpiredShifts(auth.tenantId);
    successHandler(res, {
      data: result,
      message: `System auto-clocked out ${result.autoClockedOutCount} expired shifts.`,
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/attendance:
 *   get:
 *     summary: Retrieve attendance logs with filters
 *     tags: [Rota]
 */
RotaRouter.get("/attendance", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: any = {};
    if (req.query.shiftId) filter.shiftId = String(req.query.shiftId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.departmentId) filter.departmentId = String(req.query.departmentId);
    if (req.query.status) filter.status = String(req.query.status);
    if (req.query.isExtraShift !== undefined) {
      filter.isExtraShift = req.query.isExtraShift === "true";
    }
    if (req.query.shiftDate) filter.shiftDate = String(req.query.shiftDate);
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const attendances = await rotaUseCases.getAttendances(auth.tenantId, filter);
    successHandler(res, {
      data: attendances,
      message: "Attendance logs retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

RotaRouter.post("/attendance/:id/breaks/start", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const attendance = await rotaUseCases.startAttendanceBreak(auth.tenantId, auth.userId, String(req.params.id), req.body.reason);
    successHandler(res, { data: attendance, message: "Break started. Your shift timer is paused.", statusCode: 200 });
  } catch (error) { next(error); }
});

RotaRouter.post("/attendance/:id/breaks/end", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const attendance = await rotaUseCases.endAttendanceBreak(auth.tenantId, auth.userId, String(req.params.id));
    successHandler(res, { data: attendance, message: "Break ended. Your live shift timer has resumed.", statusCode: 200 });
  } catch (error) { next(error); }
});

/**
 * @openapi
 * /api/v1/rota/attendance/:id:
 *   get:
 *     summary: Retrieve a single attendance record by ID
 *     tags: [Rota]
 */
RotaRouter.get("/attendance/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const attendance = await rotaUseCases.getAttendanceById(auth.tenantId, id);
    successHandler(res, {
      data: attendance,
      message: "Attendance record retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

// ==========================================
// EOD HANDOVER & INCIDENT REPORTS ROUTES
// ==========================================
/**
 * @openapi
 * /api/v1/rota/eod-reports:
 *   post:
 *     summary: Create or update an End of Day / Handover report
 *     tags: [Rota]
 */
RotaRouter.post("/eod-reports", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const report = await rotaUseCases.createEodReport(auth.tenantId, auth.userId, req.body);
    successHandler(res, {
      data: report,
      message: report.incidentsOccurred
        ? "EOD Report filed with incident notification recorded."
        : "EOD Duty Report submitted successfully.",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/eod-reports:
 *   get:
 *     summary: Retrieve End of Day reports with filters
 *     tags: [Rota]
 */
RotaRouter.get("/eod-reports", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: any = {};
    if (req.query.shiftId) filter.shiftId = String(req.query.shiftId);
    if (req.query.attendanceId) filter.attendanceId = String(req.query.attendanceId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.handoverToUserId) filter.handoverToUserId = String(req.query.handoverToUserId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.departmentId) filter.departmentId = String(req.query.departmentId);
    if (req.query.incidentsOccurred !== undefined) {
      filter.incidentsOccurred = req.query.incidentsOccurred === "true";
    }
    if (req.query.incidentSeverity) {
      filter.incidentSeverity = String(req.query.incidentSeverity);
    }
    if (req.query.isReviewed !== undefined) {
      filter.isReviewed = req.query.isReviewed === "true";
    }
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const reports = await rotaUseCases.getEodReports(auth.tenantId, filter);
    successHandler(res, {
      data: reports,
      message: "EOD reports retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

RotaRouter.get("/my-eod-reports", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 20));
    const reports = await rotaUseCases.getEodReports(auth.tenantId, {
      userId: auth.userId,
      search: req.query.search ? String(req.query.search) : undefined,
      startDate: req.query.startDate ? String(req.query.startDate) : undefined,
      endDate: req.query.endDate ? String(req.query.endDate) : undefined,
    });
    successHandler(res, { data: { items: reports.slice((page - 1) * pageSize, page * pageSize), total: reports.length, page, pageSize }, message: "My EOD reports retrieved successfully", statusCode: 200 });
  } catch (error) { next(error); }
});

RotaRouter.get("/my-attendance", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const attendances = await rotaUseCases.getAttendances(auth.tenantId, { userId: auth.userId, startDate: req.query.startDate ? String(req.query.startDate) : undefined, endDate: req.query.endDate ? String(req.query.endDate) : undefined });
    successHandler(res, { data: attendances, message: "My attendance retrieved successfully", statusCode: 200 });
  } catch (error) { next(error); }
});

RotaRouter.get("/eod-reports/page", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 20));
    const reports = await rotaUseCases.getEodReports(auth.tenantId, {
      search: req.query.search ? String(req.query.search) : undefined,
      userId: req.query.userId ? String(req.query.userId) : undefined,
      departmentId: req.query.departmentId ? String(req.query.departmentId) : undefined,
      locationId: req.query.locationId ? String(req.query.locationId) : undefined,
    });
    successHandler(res, { data: { items: reports.slice((page - 1) * pageSize, page * pageSize), total: reports.length, page, pageSize }, message: "EOD reports retrieved successfully", statusCode: 200 });
  } catch (error) { next(error); }
});

/**
 * @openapi
 * /api/v1/rota/eod-reports/:id:
 *   get:
 *     summary: Retrieve a single End of Day report by ID
 *     tags: [Rota]
 */
RotaRouter.get("/eod-reports/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const report = await rotaUseCases.getEodReportById(auth.tenantId, id);
    successHandler(res, {
      data: report,
      message: "EOD report retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/rota/eod-reports/:id/review:
 *   patch:
 *     summary: Clinical supervisor review and feedback for an EOD report
 *     tags: [Rota]
 */
RotaRouter.patch("/eod-reports/:id/review", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const id = String(req.params.id);
    const updated = await rotaUseCases.reviewEodReport(
      auth.tenantId,
      auth.userId,
      id,
      req.body.supervisorFeedback,
    );
    successHandler(res, {
      data: updated,
      message: "EOD report reviewed successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

export { RotaRouter };
