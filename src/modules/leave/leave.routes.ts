// src/modules/leave/leave.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaLeaveRepository } from "./infrastructure/prismaLeave.repository";
import { LeaveUseCases } from "./application/leave.usecases";
import { LeaveStatus, LeaveType } from "./domain/leave.entity";
import { LeaveFilterInput } from "./domain/leave.repository";

const LeaveRouter = Router();
const leaveRepository = new PrismaLeaveRepository();
const leaveUseCases = new LeaveUseCases(leaveRepository);

// GET /api/v1/leave (Supervisor list of all leave requests with filters)
LeaveRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 20));

    const filter: LeaveFilterInput = {
      tenantId: auth.tenantId,
      page,
      pageSize,
    };

    if (req.query.membershipId)
      filter.membershipId = String(req.query.membershipId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.departmentId)
      filter.departmentId = String(req.query.departmentId);
    if (req.query.locationId)
      filter.locationId = String(req.query.locationId);
    if (req.query.status)
      filter.status = String(req.query.status) as LeaveStatus;
    if (req.query.leaveType)
      filter.leaveType = String(req.query.leaveType) as LeaveType;
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const result = await leaveUseCases.getLeaveRequests(auth.tenantId, filter);
    successHandler(res, {
      data: result,
      message: "Leave requests retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/leave/my-requests (Personal leave requests for staff member)
LeaveRouter.get(
  "/my-requests",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const membershipId =
        (req.query.membershipId as string) || auth.membershipId;

      if (!membershipId) {
        throw new Error("Active membership is required");
      }

      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: Omit<LeaveFilterInput, "tenantId" | "membershipId"> = {
        page,
        pageSize,
      };

      if (req.query.status)
        filter.status = String(req.query.status) as LeaveStatus;
      if (req.query.leaveType)
        filter.leaveType = String(req.query.leaveType) as LeaveType;
      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.search) filter.search = String(req.query.search);

      const result = await leaveUseCases.getMyLeaveRequests(
        auth.tenantId,
        membershipId,
        filter,
      );
      successHandler(res, {
        data: result,
        message: "My leave requests retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/leave/request (Staff requests leave)
LeaveRouter.post(
  "/request",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const membershipId = req.body.membershipId || auth.membershipId;

      if (!membershipId) {
        throw new Error("Active membership is required to request leave.");
      }

      const {
        leaveType,
        startDate,
        endDate,
        daysCount,
        reason,
        departmentId,
        locationId,
      } = req.body;

      if (!leaveType || !startDate || !endDate) {
        throw new Error(
          "Leave type, start date, and end date are required.",
        );
      }

      const created = await leaveUseCases.requestLeave(
        auth.tenantId,
        auth.userId,
        membershipId,
        {
          leaveType,
          startDate,
          endDate,
          daysCount: daysCount ? Number(daysCount) : undefined,
          reason,
          departmentId: departmentId || undefined,
          locationId: locationId || undefined,
        },
      );

      successHandler(res, {
        data: created,
        message: "Leave request submitted for supervisor clearance.",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/leave/:id/review (Supervisor review: APPROVE / REJECT with notes)
LeaveRouter.patch(
  "/:id/review",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const { status, reviewNote, adjustedStartDate, adjustedEndDate } =
        req.body;

      if (status !== "APPROVED" && status !== "REJECTED") {
        throw new Error("Status must be 'APPROVED' or 'REJECTED'.");
      }

      const reviewed = await leaveUseCases.reviewLeave(
        auth.tenantId,
        auth.userId,
        id,
        status,
        reviewNote,
        adjustedStartDate ? new Date(adjustedStartDate) : undefined,
        adjustedEndDate ? new Date(adjustedEndDate) : undefined,
      );

      successHandler(res, {
        data: reviewed,
        message:
          status === "APPROVED"
            ? "Leave request approved successfully."
            : "Leave request rejected with supervisor feedback.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// DELETE /api/v1/leave/:id (Staff cancels pending leave)
LeaveRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      await leaveUseCases.cancelLeave(auth.tenantId, auth.userId, id);

      successHandler(res, {
        data: { success: true },
        message: "Leave request cancelled successfully.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/leave/:id
LeaveRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const leave = await leaveUseCases.getLeaveRequestById(auth.tenantId, id);

      successHandler(res, {
        data: leave,
        message: "Leave request retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { LeaveRouter, leaveRepository, leaveUseCases };
