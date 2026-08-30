import { NextFunction, Request, Response, Router } from "express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import {
  patientAccountLoginSchema,
  patientRefreshTokenSchema,
  patientSelfRegisterSchema,
} from "./validation";
import { AuthenticatePatientAccountUsecase } from "./application/authenticatePatientAccount.usecase";
import { RefreshPatientSessionUseCase } from "./application/refreshPatientSession.usecase";
import { RegisterPatientSelfUseCase } from "./application/registerPatientSelf.usecase";
import {
  hasher,
  patientAccountRepo,
  patientSessionRepo,
  patientToken,
} from "../repo";
import { db } from "../../shared/kernel/prisma";
import { changePasswordSchema } from "../auth/validation";
import { PatientAuthContext } from "../../types/express";
import { ChangePasswordUsecase } from "./application/changePassword.usecase";

const router = Router();
const protectedRouter = Router();

const authenticatePatientAccountUsecase = new AuthenticatePatientAccountUsecase(
  patientAccountRepo,
  hasher,
  patientToken,
  patientSessionRepo,
);
const changePasswordUsecase = new ChangePasswordUsecase(
  patientAccountRepo,
  hasher,
);
const refreshPatientSessionUseCase = new RefreshPatientSessionUseCase(
  patientSessionRepo,
  patientToken,
);
const registerPatientSelfUseCase = new RegisterPatientSelfUseCase(
  hasher,
  patientToken,
  patientSessionRepo,
);

/**
 * @openapi
 * /api/v1/patient-auth/tenants:
 *   get:
 *     tags:
 *       - PatientAuth
 *     summary: Get available tenants for patient registration and login
 *     responses:
 *       "200":
 *         description: List of active tenants returned
 */
router.get("/tenants", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const tenants = await db().tenant.findMany({
      where: {
        status: { in: ["ACTIVE", "PENDING"] },
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        logoUrl: true,
        defaultCurrency: true,
        status: true,
      },
      orderBy: { name: "asc" },
    });

    successHandler(res, {
      data: tenants,
      message: "tenants returned",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/patient-auth/register:
 *   post:
 *     tags:
 *       - PatientAuth
 *     summary: Register as a new patient and create patient portal account
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tenantId
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *               - dateOfBirth
 *               - gender
 *     responses:
 *       "201":
 *         description: Patient registration successful
 */
router.post(
  "/register",
  validate({ body: patientSelfRegisterSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await registerPatientSelfUseCase.execute(req.body);
      successHandler(res, {
        data,
        message: "patient registered successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patient-auth/login:
 *   post:
 *     tags:
 *       - PatientAuth
 *     summary: Login to the patient portal
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tenantId
 *               - email
 *               - password
 *             properties:
 *               tenantId:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       "200":
 *         description: Login successful
 *       "400":
 *         description: Invalid credentials or account locked
 */
router.post(
  "/login",
  validate({ body: patientAccountLoginSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authenticatePatientAccountUsecase.execute(req.body);
      successHandler(res, {
        data,
        message: "patient login successful",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patient-auth/refresh:
 *   post:
 *     tags:
 *       - PatientAuth
 *     summary: Refresh patient portal tokens
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       "200":
 *         description: Tokens refreshed
 *       "401":
 *         description: Invalid or expired refresh token
 */
router.post(
  "/refresh",
  validate({ body: patientRefreshTokenSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await refreshPatientSessionUseCase.execute(
        req.body.refreshToken,
      );
      successHandler(res, {
        data,
        message: "patient tokens refreshed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/patient-portal/change-password:
 *   post:
 *     tags:
 *       - PatientPortal
 *     summary: Change patient account password
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       "201":
 *         description: Password changed successfully
 *       "400":
 *         description: Validation error
 *       "401":
 *         description: Unauthorized or invalid patient auth context
 *       "403":
 *         description: Old password is incorrect
 */
protectedRouter.post(
  "/change-password",
  validate({ body: changePasswordSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientAccountId, tenantId } =
        req.patientAuth as PatientAuthContext;
      const payload = {
        ...req.body,
        patientAccountId,
        tenantId,
      };
      const data = await changePasswordUsecase.execute(payload);
      successHandler(res, {
        data,
        message: "password changed successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export {
  router as PatientAuthRouter,
  protectedRouter as PatientProtectedRouter,
};
