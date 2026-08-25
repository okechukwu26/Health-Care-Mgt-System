import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { CreateMedicationUsecase } from "./application/createMedication.usecase";
import { medicationRepo } from "../repo";
import { validate } from "../../shared/middleware/validate";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();
const createMedication = new CreateMedicationUsecase(medicationRepo);

export const createMedicationBodySchema = z.object({
  code: z.string().min(1).max(64),
  name: z.string().min(1).max(255),
  genericName: z.string().max(255).optional(),
  form: z.string().max(64).optional(),
  strength: z.string().max(64).optional(),
  unit: z.string().max(64).optional(),
  controlledSubstance: z.boolean().optional(),
  interactionTags: z.array(z.string()).optional(),
  inventoryItemId: z.string().uuid().optional(),
});

export type CreateMedicationBody = z.infer<typeof createMedicationBodySchema>;

/**
 * @openapi
 * /api/v1/medications:
 *   post:
 *     summary: Add a medication to the tenant formulary
 *     description: Creates a new medication entry. code must be unique within the tenant. Optionally links to an existing InventoryItem of type MEDICINE for stock visibility.
 *     tags:
 *       - Medication
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [code, name]
 *             properties:
 *               code:
 *                 type: string
 *               name:
 *                 type: string
 *               genericName:
 *                 type: string
 *               form:
 *                 type: string
 *               strength:
 *                 type: string
 *               unit:
 *                 type: string
 *               controlledSubstance:
 *                 type: boolean
 *               interactionTags:
 *                 type: array
 *                 items:
 *                   type: string
 *               inventoryItemId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Medication created successfully.
 *       400:
 *         description: Validation error, duplicate code, or invalid inventory item link.
 *       404:
 *         description: Inventory item not found.
 */
router.post(
  "/",
  validate({ body: createMedicationBodySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const body = req.body as CreateMedicationBody;

      const medication = await createMedication.execute({
        tenantId,
        ...body,
      });

      successHandler(res, {
        data: medication.toProps(),
        message: "medication created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as MedicationRouter };
