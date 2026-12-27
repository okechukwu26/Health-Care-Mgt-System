// src/modules/rota/rota.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaRotaRepository } from "./infrastructure/prismaRota.repository";
import { RotaUseCases } from "./application/rota.usecases";
import { ShiftType } from "./domain/rota.entity";
import { RotaEmailService } from "./application/rotaEmail.service";
import { shiftRepository } from "../shift";
import { RotaNotificationService } from "./application/rotaNotification.service";
import { BadRequestError } from "../../errors";

const RotaRouter = Router();
const rotaRepository = new PrismaRotaRepository();
const rotaUseCases = new RotaUseCases(
  rotaRepository,
  shiftRepository,

  new RotaNotificationService(),
);

// GET /api/v1/rota/shift-templates/presets
RotaRouter.get(
  "/shift-templates/presets",
  async (req: Request, res: Response, next: NextFunction) => {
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
  },
);

// POST /api/v1/rota/shift-templates/seed-standard
RotaRouter.post(
  "/shift-templates/seed-standard",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const { locationId, departmentId } = req.body;

      if (!locationId || !departmentId) {
        throw new BadRequestError(
          "Location and Department are required to seed standard shift templates.",
        );
      }

      const templates = await rotaUseCases.seedStandardShiftTemplates(
        auth.tenantId,
        String(locationId),
        String(departmentId),
      );

      successHandler(res, {
        data: templates,
        message: `Successfully seeded ${templates.length} standard shift definitions for this Location and Department.`,
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/rota/shift-templates
RotaRouter.get(
  "/shift-templates",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const filter: any = {};
      if (req.query.departmentId)
        filter.departmentId = String(req.query.departmentId);
      if (req.query.locationId)
        filter.locationId = String(req.query.locationId);
      if (req.query.shiftType)
        filter.shiftType = String(req.query.shiftType) as ShiftType;
      if (req.query.isActive !== undefined)
        filter.isActive = req.query.isActive === "true";
      if (req.query.search) filter.search = String(req.query.search);

      const templates = await rotaUseCases.getShiftTemplates(
        auth.tenantId,
        filter,
      );
      successHandler(res, {
        data: templates,
        message: "Shift definitions retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/rota/shift-templates/:id
RotaRouter.get(
  "/shift-templates/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const template = await rotaUseCases.getShiftTemplateById(
        auth.tenantId,
        id,
      );
      successHandler(res, {
        data: template,
        message: "Shift definition retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/rota/shift-templates
RotaRouter.post(
  "/shift-templates",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const created = await rotaUseCases.createShiftTemplate(
        auth.tenantId,
        req.body,
      );
      successHandler(res, {
        data: created,
        message: `Shift definition "${created.name}" created successfully`,
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// PATCH /api/v1/rota/shift-templates/:id
RotaRouter.patch(
  "/shift-templates/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const id = String(req.params.id);
      const updated = await rotaUseCases.updateShiftTemplate(
        auth.tenantId,
        id,
        req.body,
      );
      successHandler(res, {
        data: updated,
        message: "Shift definition updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// DELETE /api/v1/rota/shift-templates/:id
RotaRouter.delete(
  "/shift-templates/:id",
  async (req: Request, res: Response, next: NextFunction) => {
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
  },
);

// GET /api/v1/rota/staff
RotaRouter.get(
  "/staff",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const departmentId = req.query.departmentId
        ? String(req.query.departmentId)
        : undefined;
      const locationId = req.query.locationId
        ? String(req.query.locationId)
        : undefined;

      const staff = await rotaUseCases.getActiveStaff(
        auth.tenantId,
        departmentId,
        locationId,
      );
      successHandler(res, {
        data: staff,
        message: "Active clinical staff list retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// POST /api/v1/rota/generate
RotaRouter.post(
  "/generate",
  async (req: Request, res: Response, next: NextFunction) => {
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
  },
);

// POST /api/v1/rota/notify
RotaRouter.post(
  "/notify",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const result = await rotaUseCases.sendRotaNotifications(
        auth.tenantId,
        req.body,
        auth.tenantName || "Healthcare Network",
      );

      successHandler(res, {
        data: result,
        message: `Duty roster notifications sent successfully`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { RotaRouter, rotaRepository, rotaUseCases };
