import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import {
  validateSubscriptionFeature,
  validateSubscriptionLimit,
} from "../../shared/middleware/subscription";
import { FeatureKey, LimitKey } from "../../generated/prisma/enums";
import {
  getLabCatalogsUseCase,
  createLabCatalogUseCase,
  getLabWorklistUseCase,
  createLabOrderUseCase,
  recordLabResultUseCase,
  updateLabItemStatusUseCase,
  getRadiologyCatalogsUseCase,
  createRadiologyCatalogUseCase,
  getRadiologyWorklistUseCase,
  createRadiologyOrderUseCase,
  recordRadiologyReportUseCase,
  updateRadiologyItemStatusUseCase,
} from "./index";

const DiagnosticRouter = Router();

// ================= LAB CATALOGS =================
DiagnosticRouter.get(
  "/lab/catalogs",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission([PermissionCode.LabRead, PermissionCode.LabPanelRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const catalogs = await getLabCatalogsUseCase.execute(tenantId);
      successHandler(res, {
        data: catalogs.map((c) => c.toJSON()),
        message: "Lab test catalogs retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/lab/catalogs",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission(PermissionCode.LabPanelCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { code, name, category, specimenType, price, turnaroundTimeMinutes } = req.body;
      const catalog = await createLabCatalogUseCase.execute({
        tenantId,
        code,
        name,
        category,
        specimenType,
        price: Number(price) || 0,
        turnaroundTimeMinutes: turnaroundTimeMinutes ? Number(turnaroundTimeMinutes) : undefined,
      });
      successHandler(res, {
        data: catalog.toJSON(),
        message: "Lab test catalog created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= LAB WORKLIST & ORDERS =================
DiagnosticRouter.get(
  "/lab/worklist",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission([PermissionCode.LabRead, PermissionCode.LabRequestRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { status, encounterId, patientId, search } = req.query as {
        status?: string;
        encounterId?: string;
        patientId?: string;
        search?: string;
      };

      const worklist = await getLabWorklistUseCase.execute(tenantId, {
        status,
        encounterId,
        patientId,
        search,
      });
      successHandler(res, {
        data: worklist,
        message: "Lab worklist retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/lab/orders",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validateSubscriptionLimit(LimitKey.MAX_LAB_TESTS_PER_MONTH),
  validatePermission(PermissionCode.LabRequestCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { encounterId, locationId, notes, testCatalogIds } = req.body;

      const order = await createLabOrderUseCase.execute({
        tenantId,
        encounterId,
        locationId,
        orderedById: userId || undefined,
        notes,
        testCatalogIds: testCatalogIds || [],
      });

      successHandler(res, {
        data: order,
        message: "Lab order created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/lab/:orderId/results",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission(PermissionCode.LabResultCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { orderId } = req.params;
      const { itemId, result, resultValue, unit, referenceRange, clinicalNotes } = req.body;

      const targetItemId = itemId || orderId;

      await recordLabResultUseCase.execute({
        tenantId,
        itemId: String(targetItemId),
        result,
        resultValue,
        unit,
        referenceRange,
        clinicalNotes,
      });

      successHandler(res, {
        data: { success: true },
        message: "Lab result entered successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.patch(
  "/lab/:itemId/status",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission([PermissionCode.LabProcess, PermissionCode.LabSampleCollect]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { itemId } = req.params;
      const { status } = req.body;

      await updateLabItemStatusUseCase.execute({
        tenantId,
        itemId: String(itemId),
        status: String(status),
      });

      successHandler(res, {
        data: { success: true },
        message: `Lab item status updated to ${status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/lab/:itemId/status",
  validateSubscriptionFeature(FeatureKey.LABORATORY),
  validatePermission([PermissionCode.LabProcess, PermissionCode.LabSampleCollect]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { itemId } = req.params;
      const { status } = req.body;

      await updateLabItemStatusUseCase.execute({
        tenantId,
        itemId: String(itemId),
        status: String(status),
      });

      successHandler(res, {
        data: { success: true },
        message: `Lab item status updated to ${status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= RADIOLOGY CATALOGS =================
DiagnosticRouter.get(
  "/radiology/catalogs",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission([PermissionCode.RadiologyRead, PermissionCode.RadiologyModalityRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const catalogs = await getRadiologyCatalogsUseCase.execute(tenantId);
      successHandler(res, {
        data: catalogs.map((c) => c.toJSON()),
        message: "Radiology catalogs retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/radiology/catalogs",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission(PermissionCode.RadiologyModalityManage),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { code, name, modality, description, price } = req.body;
      const catalog = await createRadiologyCatalogUseCase.execute({
        tenantId,
        code,
        name,
        modality,
        description,
        price: Number(price) || 0,
      });
      successHandler(res, {
        data: catalog.toJSON(),
        message: "Radiology catalog created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= RADIOLOGY WORKLIST & ORDERS =================
DiagnosticRouter.get(
  "/radiology/worklist",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission([PermissionCode.RadiologyRead, PermissionCode.RadiologyRequestRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { status, encounterId, patientId, search } = req.query as {
        status?: string;
        encounterId?: string;
        patientId?: string;
        search?: string;
      };

      const worklist = await getRadiologyWorklistUseCase.execute(tenantId, {
        status,
        encounterId,
        patientId,
        search,
      });
      successHandler(res, {
        data: worklist,
        message: "Radiology worklist retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/radiology/orders",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validateSubscriptionLimit(LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH),
  validatePermission(PermissionCode.RadiologyRequestCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { encounterId, locationId, notes, testCatalogIds } = req.body;

      const order = await createRadiologyOrderUseCase.execute({
        tenantId,
        encounterId,
        locationId,
        orderedById: userId || undefined,
        notes,
        testCatalogIds: testCatalogIds || [],
      });

      successHandler(res, {
        data: order,
        message: "Radiology order created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/radiology/:orderId/report",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission(PermissionCode.RadiologyResultCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { orderId } = req.params;
      const { itemId, resultSummary, reportUrl, reportNotes } = req.body;

      const targetItemId = itemId || orderId;

      await recordRadiologyReportUseCase.execute({
        tenantId,
        itemId: String(targetItemId),
        resultSummary,
        reportUrl,
        reportNotes,
      });

      successHandler(res, {
        data: { success: true },
        message: "Radiology report saved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.patch(
  "/radiology/:itemId/status",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission(PermissionCode.RadiologyPerform),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { itemId } = req.params;
      const { status } = req.body;

      await updateRadiologyItemStatusUseCase.execute({
        tenantId,
        itemId: String(itemId),
        status: String(status),
      });

      successHandler(res, {
        data: { success: true },
        message: `Radiology item status updated to ${status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

DiagnosticRouter.post(
  "/radiology/:itemId/status",
  validateSubscriptionFeature(FeatureKey.RADIOLOGY),
  validatePermission(PermissionCode.RadiologyPerform),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { itemId } = req.params;
      const { status } = req.body;

      await updateRadiologyItemStatusUseCase.execute({
        tenantId,
        itemId: String(itemId),
        status: String(status),
      });

      successHandler(res, {
        data: { success: true },
        message: `Radiology item status updated to ${status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { DiagnosticRouter };
