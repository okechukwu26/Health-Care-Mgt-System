import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import {
  createPatientAccountSchema,
  updateAccountStatusSchema,
} from "./validation";
import { CreatePatientAccountUsecase } from "./application/createPatientAccount.usecase";
import { UpdatePatientAccountStatusUsecase } from "./application/updatePatientAccountStatus.usecase";
import { GetPatientAccountUseCase } from "./application/getPatientAccount.usecase";
import { patientAccountRepo, patientRepo, hasher } from "../repo";
import { InvitePatientUsecase } from "./application/invitePatient.usecase";
import { ResendPatientInviteUsecase } from "./application/resendPatientInvite.usecase";
import { PatientAccountStatus } from "../../generated/prisma/enums";

const router = Router();

const createPatientAccountUsecase = new CreatePatientAccountUsecase(
  patientAccountRepo,
  patientRepo,
  hasher,
);
const updateStatusUsecase = new UpdatePatientAccountStatusUsecase(
  patientAccountRepo,
);
const getPatientAccountUsecase = new GetPatientAccountUseCase(
  patientAccountRepo,
);

const invitePatientAccountUsecase = new InvitePatientUsecase(
  hasher,
  patientRepo,
  patientAccountRepo,
);

const resendPatientInviteUsecase = new ResendPatientInviteUsecase(
  hasher,
  patientRepo,
  patientAccountRepo,
);
/**
 * @openapi
 * /api/v1/patient-accounts:
 *   post:
 *     tags:
 *       - PatientAccount
 *     summary: Create a patient portal account
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *             properties:
 *               patientId:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       "201":
 *         description: Patient account created
 *       "400":
 *         description: Invalid request, patient not found, or account already exists
 *       "401":
 *         description: Unauthorized
 */
router.post(
  "/",
  validatePermission(PermissionCode.PatientPortalInvite),
  validate({ body: createPatientAccountSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, tenantName } = req.auth as AuthContext;
      const data = await createPatientAccountUsecase.execute({
        ...req.body,
        tenantId,
        tenantName,
      });
      successHandler(res, {
        data,
        message: "patient account created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patient-accounts/patient/{patientId}:
 *   get:
 *     tags:
 *       - PatientAccount
 *     summary: Get a patient's account
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       "200":
 *         description: Patient account returned
 *       "400":
 *         description: Account not found
 *       "401":
 *         description: Unauthorized
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search, status } = req.query as unknown as {
      page: number;
      limit: number;
      search: string;
      status: PatientAccountStatus;
    };
    const { tenantId } = req.auth as AuthContext;
    const data = await getPatientAccountUsecase.getPaginatedPatientAccount({
      page: Number(page),
      limit: Number(limit),
      search,
      status,
      tenantId,
    });
    successHandler(res, {
      data,
      message: "okay",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});
router.get(
  "/patient/:patientId",

  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getPatientAccountUsecase.getByPatientId(
        req.params.patientId as string,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "patient account returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getPatientAccountUsecase.getById(
        req.params.id as string,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "patient account returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patient-accounts/{accountId}/status:
 *   patch:
 *     tags:
 *       - PatientAccount
 *     summary: Suspend, reactivate, unlock, or disable a patient account
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: accountId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               action:
 *                 type: string
 *                 enum: [suspend, reactivate, unlock, disable]
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, PENDING, SUSPENDED, LOCKED, DISABLED]
 *     responses:
 *       "200":
 *         description: Account status updated
 *       "400":
 *         description: Invalid action or account not found
 *       "401":
 *         description: Unauthorized
 */
router.patch(
  "/:accountId/status",
  validate({ body: updateAccountStatusSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await updateStatusUsecase.execute({
        accountId: req.params.accountId as string,
        tenantId,
        action: req.body.action,
        status: req.body.status,
      });
      successHandler(res, {
        data: data.toProps(),
        message: "patient account status updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.delete(
  "/:accountId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      await updateStatusUsecase.execute({
        accountId: req.params.accountId as string,
        tenantId,
        action: "disable",
      });
      successHandler(res, {
        data: { success: true },
        message: "patient portal account disabled",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/invite",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, tenantName, membershipId } = req.auth as AuthContext;
      const data = await invitePatientAccountUsecase.execute({
        ...req.body,
        tenantId,
        tenantName,
        membershipId,
      });
      successHandler(res, {
        data,
        message: "patient invite sent successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/:accountId/resend-invite",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, tenantName } = req.auth as AuthContext;
      const data = await resendPatientInviteUsecase.execute({
        accountId: req.params.accountId as string,
        tenantId,
        tenantName,
      });
      successHandler(res, {
        data,
        message: "patient invitation resent successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as PatientAccountRouter };
