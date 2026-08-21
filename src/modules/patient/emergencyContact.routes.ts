import { NextFunction, Request, Response, Router } from "express";
import { AddEmergencyContactUsecase } from "./application/addEmergencyContact.usecase";
import { UpdateEmergencyContactUsecase } from "./application/updateEmergencyContact.usecase";
import { GetEmergencyContactsUsecase } from "./application/getEmergencyContacts.usecase";
import { emergencyContactRepo } from "../repo";
import { successHandler } from "../../shared/middleware/successHandler";
import { AuthContext } from "../../types/express";
import {
  addEmergencyContactSchema,
  updateEmergencyContactSchema,
} from "./emergencyContact.validation";

const router = Router();
const addEmergencyContactUsecase = new AddEmergencyContactUsecase(
  emergencyContactRepo,
);
const updateEmergencyContactUsecase = new UpdateEmergencyContactUsecase(
  emergencyContactRepo,
);
const getEmergencyContactsUsecase = new GetEmergencyContactsUsecase(
  emergencyContactRepo,
);
/**
 * @openapi
 * /api/v1/emergency-contacts/{patientId}/:
 *   post:
 *     tags:
 *       - Emergency Contacts
 *     summary: Add an emergency contact for a patient
 *     description: >
 *       Adds an emergency contact scoped to the authenticated user's
 *       tenant. If isPrimary is true, any existing primary contact for the
 *       same patient is automatically unset within the same transaction.
 *     operationId: addEmergencyContact
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient this contact belongs to.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Ngozi Okafor
 *               relationship:
 *                 type: string
 *                 example: Mother
 *               phone:
 *                 type: string
 *                 example: "+2348023456789"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ngozi.okafor@example.com
 *               address:
 *                 type: string
 *                 example: 4 Awolowo Road, Ikoyi, Lagos
 *               isPrimary:
 *                 type: boolean
 *                 default: false
 *     responses:
 *       "201":
 *         description: Emergency contact added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: emergency contact added successfully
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
 *                     fullName:
 *                       type: string
 *                       example: Ngozi Okafor
 *                     relationship:
 *                       type: string
 *                       nullable: true
 *                       example: Mother
 *                     phone:
 *                       type: string
 *                       nullable: true
 *                     email:
 *                       type: string
 *                       nullable: true
 *                     address:
 *                       type: string
 *                       nullable: true
 *                     isPrimary:
 *                       type: boolean
 *                       example: false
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
      const parsed = addEmergencyContactSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await addEmergencyContactUsecase.execute({
        fullName: parsed.fullName,
        relationship: parsed.relationship!,
        phone: parsed.phone!,
        email: parsed.email!,
        isPrimary: parsed.isPrimary!,
        address: parsed.address!,
        patientId,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "emergency contact added successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/emergency-contacts/{patientId}/:
 *   get:
 *     tags:
 *       - Emergency Contacts
 *     summary: Get all emergency contacts for a patient
 *     description: >
 *       Returns all emergency contacts for a patient, scoped to the
 *       authenticated user's tenant, ordered with the primary contact
 *       first.
 *     operationId: getEmergencyContacts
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
 *         description: Emergency contacts retrieved successfully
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
 *                       fullName:
 *                         type: string
 *                         example: Ngozi Okafor
 *                       relationship:
 *                         type: string
 *                         nullable: true
 *                       phone:
 *                         type: string
 *                         nullable: true
 *                       email:
 *                         type: string
 *                         nullable: true
 *                       address:
 *                         type: string
 *                         nullable: true
 *                       isPrimary:
 *                         type: boolean
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await getEmergencyContactsUsecase.getForPatient(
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
 * /api/v1/emergency-contacts/{id}:
 *   patch:
 *     tags:
 *       - Emergency Contacts
 *     summary: Update an emergency contact
 *     operationId: updateEmergencyContact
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
 *               fullName:
 *                 type: string
 *               relationship:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               address:
 *                 type: string
 *     responses:
 *       "200":
 *         description: Emergency contact updated successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Emergency contact not found
 */
router.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = updateEmergencyContactSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await updateEmergencyContactUsecase.execute(id, tenantId, {
        address: parsed.address!,
        email: parsed.email!,
        fullName: parsed.fullName!,
        phone: parsed.phone!,
      });
      successHandler(res, {
        data,
        message: "emergency contact updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/emergency-contacts/{id}:
 *   delete:
 *     tags:
 *       - Emergency Contacts
 *     summary: Remove an emergency contact
 *     description: Soft-deletes an emergency contact.
 *     operationId: removeEmergencyContact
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
 *         description: Emergency contact removed successfully
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Emergency contact not found
 */
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      await updateEmergencyContactUsecase.remove(id, tenantId);
      successHandler(res, {
        data: null,
        message: "emergency contact removed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as EmergencyContactRouter };
