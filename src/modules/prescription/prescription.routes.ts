import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { prescriptionRepo } from "../repo";
import { CreatePrescriptionUsecase } from "./application/createPrescription.usecase";
import { validate } from "../../shared/middleware/validate";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { ListPrescriptionsUsecase } from "./application/listPrescriptions.usecase";
import { UpdatePrescriptionUsecase } from "./application/updatePrescription.usecase";

const router = Router();
const createPrescription = new CreatePrescriptionUsecase(prescriptionRepo);
const listPrescriptions = new ListPrescriptionsUsecase(prescriptionRepo);
const updatePrescription = new UpdatePrescriptionUsecase(prescriptionRepo);

const prescriptionItemSchema = z
  .object({
    medicationId: z.string().uuid().optional(),
    medicationName: z.string().max(255).optional(),
    dosage: z.string().max(255).optional(),
    frequency: z.string().max(255).optional(),
    durationDays: z.number().int().min(1).optional(),
    instructions: z.string().max(1000).optional(),
    quantity: z.number().positive().optional(),
  })
  .refine((item) => Boolean(item.medicationId || item.medicationName?.trim()), {
    message: "Each item needs either medicationId or medicationName",
    path: ["medicationId"],
  });

export const createPrescriptionBodySchema = z.object({
  encounterId: z.string().uuid(),
  notes: z.string().max(2000).optional(),
  items: z.array(prescriptionItemSchema).min(1),
});

export type CreatePrescriptionBody = z.infer<
  typeof createPrescriptionBodySchema
>;
const prescriptionStatusEnum = z.enum(["ACTIVE", "COMPLETED", "CANCELLED"]);

export const listPrescriptionsQuerySchema = z.object({
  encounterId: z.string().uuid().optional(),
  status: prescriptionStatusEnum.optional(),
  search: z.string().max(255).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export type ListPrescriptionsQuery = z.infer<
  typeof listPrescriptionsQuerySchema
>;

export const updatePrescriptionBodySchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("COMPLETE") }),
  z.object({
    type: z.literal("CANCEL"),
    reason: z.string().max(500).optional(),
  }),
  z.object({
    type: z.literal("EDIT_NOTES"),
    notes: z.string().max(2000),
  }),
]);

export type UpdatePrescriptionBody = z.infer<
  typeof updatePrescriptionBodySchema
>;

/**
 * @openapi
 * /api/v1/prescriptions:
 *   post:
 *     summary: Create a prescription for an encounter
 *     description: Creates a prescription with one or more items against an in-progress OPD encounter. Each item must reference either a formulary medicationId or a free-text medicationName.
 *     tags:
 *       - Prescription
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [encounterId, items]
 *             properties:
 *               encounterId:
 *                 type: string
 *                 format: uuid
 *               notes:
 *                 type: string
 *               items:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   properties:
 *                     medicationId:
 *                       type: string
 *                       format: uuid
 *                     medicationName:
 *                       type: string
 *                     dosage:
 *                       type: string
 *                     frequency:
 *                       type: string
 *                     durationDays:
 *                       type: integer
 *                     instructions:
 *                       type: string
 *                     quantity:
 *                       type: number
 *     responses:
 *       201:
 *         description: Prescription created successfully.
 *       400:
 *         description: Validation error, encounter not active, or medication not found.
 *       404:
 *         description: Encounter not found.
 */
router.post(
  "/",
  validate({ body: createPrescriptionBodySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext; // ASSUMPTION: AuthContext carries userId
      const body = req.body as CreatePrescriptionBody;

      const prescription = await createPrescription.execute({
        tenantId,
        encounterId: body.encounterId,
        prescribedById: userId ?? null,
        notes: body.notes!,
        items: body.items.map((item) => ({
          ...item,
          medicationId: item.medicationId!,
          medicationName: item.medicationName!,
          dosage: item.dosage!,
          durationDays: item.durationDays!,
          frequency: item.frequency!,
          instructions: item.instructions!,
          quantity: item.quantity!,
        })),
      });

      successHandler(res, {
        data: prescription.toProps(),
        message: "prescription created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @swagger
 * /prescriptions:
 *   get:
 *     summary: List prescriptions
 *     description: Returns prescriptions for the authenticated tenant, optionally filtered by encounter, status, or medication name search. Paginated when page and limit are provided; returns all matches otherwise.
 *     tags:
 *       - Prescription
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: encounterId
 *         schema:
 *           type: string
 *           format: uuid
 *         required: false
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ACTIVE, COMPLETED, CANCELLED]
 *         required: false
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Matches against prescription item medication names.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         required: false
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *         required: false
 *     responses:
 *       200:
 *         description: Prescriptions returned successfully.
 *       401:
 *         description: Unauthorized.
 */
router.get(
  "/",

  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const pageNum = req.query.page ? Math.max(1, parseInt(String(req.query.page), 10) || 1) : undefined;
      const limitNum = req.query.limit ? Math.max(1, parseInt(String(req.query.limit), 10) || 10) : undefined;
      const searchStr = req.query.search ? String(req.query.search).trim() : undefined;
      const statusStr = req.query.status ? String(req.query.status).trim() : undefined;
      const encounterIdStr = req.query.encounterId ? String(req.query.encounterId).trim() : undefined;

      const data = await listPrescriptions.execute({
        tenantId,
        encounterId: encounterIdStr,
        status: statusStr as any,
        search: searchStr,
        page: pageNum,
        limit: limitNum,
      });


      successHandler(res, {
        data,
        message: "prescriptions returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @swagger
 * /prescriptions/{id}:
 *   patch:
 *     summary: Update a prescription
 *     description: Applies one action to a prescription — complete it, cancel it (with an optional reason), or edit its notes.
 *     tags:
 *       - Prescription
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - type: object
 *                 required: [type]
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [COMPLETE]
 *               - type: object
 *                 required: [type]
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [CANCEL]
 *                   reason:
 *                     type: string
 *               - type: object
 *                 required: [type, notes]
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [EDIT_NOTES]
 *                   notes:
 *                     type: string
 *     responses:
 *       200:
 *         description: Prescription updated successfully.
 *       400:
 *         description: Validation error, or invalid state transition (e.g. completing an already-cancelled prescription).
 *       404:
 *         description: Prescription not found.
 */
router.patch(
  "/:id",
  validate({ body: updatePrescriptionBodySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const body = req.body as UpdatePrescriptionBody;

      const prescription = await updatePrescription.execute({
        id: req.params.id as string,
        tenantId,
        action: body,
      });

      successHandler(res, {
        data: prescription.toProps(),
        message: "prescription updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as PrescriptionRouter };
