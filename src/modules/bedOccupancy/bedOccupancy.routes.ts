import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { bedOccupancyRepo, patientRepo } from "../repo";
import {
  checkInSchema,
  checkOutSchema,
  transferBedSchema,
  getOccupanciesQuerySchema,
  getAvailableBedsQuerySchema,
  getBedStatsQuerySchema,
  paginationQuerySchema,
} from "./bedOccupancy.validation";
import { CheckInPatientUseCase } from "./application/checkInPatient.usecase";
import { CheckOutPatientUseCase } from "./application/checkOutPatient.usecase";
import { TransferBedUseCase } from "./application/transferBed.usecase";
import { GetBedHistoryUseCase } from "./application/getBedHistory.usecase";
import { GetPatientBedHistoryUseCase } from "./application/getPatientBedHistory.usecase";
import { GetActiveOccupanciesUseCase } from "./application/getActiveOccupancies.usecase";
import { GetBedOccupancyStatsUseCase } from "./application/getBedOccupancyStats.usecase";
import { GetAvailableBedsUseCase } from "./application/getAvailableBeds.usecase";
import { GetBedOccupancyUseCase } from "./application/getBedOccupancy.usecase";
import { GetBedOccupancyHistoryUseCase } from "./application/getBedOccupancyHistory.usecase";

const router = Router();

// Instantiate use cases
const checkInUsecase = new CheckInPatientUseCase(bedOccupancyRepo, patientRepo);
const checkOutUsecase = new CheckOutPatientUseCase(bedOccupancyRepo);
const transferUsecase = new TransferBedUseCase(bedOccupancyRepo);
const getBedHistoryUsecase = new GetBedHistoryUseCase(bedOccupancyRepo);
const getPatientHistoryUsecase = new GetPatientBedHistoryUseCase(bedOccupancyRepo);
const getActiveOccupanciesUsecase = new GetActiveOccupanciesUseCase(bedOccupancyRepo);
const getOccupancyHistoryUsecase = new GetBedOccupancyHistoryUseCase(bedOccupancyRepo);
const getStatsUsecase = new GetBedOccupancyStatsUseCase(bedOccupancyRepo);
const getAvailableBedsUsecase = new GetAvailableBedsUseCase(bedOccupancyRepo);
const getOccupancyDetailUsecase = new GetBedOccupancyUseCase(bedOccupancyRepo);

/**
 * @openapi
 * /api/v1/bed-occupancies/check-in:
 *   post:
 *     tags:
 *       - Bed Occupancy
 *     summary: Check-in a patient to a bed
 *     description: Assigns an available bed to a patient and creates an active BedOccupancy record.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bedId
 *               - patientId
 *             properties:
 *               bedId:
 *                 type: string
 *                 example: "bed-uuid-123"
 *               patientId:
 *                 type: string
 *                 example: "patient-uuid-456"
 *               admissionId:
 *                 type: string
 *                 nullable: true
 *               encounterId:
 *                 type: string
 *                 nullable: true
 *               checkInAt:
 *                 type: string
 *                 format: date-time
 *               expectedCheckOutAt:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *               notes:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Patient successfully checked into the bed.
 */
