import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import {
  getLabCatalogsUseCase,
  createLabCatalogUseCase,
  getLabWorklistUseCase,
  createLabOrderUseCase,
  recordLabResultUseCase,
  getRadiologyCatalogsUseCase,
  getRadiologyWorklistUseCase,
  createRadiologyOrderUseCase,
  recordRadiologyReportUseCase,
} from "./index";

const DiagnosticRouter = Router();

// ================= LAB CATALOGS =================
DiagnosticRouter.get("/lab/catalogs", async (req: Request, res: Response, next: NextFunction) => {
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
});

DiagnosticRouter.post("/lab/catalogs", async (req: Request, res: Response, next: NextFunction) => {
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
});

// ================= LAB WORKLIST & ORDERS =================
DiagnosticRouter.get("/lab/worklist", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { status, encounterId, patientId } = req.query as {
      status?: string;
      encounterId?: string;
      patientId?: string;
    };

    const worklist = await getLabWorklistUseCase.execute(tenantId, {
      status,
      encounterId,
      patientId,
    });
    successHandler(res, {
      data: worklist,
      message: "Lab worklist retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

DiagnosticRouter.post("/lab/orders", async (req: Request, res: Response, next: NextFunction) => {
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
});

DiagnosticRouter.post("/lab/:orderId/results", async (req: Request, res: Response, next: NextFunction) => {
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
});

// ================= RADIOLOGY CATALOGS =================
DiagnosticRouter.get("/radiology/catalogs", async (req: Request, res: Response, next: NextFunction) => {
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
});

// ================= RADIOLOGY WORKLIST & ORDERS =================
DiagnosticRouter.get("/radiology/worklist", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { status, encounterId, patientId } = req.query as {
      status?: string;
      encounterId?: string;
      patientId?: string;
    };

    const worklist = await getRadiologyWorklistUseCase.execute(tenantId, {
      status,
      encounterId,
      patientId,
    });
    successHandler(res, {
      data: worklist,
      message: "Radiology worklist retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

DiagnosticRouter.post("/radiology/orders", async (req: Request, res: Response, next: NextFunction) => {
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
});

DiagnosticRouter.post("/radiology/:orderId/report", async (req: Request, res: Response, next: NextFunction) => {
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
});

export { DiagnosticRouter };
