import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { DataSubjectRequestType } from "../../generated/prisma/enums";
import { consentAndDsrService } from "../compliance/consent-dsr.service";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import {
  patientAccountLoginSchema,
  patientAccountIdentifySchema,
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
import { appointmentRepo } from "../repo";
import { ManageAppointmentChangeRequestUsecase } from "../appointment/application/manageAppointmentChangeRequest.usecase";
import {
  appointmentChangeRequestSchema,
  cancelAppointmentSchema,
  respondToAppointmentChangeRequestSchema,
} from "../appointment/appointment.validation";
import { UpdateAppointmentStatusUsecase } from "../appointment/application/updateAppointmentStatus.usecase";
import { eventBus } from "../../shared/kernel/eventBus";
import { IdentifyPatientAccountUsecase } from "./application/identifyPatientAccount.usecase";
import { PatientRecordQueriesService } from "../patient/application/patientRecordQueries.service";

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
const manageAppointmentChangeRequestUsecase =
  new ManageAppointmentChangeRequestUsecase(appointmentRepo);
const updateAppointmentStatusUsecase = new UpdateAppointmentStatusUsecase(
  appointmentRepo,
);
const identifyPatientAccountUsecase = new IdentifyPatientAccountUsecase(hasher);
const patientRecordQueries = new PatientRecordQueriesService();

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
  "/identify",
  validate({ body: patientAccountIdentifySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await identifyPatientAccountUsecase.execute(req.body);
      successHandler(res, {
        data,
        message: "patient organizations returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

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

protectedRouter.get(
  "/billing-summary",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const invoices = await db().invoice.findMany({
        where: {
          patientId,
          tenantId,
          deletedAt: null,
          status: { in: ["PENDING", "PARTIALLY_PAID", "OVERDUE"] },
        },
        select: { balanceDue: true, currency: true },
      });
      const amountDue = invoices.reduce((total, invoice) => total + invoice.balanceDue, 0);
      successHandler(res, {
        data: {
          amountDue,
          invoiceCount: invoices.length,
          currency: invoices[0]?.currency ?? "NGN",
        },
        message: "billing summary returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.get(
  "/me",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const data = await db().patient.findFirst({
        where: { id: patientId, tenantId, deletedAt: null },
        select: {
          id: true, medicalRecordNo: true, firstName: true, lastName: true,
          email: true, phone: true, tenantId: true, bloodGroup: true, genotype: true, status: true,
        },
      });
      successHandler(res, { data, message: "patient profile returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.get(
  "/prescriptions",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const data = await patientRecordQueries.getPrescriptions(patientId, tenantId);
      successHandler(res, { data, message: "prescriptions returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.get(
  "/lab-results",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const data = await patientRecordQueries.getLabResults(patientId, tenantId);
      successHandler(res, { data, message: "lab results returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.get(
  "/appointments",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const data = await patientRecordQueries.getAppointments(patientId, tenantId);
      successHandler(res, { data, message: "appointments returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.post(
  "/appointments/:id/change-requests",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const parsed = appointmentChangeRequestSchema.parse(req.body);
      const { id } = req.params as { id: string };
      const data = await manageAppointmentChangeRequestUsecase.propose(
        id,
        tenantId,
        { type: "PATIENT", patientId },
        parsed,
      );
      eventBus.emit("appointment.changed", {
        appointmentId: id,
        action: "CHANGE_REQUESTED",
        tenantId,
      });
      successHandler(res, { data, message: "appointment change request sent", statusCode: 201 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.patch(
  "/appointments/:id/change-requests/:requestId/respond",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const { id, requestId } = req.params as { id: string; requestId: string };
      const parsed = respondToAppointmentChangeRequestSchema.parse(req.body);
      const data = await manageAppointmentChangeRequestUsecase.respond(
        requestId,
        tenantId,
        { type: "PATIENT", patientId },
        parsed,
      );
      if (data.changeRequest.appointmentId !== id) {
        throw new Error("Appointment change request does not belong to this appointment");
      }
      eventBus.emit("appointment.changed", {
        appointmentId: id,
        action: parsed.accept ? "CHANGE_ACCEPTED" : "CHANGE_REJECTED",
        tenantId,
      });
      successHandler(res, { data, message: "appointment change request answered", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.patch(
  "/appointments/:id/cancel",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const { id } = req.params as { id: string };
      const parsed = cancelAppointmentSchema.parse(req.body ?? {});
      const appointment = await appointmentRepo.findById(id, tenantId);
      if (!appointment || appointment.patientId !== patientId) {
        throw new Error("Appointment not found");
      }
      const data = await updateAppointmentStatusUsecase.cancel(id, tenantId, parsed.reason);
      eventBus.emit("appointment.changed", { appointmentId: id, action: "CANCELLED", tenantId });
      successHandler(res, { data, message: "appointment cancelled", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

const patientDsrSchema = z.object({
  type: z.nativeEnum(DataSubjectRequestType),
  details: z.string().trim().max(2000).optional(),
});

protectedRouter.get(
  "/privacy",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId } = req.patientAuth as PatientAuthContext;
      const [consents, requests] = await Promise.all([
        consentAndDsrService.listPatientConsents(tenantId, patientId),
        db().dataSubjectRequest.findMany({
          where: { tenantId, patientId },
          orderBy: { createdAt: "desc" },
        }),
      ]);
      successHandler(res, {
        data: { consents, requests },
        message: "Patient privacy records retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.post(
  "/privacy/dsr",
  validate({ body: patientDsrSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId, tenantId, patientAccountId } =
        req.patientAuth as PatientAuthContext;
      const account = await db().patientAccount.findUnique({
        where: { id: patientAccountId },
        select: { email: true },
      });
      const data = await consentAndDsrService.createDsr({
        tenantId,
        patientId,
        type: req.body.type,
        ...(account?.email ? { requestedByEmail: account.email } : {}),
        ...(req.body.details ? { details: req.body.details } : {}),
        actorUserId: "",
      });
      successHandler(res, {
        data,
        message: "Data subject request submitted",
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
