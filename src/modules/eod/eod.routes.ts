// src/modules/eod/eod.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaEodRepository } from "./infrastructure/prismaEod.repository";
import { EodUseCases } from "./application/eod.usecases";
import { EodReportFilterInput } from "./domain/eod.repository";
import { EodReviewStatus } from "./domain/eod.entity";

const EodRouter = Router();
const eodRepository = new PrismaEodRepository();
const eodUseCases = new EodUseCases(eodRepository);

// GET /api/v1/eod (Paginated with department, location, date filters)
EodRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(req.query.pageSize) || 20),
    );

    const filter: EodReportFilterInput = {
      tenantId: auth.tenantId,
      page,
      pageSize,
    };

    if (req.query.shiftId) filter.shiftId = String(req.query.shiftId);
    if (req.query.attendanceId)
      filter.attendanceId = String(req.query.attendanceId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.handoverToUserId)
      filter.handoverToUserId = String(req.query.handoverToUserId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.departmentId)
      filter.departmentId = String(req.query.departmentId);
    if (req.query.reviewStatus)
      filter.reviewStatus = String(req.query.reviewStatus) as EodReviewStatus;
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);

    const result = await eodUseCases.getEodReports(auth.tenantId, filter);
    successHandler(res, {
      data: result,
      message: "EOD reports retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/eod/my-reports (Paginated personal EOD reports)
EodRouter.get(
  "/my-reports",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        100,
        Math.max(1, Number(req.query.pageSize) || 20),
      );

      const filter: Omit<EodReportFilterInput, "tenantId" | "userId"> = {
        page,
        pageSize,
      };

      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);
      if (req.query.reviewStatus)
        filter.reviewStatus = String(req.query.reviewStatus) as EodReviewStatus;
      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.search) filter.search = String(req.query.search);

      const result = await eodUseCases.getMyEodReports(
        auth.tenantId,
        auth.userId,
        filter,
      );

      successHandler(res, {
        data: result,
        message: "My EOD reports retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/eod
EodRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const report = await eodUseCases.createEodReport(
      auth.tenantId,
      auth.userId,
      req.body,
    );
    successHandler(res, {
      data: report,
      message: "End of Day report submitted successfully",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/eod/can-submit (Check if user can submit EOD report today)
EodRouter.get(
  "/can-submit",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const date = req.query.date ? String(req.query.date) : undefined;
      const status = await eodUseCases.canSubmitEod(
        auth.tenantId,
        auth.userId,
        date,
      );
      successHandler(res, {
        data: status,
        message: "EOD submission eligibility checked",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/eod/:id
EodRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const report = await eodUseCases.getEodReportById(auth.tenantId, id);
      successHandler(res, {
        data: report,
        message: "EOD report retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/eod/:id (Author edit/update before approval)
EodRouter.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const updated = await eodUseCases.updateEodReport(
        auth.tenantId,
        auth.userId,
        id,
        req.body,
      );
      successHandler(res, {
        data: updated,
        message: "EOD report updated and resubmitted for review",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/eod/:id/review (Supervisor review: APPROVE / CHANGES_REQUESTED)
EodRouter.patch(
  "/:id/review",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const { status, supervisorFeedback } = req.body;

      if (status !== "APPROVED" && status !== "CHANGES_REQUESTED") {
        throw new Error(
          "Invalid review status. Must be 'APPROVED' or 'CHANGES_REQUESTED'.",
        );
      }

      const reviewed = await eodUseCases.reviewEodReport(
        auth.tenantId,
        auth.userId,
        id,
        status,
        supervisorFeedback,
      );

      successHandler(res, {
        data: reviewed,
        message:
          status === "APPROVED"
            ? "EOD report approved successfully."
            : "Feedback recorded and changes requested from author.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// DELETE /api/v1/eod/:id
EodRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      await eodUseCases.deleteEodReport(auth.tenantId, id);
      successHandler(res, {
        data: { success: true },
        message: "EOD report removed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { EodRouter, eodRepository, eodUseCases };
