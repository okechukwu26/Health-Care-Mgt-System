// src/modules/timesheet/timesheet.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaTimesheetRepository } from "./infrastructure/prismaTimesheet.repository";
import { TimesheetUseCases } from "./application/timesheet.usecases";
import { TimesheetFilterInput } from "./domain/timesheet.repository";
import { TimesheetStatus } from "./domain/timesheet.entity";

const TimesheetRouter = Router();
const timesheetRepository = new PrismaTimesheetRepository();
const timesheetUseCases = new TimesheetUseCases(timesheetRepository);

// GET /api/v1/timesheets (Paginated list with department, location, status filters)
TimesheetRouter.get(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: TimesheetFilterInput = {
        tenantId: auth.tenantId,
        page,
        pageSize,
      };

      if (req.query.membershipId)
        filter.membershipId = String(req.query.membershipId);
      if (req.query.userId) filter.userId = String(req.query.userId);
      if (req.query.status)
        filter.status = String(req.query.status) as TimesheetStatus;
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);
      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.periodStart)
        filter.periodStart = String(req.query.periodStart);
      if (req.query.periodEnd) filter.periodEnd = String(req.query.periodEnd);
      if (req.query.search) filter.search = String(req.query.search);

      const result = await timesheetUseCases.getTimesheets(
        auth.tenantId,
        filter,
      );
      successHandler(res, {
        data: result,
        message: "Timesheets retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/timesheets/my-timesheets
TimesheetRouter.get(
  "/my-timesheets",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: Omit<TimesheetFilterInput, "tenantId" | "userId"> = {
        page,
        pageSize,
      };

      if (req.query.status)
        filter.status = String(req.query.status) as TimesheetStatus;
      if (req.query.periodStart)
        filter.periodStart = String(req.query.periodStart);
      if (req.query.periodEnd) filter.periodEnd = String(req.query.periodEnd);
      if (req.query.search) filter.search = String(req.query.search);

      const result = await timesheetUseCases.getMyTimesheets(
        auth.tenantId,
        auth.userId,
        filter,
      );
      successHandler(res, {
        data: result,
        message: "My timesheets retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/timesheets/current-period (Get or initialize current open period timesheet)
TimesheetRouter.get(
  "/current-period",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const membershipId =
        (req.query.membershipId as string) || auth.membershipId;

      if (!membershipId) {
        throw new Error("Active membership is required");
      }

      const timesheet =
        await timesheetUseCases.getOrCreateCurrentPeriodTimesheet(
          auth.tenantId,
          membershipId,
          req.query.periodStart as string | undefined,
          req.query.periodEnd as string | undefined,
        );

      successHandler(res, {
        data: timesheet,
        message: "Current period timesheet retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/timesheets/:id/submit
TimesheetRouter.post(
  "/:id/submit",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const membershipId = req.body.membershipId || auth.membershipId;

      if (!membershipId) {
        throw new Error("Active membership is required to submit timesheet");
      }

      const submitted = await timesheetUseCases.submitTimesheet(
        auth.tenantId,
        membershipId,
        id,
      );

      successHandler(res, {
        data: submitted,
        message:
          "Timesheet submitted successfully. Attendance sessions locked for review.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/timesheets/:id/review (Supervisor review: APPROVE / REJECT)
TimesheetRouter.patch(
  "/:id/review",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const { status, reviewNote } = req.body;

      if (status !== "APPROVED" && status !== "REJECTED") {
        throw new Error(
          "Invalid review status. Must be 'APPROVED' or 'REJECTED'.",
        );
      }

      const reviewed = await timesheetUseCases.reviewTimesheet(
        auth.tenantId,
        auth.userId,
        id,
        status,
        reviewNote,
      );

      successHandler(res, {
        data: reviewed,
        message:
          status === "APPROVED"
            ? "Timesheet approved successfully."
            : "Timesheet rejected. Attendance records unlocked for adjustments.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/timesheets/:id
TimesheetRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const timesheet = await timesheetUseCases.getTimesheetById(
        auth.tenantId,
        id,
      );
      successHandler(res, {
        data: timesheet,
        message: "Timesheet retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { TimesheetRouter, timesheetRepository, timesheetUseCases };
