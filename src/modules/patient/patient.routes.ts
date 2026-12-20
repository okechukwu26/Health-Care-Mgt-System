import { Router, Request, Response, NextFunction } from "express";
import { GetPatientUseCase } from "./application/getPatient.usecase";
import { RegisterPatientUsecase } from "./application/registerPatient.usecase";
import {
  locationRepo,
  patientRepo,
  subscriptionEntitlementServiceRepo,
} from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { AuditAction, Gender, PatientStatus } from "../../generated/prisma/enums";
import { auditService } from "../compliance/audit.service";
import { validate } from "../../shared/middleware/validate";
import {
  registerPatientSchema,
  updatePatientSchema,
  updatePatientStatusSchema,
} from "./validation";
import { UpdatePatientUsecase } from "./application/updatePatient.usecase";
import { ChangePatientStatusUsecase } from "./application/changePatientStatus.usecase";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { PatientRecordQueriesService } from "./application/patientRecordQueries.service";
const router = Router();

const registerPatient = new RegisterPatientUsecase(
  patientRepo,
  locationRepo,
  subscriptionEntitlementServiceRepo,
);
const getPatient = new GetPatientUseCase(patientRepo);
const updatePatient = new UpdatePatientUsecase(patientRepo);
const changePatientStatus = new ChangePatientStatusUsecase(patientRepo);
const patientRecordQueries = new PatientRecordQueriesService();

/**
 * @openapi
 * /api/v1/patients:
 *   post:
 *     tags:
 *       - Patients
 *     summary: Register a new patient
 *     description: >
 *       Registers a new patient scoped to the authenticated user's tenant.
 *       The medical record number (MRN) is generated automatically by the
 *       system and does not need to be sent in the request body. tenantId
 *       and registeredByMembershipId are derived from the auth context.
 *     operationId: registerPatient
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - dateOfBirth
 *               - gender
 *               - primaryLocationId
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Adaeze
 *               lastName:
 *                 type: string
 *                 example: Okafor
 *               otherNames:
 *                 type: string
 *                 example: Chioma
 *               dateOfBirth:
 *                 type: string
 *                 format: date-time
 *               gender:
 *                 type: string
 *                 enum:
 *                   - MALE
 *                   - FEMALE
 *                   - OTHER
 *                   - UNDISCLOSED
 *                 example: FEMALE
 *               maritalStatus:
 *                 type: string
 *                 example: SINGLE
 *               bloodGroup:
 *                 type: string
 *                 example: O+
 *               genotype:
 *                 type: string
 *                 example: AA
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: adaeze.okafor@example.com
 *               address:
 *                 type: string
 *                 example: 12 Bourdillon Road
 *               nationality:
 *                 type: string
 *                 example: Nigerian
 *               language:
 *                 type: string
 *                 example: English
 *               religion:
 *                 type: string
 *                 example: Christianity
 *               city:
 *                 type: string
 *                 example: Ikoyi
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *               postalCode:
 *                 type: string
 *                 example: "101233"
 *               country:
 *                 type: string
 *                 example: Nigeria
 *               primaryLocationId:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the location the patient is being registered at.
 *     responses:
 *       "201":
 *         description: Patient registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient regsitered
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     firstName:
 *                       type: string
 *                       example: Adaeze
 *                     lastName:
 *                       type: string
 *                       example: Okafor
 *                     otherNames:
 *                       type: string
 *                       nullable: true
 *                     dateOfBirth:
 *                       type: string
 *                       format: date-time
 *                     gender:
 *                       type: string
 *                       example: FEMALE
 *                     maritalStatus:
 *                       type: string
 *                       nullable: true
 *                     bloodGroup:
 *                       type: string
 *                       nullable: true
 *                     genotype:
 *                       type: string
 *                       nullable: true
 *                     phone:
 *                       type: string
 *                       nullable: true
 *                     email:
 *                       type: string
 *                       nullable: true
 *                     address:
 *                       type: string
 *                       nullable: true
 *                     nationality:
 *                       type: string
 *                       nullable: true
 *                     language:
 *                       type: string
 *                       nullable: true
 *                     religion:
 *                       type: string
 *                       nullable: true
 *                     city:
 *                       type: string
 *                       nullable: true
 *                     stateProvince:
 *                       type: string
 *                       nullable: true
 *                     postalCode:
 *                       type: string
 *                       nullable: true
 *                     country:
 *                       type: string
 *                       nullable: true
 *                     primaryLocationId:
 *                       type: string
 *                       format: uuid
 *                     registeredByMembershipId:
 *                       type: string
 *                       format: uuid
 *                     status:
 *                       type: string
 *                       example: ACTIVE
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body, or primaryLocationId does not reference a valid location
 *       "401":
 *         description: Unauthorized
 */
