import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { PrismaPatientTransferRepository } from "./infrastructure/prismaPatientTransfer.repository";
import { PatientTransferUseCases } from "./application/patientTransfer.usecases";
import {
  createPatientTransferSchema,
  updatePatientTransferSchema,
  updatePatientTransferStatusSchema,
} from "./patientTransfer.validation";

const router = Router();
const transferRepo = new PrismaPatientTransferRepository();
const transferUseCases = new PatientTransferUseCases(transferRepo);

/**
 * GET /api/v1/transfers
 * Get paginated transfers for the tenant (both sent and received)
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { page, limit, direction, status, urgency, search } = req.query as any;

    const data = await transferUseCases.listTransfers(tenantId, {
      page,
      limit,
      direction,
      status,
      urgency,
      search,
    });

    successHandler(res, {
      data,
      message: "Patient transfers retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/transfers/:id
 * Get single transfer details
 */
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const id = String(req.params.id);

    const data = await transferUseCases.getTransferById(id, tenantId);

    successHandler(res, {
      data,
      message: "Patient transfer details retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/v1/transfers
 * Initiate a new patient transfer
 */
router.post(
  "/",
  validate({ body: createPatientTransferSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;

      const data = await transferUseCases.createTransfer(tenantId, membershipId, req.body);

      successHandler(res, {
        data,
        message: "Patient transfer initiated successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/v1/transfers/:id or PATCH /api/v1/transfers/:id
 * Update transfer clinical/escort/facility details
 */
router.patch(
  "/:id",
  validate({ body: updatePatientTransferSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const id = String(req.params.id);

      const data = await transferUseCases.updateTransfer(id, tenantId, req.body);

      successHandler(res, {
        data,
        message: "Patient transfer updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  }
);

router.put(
  "/:id",
  validate({ body: updatePatientTransferSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const id = String(req.params.id);

      const data = await transferUseCases.updateTransfer(id, tenantId, req.body);

      successHandler(res, {
        data,
        message: "Patient transfer updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PATCH /api/v1/transfers/:id/status
 * Update transfer status (PENDING, APPROVED, IN_TRANSIT, COMPLETED, REJECTED, CANCELLED)
 */
router.patch(
  "/:id/status",
  validate({ body: updatePatientTransferStatusSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const id = String(req.params.id);
      const { status, notes, destinationLocationId } = req.body;

      const data = await transferUseCases.updateTransferStatus(
        id,
        tenantId,
        membershipId,
        status,
        { notes, destinationLocationId },
      );

      successHandler(res, {
        data,
        message: `Transfer status updated to ${status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/v1/transfers/:id
 * Cancel or soft delete transfer
 */
router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const id = String(req.params.id);

    await transferUseCases.deleteTransfer(id, tenantId);

    successHandler(res, {
      data: { success: true },
      message: "Patient transfer record deleted successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

export { router as PatientTransferRouter };
