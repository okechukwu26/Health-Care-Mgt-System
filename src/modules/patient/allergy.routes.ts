import { NextFunction, Request, Response, Router } from "express";
import { RecordAllergyUsecase } from "./application/recordAllergy.usecase";
import { allergyRepo } from "../repo";
import { GetAllergiesUsecase } from "./application/getAllergies.usecase";
import { UpdateAllergyUsecase } from "./application/updateAllergy.usecase";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { recordAllergySchema, updateAllergySchema } from "./allergyValidation";

const router = Router();
const RecordAllergyUseCase = new RecordAllergyUsecase(allergyRepo);
const getAllergyUsecase = new GetAllergiesUsecase(allergyRepo);
const updateAllergyUsecase = new UpdateAllergyUsecase(allergyRepo);

/**
 * @openapi
 * /api/v1/allergies/{patientId}:
 *   post:
 *     tags:
 *       - Allergies
 *     summary: Record a new allergy for a patient
 *     description: >
 *       Records an allergy scoped to the authenticated user's tenant.
 *       Newly recorded allergies default to active and, if not specified,
 *       default severity is MODERATE.
 *     operationId: recordAllergy
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient this allergy belongs to.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - substance
 *             properties:
 *               substance:
 *                 type: string
 *                 example: Penicillin
 *               reaction:
 *                 type: string
 *                 example: Hives and swelling
 *               severity:
 *                 type: string
 *                 enum:
 *                   - MILD
 *                   - MODERATE
 *                   - SEVERE
 *                   - LIFE_THREATENING
 *                 default: MODERATE
 *                 example: SEVERE
 *               notedAt:
 *                 type: string
 *                 format: date-time
 *                 description: When the allergy was first noted. Defaults to now if omitted.
 *     responses:
 *       "201":
 *         description: Allergy recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: allergy recorded successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     patientId:
 *                       type: string
 *                       format: uuid
 *                     substance:
 *                       type: string
 *                       example: Penicillin
 *                     reaction:
 *                       type: string
 *                       nullable: true
 *                       example: Hives and swelling
 *                     severity:
 *                       type: string
 *                       example: SEVERE
 *                     notedAt:
 *                       type: string
 *                       format: date-time
 *                     isActive:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.post(
  "/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const parsed = recordAllergySchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await RecordAllergyUseCase.execute({
        substance: parsed.substance!,
        reaction: parsed.reaction!,
        severity: parsed.severity!,
        notedAt: parsed.notedAt!,
        patientId,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "allergy recorded successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/allergies/{patientId}/:
 *   get:
 *     tags:
 *       - Allergies
 *     summary: Get active allergies for a patient
 *     description: >
 *       Returns all active allergies for a patient, scoped to the
 *       authenticated user's tenant, ordered by severity (most severe
 *       first). Intended for the hot path of checking allergies before
 *       writing a prescription.
 *     operationId: getActiveAllergiesForPatient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Active allergies retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: okay
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       patientId:
 *                         type: string
 *                         format: uuid
 *                       substance:
 *                         type: string
 *                         example: Penicillin
 *                       reaction:
 *                         type: string
 *                         nullable: true
 *                       severity:
 *                         type: string
 *                         example: SEVERE
 *                       notedAt:
 *                         type: string
 *                         format: date-time
 *                       isActive:
 *                         type: boolean
 *                         example: true
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await getAllergyUsecase.getActiveForPatient(
        patientId,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/allergies/{id}:
 *   patch:
 *     tags:
 *       - Allergies
 *     summary: Update an allergy record
 *     operationId: updateAllergy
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
 *             type: object
 *             properties:
 *               substance:
 *                 type: string
 *                 example: Penicillin
 *               reaction:
 *                 type: string
 *                 example: Hives and swelling
 *               severity:
 *                 type: string
 *                 enum:
 *                   - MILD
 *                   - MODERATE
 *                   - SEVERE
 *                   - LIFE_THREATENING
 *               notedAt:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "200":
 *         description: Allergy updated successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Allergy not found
 */
router.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = updateAllergySchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAllergyUsecase.execute(id, tenantId, {
        notedAt: parsed.notedAt!,
        reaction: parsed.reaction!,
        severity: parsed.severity!,
        substance: parsed.substance!,
      });
      successHandler(res, {
        data,
        message: "allergy updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/allergies/{id}/deactivate:
 *   patch:
 *     tags:
 *       - Allergies
 *     summary: Deactivate an allergy record
 *     description: >
 *       Marks an allergy as inactive (e.g. patient outgrew it, or it was
 *       recorded in error) without deleting the record. Inactive allergies
 *       are excluded from the active allergy list used in prescription
 *       safety checks.
 *     operationId: deactivateAllergy
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Allergy deactivated successfully
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Allergy not found
 */
router.patch(
  "/:id/deactivate",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAllergyUsecase.deactivate(id, tenantId);
      successHandler(res, {
        data,
        message: "allergy deactivated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as AllergyRouter };