router.post(
  "/",
  validatePermission(PermissionCode.PatientRegister),
  validate({ body: registerPatientSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId, userId } = req.auth as AuthContext;
      const data = await registerPatient.execute({
        ...req.body,
        tenantId,
        registeredByMembershipId: membershipId,
      });
      auditService
        .record({
          tenantId,
          actorUserId: userId,
          action: AuditAction.CREATE,
          entityType: "Patient",
          entityId: (data as any).id,
          summary: "Patient registered",
        })
        .catch(() => {});
      successHandler(res, {
        data,
        message: "patient regsitered",
        statusCode: 201,
      });
    } catch (err) {
      next(err);
    }
  },
);

/**
 * @openapi
 * /api/v1/patients/{id}:
 *   get:
 *     tags:
 *       - Patients
 *     summary: Get a patient by ID
 *     description: Returns a single patient scoped to the authenticated user's tenant.
 *     operationId: getPatientById
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to retrieve.
 *     responses:
 *       "200":
 *         description: Patient retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient returned
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     firstName:
 *                       type: string
 *                       example: Adaeze
 *                     lastName:
 *                       type: string
 *                       example: Okafor
 *                     dateOfBirth:
 *                       type: string
 *                       format: date-time
 *                     gender:
 *                       type: string
 *                       example: FEMALE
 *                     status:
 *                       type: string
 *                       example: ACTIVE
 *                     primaryLocationId:
 *                       type: string
 *                       format: uuid
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.get("/:id", validatePermission(PermissionCode.PatientRead), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { tenantId, userId } = req.auth as AuthContext;
    const data = await getPatient.execute(id, tenantId);
    auditService
      .record({
        tenantId,
        actorUserId: userId,
        action: AuditAction.VIEW,
        entityType: "Patient",
        entityId: id,
        summary: "Viewed patient profile",
      })
      .catch(() => {});
    successHandler(res, {
      data,
      message: "patient returned",
      statusCode: 200,
    });
  } catch (err) {
    next(err);
  }
});

router.get(
  "/:id/appointments",
  validatePermission(PermissionCode.PatientRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await patientRecordQueries.getAppointments(id, tenantId);
      successHandler(res, { data, message: "patient appointments returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/:id/prescriptions",
  validatePermission(PermissionCode.PatientRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await patientRecordQueries.getPrescriptions(id, tenantId);
      successHandler(res, { data, message: "patient prescriptions returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/:id/lab-results",
  validatePermission(PermissionCode.PatientRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await patientRecordQueries.getLabResults(id, tenantId);
      successHandler(res, { data, message: "patient lab results returned", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patients:
 *   get:
 *     tags:
 *       - Patients
 *     summary: Get all patients for a tenant
 *     description: >
 *       Returns a paginated list of patients scoped to the authenticated
 *       user's tenant, with optional filters by name/MRN search, gender,
 *       location, registering staff member, and status.
 *     operationId: getAllPatients
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         example: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         example: 20
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter patients by first name, last name, or medical record number.
 *         example: Okafor
 *       - in: query
 *         name: gender
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - MALE
 *             - FEMALE
 *             - OTHER
 *             - UNDISCLOSED
 *         example: FEMALE
 *       - in: query
 *         name: locationId
 *         required: false
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by the patient's primary location.
 *       - in: query
 *         name: createdById
 *         required: false
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by the membership ID of the staff member who registered the patient.
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - ACTIVE
 *             - INACTIVE
 *             - DECEASED
 *         example: ACTIVE
 *     responses:
 *       "200":
 *         description: Patients retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient returned
 *                 data:
 *                   type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           tenantId:
 *                             type: string
 *                             format: uuid
 *                           medicalRecordNo:
 *                             type: string
 *                             example: MRN-2026-000042
 *                           firstName:
 *                             type: string
 *                             example: Adaeze
 *                           lastName:
 *                             type: string
 *                             example: Okafor
 *                           dateOfBirth:
 *                             type: string
 *                             format: date-time
 *                           gender:
 *                             type: string
 *                             example: FEMALE
 *                           status:
 *                             type: string
 *                             example: ACTIVE
 *                           primaryLocationId:
 *                             type: string
 *                             format: uuid
 *                             nullable: true
 *                           registeredByMembershipId:
 *                             type: string
 *                             format: uuid
 *                             nullable: true
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *                     meta:
 *                       type: object
 *                       properties:
 *                         page:
 *                           type: integer
 *                           example: 1
 *                         limit:
 *                           type: integer
 *                           example: 20
 *                         total:
 *                           type: integer
 *                           example: 138
 *                         totalPages:
 *                           type: integer
 *                           example: 7
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/",
  validatePermission(PermissionCode.PatientRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, search, gender, locationId, status, createdById } =
        req.query as unknown as {
          page: number;
          limit: number;
          search: string;
          gender: Gender;
          locationId: string;
          createdById: string;
          status: PatientStatus;
        };
      const { tenantId } = req.auth as AuthContext;
      const data = await getPatient.getAllPatientTenant({
        page: Number(page),
        limit: Number(limit),
        search,
        gender,
        locationId,
        createdById,
        tenantId,
        status,
      });
      successHandler(res, {
        data,
        message: "patient returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/patients/{id}:
 *   patch:
 *     tags:
 *       - Patients
 *     summary: Update a patient's demographic details
 *     description: >
 *       Updates one or more demographic fields for a patient scoped to the
 *       authenticated user's tenant. All fields are optional; only the
 *       fields provided are updated.
 *     operationId: updatePatient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to update.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Adaeze
 *               lastName:
 *                 type: string
 *                 example: Okafor
 *               otherNames:
 *                 type: string
 *                 example: Chioma
 *               dateOfBirth:
 *                 type: string
 *                 format: date-time
 *               gender:
 *                 type: string
 *                 enum:
 *                   - MALE
 *                   - FEMALE
 *                   - OTHER
 *                   - UNDISCLOSED
 *               bloodGroup:
 *                 type: string
 *                 example: O+
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: adaeze.okafor@example.com
 *               address:
 *                 type: string
 *                 example: 12 Bourdillon Road
 *               addressLine2:
 *                 type: string
 *                 example: Off Awolowo Road
 *               city:
 *                 type: string
 *                 example: Ikoyi
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *               postalCode:
 *                 type: string
 *                 example: "101233"
 *               country:
 *                 type: string
 *                 example: Nigeria
 *               nationality:
 *                 type: string
 *                 example: Nigerian
 *               language:
 *                 type: string
 *                 example: English
 *               religion:
 *                 type: string
 *                 example: Christianity
 *               primaryLocationId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       "200":
 *         description: Patient updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     firstName:
 *                       type: string
 *                       example: Adaeze
 *                     lastName:
 *                       type: string
 *                       example: Okafor
 *                     dateOfBirth:
 *                       type: string
 *                       format: date-time
 *                     gender:
 *                       type: string
 *                       example: FEMALE
 *                     status:
 *                       type: string
 *                       example: ACTIVE
 *                     primaryLocationId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.patch(
  "/:id",
  validatePermission(PermissionCode.PatientUpdate),
  validate({ body: updatePatientSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await updatePatient.execute(id, tenantId, req.body);
      successHandler(res, {
        data,
        message: "patient updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.put(
  "/:id",
  validatePermission(PermissionCode.PatientUpdate),
  validate({ body: updatePatientSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await updatePatient.execute(id, tenantId, req.body);
      successHandler(res, {
        data,
        message: "patient updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.patch(
  "/:id/status",
  validatePermission(PermissionCode.PatientUpdate),
  validate({ body: updatePatientStatusSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await changePatientStatus.changeStatus(id, tenantId, req.body.status);
      successHandler(res, {
        data,
        message: `patient status updated to ${req.body.status}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/patients/{id}/mark-active:
 *   patch:
 *     tags:
 *       - Patients
 *     summary: Mark a patient as active
 *     description: Sets a patient's status to ACTIVE, scoped to the authenticated user's tenant.
 *     operationId: markPatientActive
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to update.
 *     responses:
 *       "200":
 *         description: Patient marked as active successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient marked as active
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     status:
 *                       type: string
 *                       example: ACTIVE
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.patch(
  "/:id/mark-active",
  validatePermission(PermissionCode.PatientPortalReactivate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await changePatientStatus.markActive(id, tenantId);
      successHandler(res, {
        data,
        message: "patient marked as active",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patients/{id}/mark-inactive:
 *   patch:
 *     tags:
 *       - Patients
 *     summary: Mark a patient as inactive
 *     description: Sets a patient's status to INACTIVE, scoped to the authenticated user's tenant.
 *     operationId: markPatientInactive
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to update.
 *     responses:
 *       "200":
 *         description: Patient marked as inactive successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient marked as inactive
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     status:
 *                       type: string
 *                       example: INACTIVE
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.patch(
  "/:id/mark-inactive",
  validatePermission(PermissionCode.PatientDeactivate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await changePatientStatus.markInactive(id, tenantId);
      successHandler(res, {
        data,
        message: "patient marked as inactive",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/patients/{id}/mark-deceased:
 *   patch:
 *     tags:
 *       - Patients
 *     summary: Mark a patient as deceased
 *     description: >
 *       Sets a patient's status to DECEASED, scoped to the authenticated
 *       user's tenant. This is a clinical status change, not a soft delete
 *       — the patient record remains fully accessible. Fails if the
 *       patient is already marked as deceased.
 *     operationId: markPatientDeceased
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to update.
 *     responses:
 *       "200":
 *         description: Patient marked as deceased successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient marked as deceased
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     status:
 *                       type: string
 *                       example: DECEASED
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Patient is already marked as deceased
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.patch(
  "/:id/mark-deceased",
  validatePermission(PermissionCode.PatientUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await changePatientStatus.markDeceased(id, tenantId);
      successHandler(res, {
        data,
        message: "patient marked as deceased",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/patients/{id}:
 *   delete:
 *     tags:
 *       - Patients
 *     summary: Delete patient
 *     description: >
 *       Sets a patient's status to DECEASED, scoped to the authenticated
 *       user's tenant. This is a clinical status change, not a soft delete
 *       — the patient record remains fully accessible. Fails if the
 *       patient is already marked as deceased.
 *     operationId: markPatientDeceased
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the patient to update.
 *     responses:
 *       "200":
 *         description: Patient marked as deceased successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: patient marked as deceased
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     medicalRecordNo:
 *                       type: string
 *                       example: MRN-2026-000042
 *                     status:
 *                       type: string
 *                       example: DECEASED
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Patient is already marked as deceased
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Patient not found
 */
router.delete(
  "/:id",
  validatePermission(PermissionCode.PatientDelete),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await changePatientStatus.deletePatient(id, tenantId);
      successHandler(res, {
        data,
        message: "patient deleted",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as patientRouter };
