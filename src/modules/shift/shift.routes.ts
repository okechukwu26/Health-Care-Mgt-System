// src/modules/shift/shift.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaShiftRepository } from "./infrastructure/prismaShift.repository";
import { ShiftUseCases } from "./application/shift.usecases";
import { ShiftFilterInput } from "./domain/shift.repository";
import { ShiftStatus, ShiftType, SwapStatus } from "./domain/shift.entity";

const ShiftRouter = Router();
const shiftRepository = new PrismaShiftRepository();
const shiftUseCases = new ShiftUseCases(shiftRepository);

// GET /api/v1/shifts
ShiftRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const filter: ShiftFilterInput = {
      tenantId: auth.tenantId,
    };

    if (req.query.shiftTemplateId)
      filter.shiftTemplateId = String(req.query.shiftTemplateId);
    if (req.query.userId) filter.userId = String(req.query.userId);
    if (req.query.membershipId)
      filter.membershipId = String(req.query.membershipId);
    if (req.query.departmentId)
      filter.departmentId = String(req.query.departmentId);
    if (req.query.locationId) filter.locationId = String(req.query.locationId);
    if (req.query.shiftType)
      filter.shiftType = String(req.query.shiftType) as ShiftType;
    if (req.query.status)
      filter.status = String(req.query.status) as ShiftStatus;
    if (req.query.startDate) filter.startDate = String(req.query.startDate);
    if (req.query.endDate) filter.endDate = String(req.query.endDate);
    if (req.query.search) filter.search = String(req.query.search);
    if (req.query.isOpen !== undefined)
      filter.isOpen = req.query.isOpen === "true";
    if (req.query.isExtraShift !== undefined)
      filter.isExtraShift = req.query.isExtraShift === "true";

    const shifts = await shiftUseCases.getShifts(auth.tenantId, filter);
    successHandler(res, {
      data: shifts,
      message: "Shifts retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/shifts/my-shifts
ShiftRouter.get(
  "/my-shifts",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const filter: Omit<ShiftFilterInput, "tenantId" | "userId"> = {};

      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.status)
        filter.status = String(req.query.status) as ShiftStatus;

      const shifts = await shiftUseCases.getMyShifts(
        auth.tenantId,
        auth.userId,
        filter,
      );

      successHandler(res, {
        data: shifts,
        message: "My duty shifts retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/shifts/open
ShiftRouter.get(
  "/open",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const filter: ShiftFilterInput = { tenantId: auth.tenantId };
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);
      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.shiftType)
        filter.shiftType = String(req.query.shiftType) as ShiftType;
      if (req.query.startDate) filter.startDate = String(req.query.startDate);
      if (req.query.endDate) filter.endDate = String(req.query.endDate);
      if (req.query.search) filter.search = String(req.query.search);

      const openShifts = await shiftUseCases.getOpenShifts(
        auth.tenantId,
        filter,
      );
      successHandler(res, {
        data: openShifts,
        message: "Open shifts retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts
ShiftRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const shift = await shiftUseCases.scheduleShift(
      auth.tenantId,
      auth.userId,
      req.body,
    );

    successHandler(res, {
      data: shift,
      message: "Shift scheduled successfully",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/shifts/extra
ShiftRouter.post(
  "/extra",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const shift = await shiftUseCases.requestExtraShift(
        auth.tenantId,
        auth.userId,
        req.body,
      );
      successHandler(res, {
        data: shift,
        message: "Extra shift scheduled successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/:id/claim
ShiftRouter.post(
  "/:id/claim",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const claimed = await shiftUseCases.claimOpenShift(
        auth.tenantId,
        auth.userId,
        id,
      );
      successHandler(res, {
        data: claimed,
        message: "Shift claimed successfully as extra duty",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/:id/transfer
ShiftRouter.post(
  "/:id/transfer",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const { targetUserId, notes } = req.body;

      if (!targetUserId) {
        throw new Error(
          "Target staff member (targetUserId) is required to transfer shift.",
        );
      }

      const transferred = await shiftUseCases.transferShift(
        auth.tenantId,
        id,
        String(targetUserId),
        notes,
      );

      successHandler(res, {
        data: transferred,
        message: "Shift transferred successfully to the staff member.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/shifts/swaps
ShiftRouter.get(
  ["/swaps", "/swaps/requests"],
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const filter: {
        userId?: string;
        targetUserId?: string;
        status?: SwapStatus;
        shiftId?: string;
      } = {};
      if (req.query.userId) filter.userId = String(req.query.userId);
      if (req.query.targetUserId)
        filter.targetUserId = String(req.query.targetUserId);
      if (req.query.status)
        filter.status = String(req.query.status) as SwapStatus;
      if (req.query.shiftId) filter.shiftId = String(req.query.shiftId);

      const swaps = await shiftUseCases.getSwapRequests(auth.tenantId, filter);
      successHandler(res, {
        data: swaps,
        message: "Shift swap requests retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/:id/swap
ShiftRouter.post(
  "/:id/swap",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const shiftId = String(req.params.id);
      const swap = await shiftUseCases.requestShiftSwap(
        auth.tenantId,
        auth.userId,
        shiftId,
        req.body.targetUserId,
        req.body.reason,
      );
      successHandler(res, {
        data: swap,
        message: "Shift swap requested successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/swaps/:swapId/accept
ShiftRouter.post(
  "/swaps/:swapId/accept",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const swapId = String(req.params.swapId);
      const swap = await shiftUseCases.acceptSwapRequest(
        auth.tenantId,
        auth.userId,
        swapId,
      );
      successHandler(res, {
        data: swap,
        message: "Shift swap accepted. Waiting for supervisor approval.",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/shifts/swaps/:swapId/decide
ShiftRouter.patch(
  "/swaps/:swapId/decide",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const swapId = String(req.params.swapId);
      const { decision, rejectionReason } = req.body;
      const swap = await shiftUseCases.decideSwapRequest(
        auth.tenantId,
        auth.userId,
        swapId,
        decision,
        rejectionReason,
      );
      successHandler(res, {
        data: swap,
        message: `Shift swap ${decision.toLowerCase()} successfully`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/swaps/:swapId/cancel
ShiftRouter.post(
  "/swaps/:swapId/cancel",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const swapId = String(req.params.swapId);
      const swap = await shiftUseCases.cancelSwapRequest(
        auth.tenantId,
        auth.userId,
        swapId,
      );
      successHandler(res, {
        data: swap,
        message: "Shift swap request cancelled",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/shifts/swaps/:swapId/decline
ShiftRouter.post(
  "/swaps/:swapId/decline",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const swapId = String(req.params.swapId);
      const swap = await shiftUseCases.declineSwapRequest(
        auth.tenantId,
        auth.userId,
        swapId,
        req.body.reason,
      );
      successHandler(res, {
        data: swap,
        message: "Shift swap request declined",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/shifts/:id
ShiftRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const shift = await shiftUseCases.getShiftById(auth.tenantId, id);
      successHandler(res, {
        data: shift,
        message: "Shift retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/shifts/:id
ShiftRouter.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const updated = await shiftUseCases.updateShift(
        auth.tenantId,
        id,
        req.body,
      );
      successHandler(res, {
        data: updated,
        message: "Shift updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// DELETE /api/v1/shifts/:id
ShiftRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      await shiftUseCases.deleteShift(auth.tenantId, id);
      successHandler(res, {
        data: { success: true },
        message: "Shift removed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { ShiftRouter, shiftRepository, shiftUseCases };
