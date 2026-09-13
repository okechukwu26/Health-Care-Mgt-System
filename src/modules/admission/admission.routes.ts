import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { admissionRepo, bedOccupancyRepo, patientRepo } from "../repo";
import {
  admitPatientSchema,
  dischargePatientSchema,
  transferAdmissionSchema,
  listAdmissionsQuerySchema,
} from "./admission.validation";
import { AdmitPatientUseCase } from "./application/admitPatient.usecase";
import { DischargePatientUseCase } from "./application/dischargePatient.usecase";
import { TransferAdmissionUseCase } from "./application/transferAdmission.usecase";
import { GetAdmissionUseCase } from "./application/getAdmission.usecase";
import { ListAdmissionsUseCase } from "./application/listAdmissions.usecase";
import { GetActiveAdmissionsUseCase } from "./application/getActiveAdmissions.usecase";

const router = Router();

const admitPatientUsecase = new AdmitPatientUseCase(
  admissionRepo,
  bedOccupancyRepo,
  patientRepo,
);
const dischargePatientUsecase = new DischargePatientUseCase(admissionRepo);
const transferAdmissionUsecase = new TransferAdmissionUseCase(
  admissionRepo,
  bedOccupancyRepo,
);
const getAdmissionUsecase = new GetAdmissionUseCase(admissionRepo);
const listAdmissionsUsecase = new ListAdmissionsUseCase(admissionRepo);
const getActiveAdmissionsUsecase = new GetActiveAdmissionsUseCase(admissionRepo);

/**
 * @openapi
 * /api/v1/admissions:
 *   post:
 *     tags:
 *       - Admissions
 *     summary: Admit a patient
 *     description: Creates an inpatient admission and automatically assigns and occupies the specified bed.
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/",
  validatePermission(PermissionCode.AdmissionCreate),
  validate({ body: admitPatientSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await admitPatientUsecase.execute({
        ...req.body,
        tenantId,
        admittedById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient admitted successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admissions/{id}/discharge:
 *   post:
 *     tags:
 *       - Admissions
 *     summary: Discharge an admitted patient
 *     description: Sets the discharge date and summary, frees up the bed, and marks the admission as DISCHARGED.
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:id/discharge",
  validatePermission(PermissionCode.AdmissionDischarge),
  validate({ body: dischargePatientSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await dischargePatientUsecase.execute({
        ...req.body,
        admissionId: id,
        tenantId,
        dischargedById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient discharged successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admissions/{id}/transfer:
 *   post:
 *     tags:
 *       - Admissions
 *     summary: Transfer an admission to a different bed/ward
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:id/transfer",
  validatePermission(PermissionCode.AdmissionTransfer),
  validate({ body: transferAdmissionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await transferAdmissionUsecase.execute({
        ...req.body,
        admissionId: id,
        tenantId,
        transferredById: userId,
      });

      successHandler(res, {
        data,
        message: "Admission transferred successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admissions:
 *   get:
 *     tags:
 *       - Admissions
 *     summary: List admissions with pagination and filtering
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  validatePermission(PermissionCode.AdmissionRead),
  validate({ query: listAdmissionsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await listAdmissionsUsecase.execute({
        ...req.query,
        tenantId,
      });

      successHandler(res, {
        data,
        message: "Admissions retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admissions/active:
 *   get:
 *     tags:
 *       - Admissions
 *     summary: Get all active admissions
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/active",
  validatePermission(PermissionCode.AdmissionRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { page, limit } = req.query as any;
      const data = await getActiveAdmissionsUsecase.execute(
        tenantId,
        Number(page) || 1,
        Number(limit) || 10,
      );

      successHandler(res, {
        data,
        message: "Active admissions retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admissions/{id}:
 *   get:
 *     tags:
 *       - Admissions
 *     summary: Get admission details by ID
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:id",
  validatePermission(PermissionCode.AdmissionRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await getAdmissionUsecase.execute(id, tenantId);

      successHandler(res, {
        data,
        message: "Admission retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as AdmissionRouter };