router.post(
  "/check-in",
  validatePermission(PermissionCode.BedAssign),
  validate({ body: checkInSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await checkInUsecase.execute({
        ...req.body,
        tenantId,
        checkedInById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient checked into bed successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/{id}/check-out:
 *   post:
 *     tags:
 *       - Bed Occupancy
 *     summary: Check-out / discharge a patient from a bed
 *     description: Finalizes an active bed occupancy by setting checkOutAt and marking the bed as available (or maintenance).
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The BedOccupancy ID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dischargeNote:
 *                 type: string
 *               checkOutAt:
 *                 type: string
 *                 format: date-time
 *               nextBedStatus:
 *                 type: string
 *                 enum: [AVAILABLE, MAINTENANCE, RESERVED]
 *                 default: AVAILABLE
 *     responses:
 *       200:
 *         description: Patient checked out successfully.
 */
router.post(
  "/:id/check-out",
  validatePermission(PermissionCode.AdmissionDischarge),
  validate({ body: checkOutSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { id } = req.params;

      const data = await checkOutUsecase.execute({
        ...req.body,
        occupancyId: id,
        tenantId,
        checkedOutById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient checked out from bed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/bed/{bedId}/check-out:
 *   post:
 *     tags:
 *       - Bed Occupancy
 *     summary: Check-out active patient by bed ID
 */
router.post(
  "/bed/:bedId/check-out",
  validatePermission(PermissionCode.AdmissionDischarge),
  validate({ body: checkOutSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { bedId } = req.params;

      const data = await checkOutUsecase.execute({
        ...req.body,
        bedId,
        tenantId,
        checkedOutById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient checked out from bed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/{id}/transfer:
 *   post:
 *     tags:
 *       - Bed Occupancy
 *     summary: Transfer patient from current bed to a new bed
 *     description: Atomically completes the current bed occupancy and starts a new occupancy on the destination bed.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The current BedOccupancy ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - targetBedId
 *             properties:
 *               targetBedId:
 *                 type: string
 *                 example: "target-bed-uuid"
 *               reason:
 *                 type: string
 *                 example: "Patient moved to ICU for intensive monitoring"
 *               transferredAt:
 *                 type: string
 *                 format: date-time
 *               sourceBedNextStatus:
 *                 type: string
 *                 enum: [AVAILABLE, MAINTENANCE, RESERVED]
 *                 default: AVAILABLE
 *     responses:
 *       200:
 *         description: Patient transferred successfully.
 */
router.post(
  "/:id/transfer",
  validatePermission(PermissionCode.BedTransfer),
  validate({ body: transferBedSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { id } = req.params;

      const data = await transferUsecase.execute({
        ...req.body,
        occupancyId: id,
        tenantId,
        transferredById: userId,
      });

      successHandler(res, {
        data,
        message: "Patient transferred to new bed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/active:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get currently active bed occupancies
 *     description: Lists beds currently occupied by patients with patient and location details.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/active",
  validatePermission(PermissionCode.BedRead),
  validate({ query: getOccupanciesQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getActiveOccupanciesUsecase.execute({
        ...req.query,
        tenantId,
      });

      successHandler(res, {
        data,
        message: "Active bed occupancies retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/history:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get overall bed occupancy history
 *     description: Returns paginated historical occupancy records for all beds, filterable by location, ward, room, bed, patient, status, search, and date range.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/history",
  validatePermission(PermissionCode.BedRead),
  validate({ query: getOccupanciesQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getOccupancyHistoryUsecase.execute({
        ...req.query,
        tenantId,
      });

      successHandler(res, {
        data,
        message: "Bed occupancy history retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/history/bed/{bedId}:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get full check-in/out history for a specific bed
 *     description: Returns paginated historical occupancy records for the given bed.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  ["/history/bed/:bedId", "/bed/:bedId/history"],
  validatePermission(PermissionCode.BedRead),
  validate({ query: paginationQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { bedId } = req.params as { bedId: string };
      const { page, limit } = req.query as any;

      const data = await getBedHistoryUsecase.execute({
        tenantId,
        bedId,
        page,
        limit,
      });

      successHandler(res, {
        data,
        message: "Bed occupancy history retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/history/patient/{patientId}:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get bed stay history for a specific patient
 *     description: Returns all past and active bed occupancies for a patient across all wards and rooms.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/history/patient/:patientId",
  validatePermission(PermissionCode.BedRead),
  validate({ query: paginationQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { patientId } = req.params as { patientId: string };
      const { page, limit } = req.query as any;

      const data = await getPatientHistoryUsecase.execute({
        tenantId,
        patientId,
        page,
        limit,
      });

      successHandler(res, {
        data,
        message: "Patient bed stay history retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/stats:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get bed occupancy statistics & utilization
 *     description: Returns total beds, occupied beds, occupancy rates, and ward/room breakdowns.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/stats",
  validatePermission(PermissionCode.BedRead),
  validate({ query: getBedStatsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { locationId, wardId } = req.query as any;

      const data = await getStatsUsecase.execute({
        tenantId,
        locationId,
        wardId,
      });

      successHandler(res, {
        data,
        message: "Bed occupancy stats retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/available-beds:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Find available beds
 *     description: Query currently available beds filtered by location, ward, room, and bed type.
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/available-beds",
  validatePermission(PermissionCode.BedRead),
  validate({ query: getAvailableBedsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getAvailableBedsUsecase.execute({
        ...req.query,
        tenantId,
      });

      successHandler(res, {
        data,
        message: "Available beds retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/bed-occupancies/{id}:
 *   get:
 *     tags:
 *       - Bed Occupancy
 *     summary: Get a specific bed occupancy detail by ID
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:id",
  validatePermission(PermissionCode.BedRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await getOccupancyDetailUsecase.execute(id, tenantId);

      successHandler(res, {
        data,
        message: "Bed occupancy retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as BedOccupancyRouter };
