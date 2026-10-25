import { RecordVitalSignUsecase } from "./../vitalSign/application/recordVitalSign.usecase";
import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import {
  encounterRepo,
  vitalSignRepo,
  diagnosesRepo,
  appointmentRepo,
  patientRepo,
} from "../repo";
import { StartEncounterUsecase } from "./application/startEncounter.usecase";
import { UpdateEncounterNotesUsecase } from "./application/updateEncounterNotes.usecase";
import { CloseEncounterUsecase } from "./application/closeEncounter.usecase";
import { GetEncounterUsecase } from "./application/getEncounter.usecase";

import {
  startEncounterSchema,
  updateEncounterNotesSchema,
  getEncountersQuerySchema,
} from "./validation";

import { recordVitalSignSchema } from "../vitalSign/validation";
import { RecordDiagnosesUsecase } from "../diagnoses/application/recordDiagnoses.usecase";
import { recordDiagnosesSchema } from "../diagnoses/validation";

const router = Router();

const startEncounterUsecase = new StartEncounterUsecase(
  encounterRepo,
  appointmentRepo,
  patientRepo,
);
const updateEncounterNotesUsecase = new UpdateEncounterNotesUsecase(
  encounterRepo,
  appointmentRepo,
);
const closeEncounterUsecase = new CloseEncounterUsecase(
  encounterRepo,
  appointmentRepo,
);
const getEncounterUsecase = new GetEncounterUsecase(
  encounterRepo,
  vitalSignRepo,
  diagnosesRepo,
);
const recordVitalSignUsecase = new RecordVitalSignUsecase(
  vitalSignRepo,
  encounterRepo,
);
const recordDiagnosesUsecase = new RecordDiagnosesUsecase(
  diagnosesRepo,
  encounterRepo,
);
/**
 * @openapi
 * /api/v1/encounters:
 *   post:
 *     tags:
 *       - Encounters
 *     summary: Start a new clinical encounter
 *     description: >
 *       Starts an encounter scoped to the authenticated user's tenant. If
 *       appointmentId is provided and an encounter already exists for it,
 *       that existing encounter is returned instead of creating a
 *       duplicate. Starting an encounter from a CHECKED_IN appointment
 *       automatically transitions the appointment to IN_PROGRESS.
 *     operationId: startEncounter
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
 *               - locationId
 *             properties:
 *               patientId:
 *                 type: string
 *                 format: uuid
 *               appointmentId:
 *                 type: string
 *                 format: uuid
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *               clinicianId:
 *                 type: string
 *                 format: uuid
 *               type:
 *                 type: string
 *                 enum:
 *                   - OUTPATIENT
 *                   - INPATIENT
 *                   - EMERGENCY
 *                   - FOLLOW_UP
 *                   - TELEMEDICINE
 *                 default: OUTPATIENT
 *               chiefComplaint:
 *                 type: string
 *                 example: Persistent cough and fever for 3 days
 *     responses:
 *       "201":
 *         description: Encounter started successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: encounter started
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
 *                     appointmentId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     locationId:
 *                       type: string
 *                       format: uuid
 *                     departmentId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     clinicianId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     type:
 *                       type: string
 *                       example: OUTPATIENT
 *                     status:
 *                       type: string
 *                       example: OPEN
 *                     chiefComplaint:
 *                       type: string
 *                       nullable: true
 *                     startedAt:
 *                       type: string
 *                       format: date-time
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Referenced appointment not found
 */

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = startEncounterSchema.parse(req.body);
    const { tenantId, userId } = req.auth as AuthContext;
    const data = await startEncounterUsecase.execute({
      ...parsed,
      tenantId,
      actorUserId: userId,
    });
    successHandler(res, {
      data,
      message: "encounter started",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});
/**
 * @openapi
 * /api/v1/encounters:
 *   get:
 *     tags:
 *       - Encounters
 *     summary: Get all encounters for a tenant
 *     description: >
 *       Returns a paginated list of encounters scoped to the authenticated
 *       user's tenant, filterable by location, department, clinician,
 *       status, and type.
 *     operationId: getAllEncounters
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: locationId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: clinicianId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum:
 *             - OPEN
 *             - CLOSED
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum:
 *             - OUTPATIENT
 *             - INPATIENT
 *             - EMERGENCY
 *             - FOLLOW_UP
 *             - TELEMEDICINE
 *     responses:
 *       "200":
 *         description: Encounters retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: okay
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
 *                           patientId:
 *                             type: string
 *                             format: uuid
 *                           status:
 *                             type: string
 *                             example: OPEN
 *                           type:
 *                             type: string
 *                             example: OUTPATIENT
 *                           startedAt:
 *                             type: string
 *                             format: date-time
 *                     meta:
 *                       type: object
 *                       properties:
 *                         page:
 *                           type: integer
 *                         limit:
 *                           type: integer
 *                         total:
 *                           type: integer
 *                         totalPages:
 *                           type: integer
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = getEncountersQuerySchema.parse(req.query);
    const { tenantId } = req.auth as AuthContext;
    const data = await getEncounterUsecase.getAllTenantEncounters({
      limit: Number(parsed.limit),
      page: Number(parsed.page),
      clinicianId: parsed.clinicianId!,
      departmentId: parsed.departmentId!,
      locationId: parsed.locationId!,
      status: parsed.status!,
      type: parsed.type!,
      search: parsed.search,
      tenantId,
    });
    successHandler(res, { data, message: "okay", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});
/**
 * @openapi
 * /api/v1/encounters/{id}:
 *   get:
 *     tags:
 *       - Encounters
 *     summary: Get an encounter by ID, including vitals and diagnoses
 *     operationId: getEncounterById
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
 *         description: Encounter retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: okay
 *                 data:
 *                   type: object
 *                   properties:
 *                     encounter:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           format: uuid
 *                         patientId:
 *                           type: string
 *                           format: uuid
 *                         status:
 *                           type: string
 *                           example: OPEN
 *                         type:
 *                           type: string
 *                           example: OUTPATIENT
 *                         chiefComplaint:
 *                           type: string
 *                           nullable: true
 *                         history:
 *                           type: string
 *                           nullable: true
 *                         examinationNotes:
 *                           type: string
 *                           nullable: true
 *                         assessment:
 *                           type: string
 *                           nullable: true
 *                         plan:
 *                           type: string
 *                           nullable: true
 *                         followUpDate:
 *                           type: string
 *                           format: date-time
 *                           nullable: true
 *                         startedAt:
 *                           type: string
 *                           format: date-time
 *                         endedAt:
 *                           type: string
 *                           format: date-time
 *                           nullable: true
 *                     vitalSigns:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           temperature:
 *                             type: number
 *                             nullable: true
 *                           pulse:
 *                             type: integer
 *                             nullable: true
 *                           systolic:
 *                             type: integer
 *                             nullable: true
 *                           diastolic:
 *                             type: integer
 *                             nullable: true
 *                           spo2:
 *                             type: integer
 *                             nullable: true
 *                           bmi:
 *                             type: number
 *                             nullable: true
 *                           recordedAt:
 *                             type: string
 *                             format: date-time
 *                     diagnoses:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           name:
 *                             type: string
 *                             example: Acute bronchitis
 *                           code:
 *                             type: string
 *                             nullable: true
 *                           isPrimary:
 *                             type: boolean
 *                           type:
 *                             type: string
 *                             example: PROVISIONAL
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Encounter not found
 */

router.get(
  "/appointment/:appointmentId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { appointmentId } = req.params as { appointmentId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await getEncounterUsecase.getByAppointmentId(appointmentId, tenantId);
      successHandler(res, { data, message: "okay", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { tenantId } = req.auth as AuthContext;
    const data = await getEncounterUsecase.getById(id, tenantId);
    successHandler(res, { data, message: "okay", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/encounters/patient/{patientId}:
 *   get:
 *     tags:
 *       - Encounters
 *     summary: Get all encounters for a patient
 *     description: Returns the full encounter history for a patient, most recent first.
 *     operationId: getEncountersForPatient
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
 *         description: Patient encounters retrieved successfully
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/patient/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await getEncounterUsecase.getForPatient(patientId, tenantId);
      successHandler(res, { data, message: "okay", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/encounters/{id}/notes:
 *   patch:
 *     tags:
 *       - Encounters
 *     summary: Update clinical notes on an open encounter
 *     description: >
 *       Updates chief complaint, history, examination notes, assessment,
 *       plan, or follow-up date. Fails if the encounter is already closed.
 *     operationId: updateEncounterNotes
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
 *               chiefComplaint:
 *                 type: string
 *               history:
 *                 type: string
 *               examinationNotes:
 *                 type: string
 *               assessment:
 *                 type: string
 *               plan:
 *                 type: string
 *               followUpDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "200":
 *         description: Encounter notes updated successfully
 *       "400":
 *         description: Invalid request body, or encounter is already closed
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Encounter not found
 */

router.patch(
  "/:id/notes",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = updateEncounterNotesSchema.parse(req.body);
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await updateEncounterNotesUsecase.execute(
        id,
        tenantId,
        {
          assessment: parsed.assessment!,
          chiefComplaint: parsed.chiefComplaint!,
          examinationNotes: parsed.examinationNotes!,
          followUpDate: parsed.followUpDate!,
          history: parsed.history!,
          plan: parsed.plan!,
        },
        userId,
      );
      successHandler(res, {
        data,
        message: "encounter notes updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/encounters/{id}/close:
 *   patch:
 *     tags:
 *       - Encounters
 *     summary: Close an encounter
 *     description: >
 *       Closes an open encounter and, if it's linked to an IN_PROGRESS
 *       appointment, automatically marks that appointment as COMPLETED in
 *       the same transaction.
 *     operationId: closeEncounter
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
 *         description: Encounter closed successfully
 *       "400":
 *         description: Encounter is already closed
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Encounter not found
 */

router.patch(
  "/:id/close",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await closeEncounterUsecase.execute(id, tenantId, userId);
      successHandler(res, {
        data,
        message: "encounter closed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/encounters/{id}/vitals:
 *   post:
 *     tags:
 *       - Vital Signs
 *     summary: Record vital signs for an encounter
 *     description: >
 *       Records a set of vital signs for an open encounter. Fails if the
 *       encounter is already closed. BMI is computed automatically from
 *       weightKg and heightCm when both are provided.
 *     operationId: recordVitalSign
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the encounter these vitals belong to.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               temperature:
 *                 type: number
 *                 example: 37.5
 *                 description: Temperature in °C.
 *               pulse:
 *                 type: integer
 *                 example: 78
 *                 description: Pulse rate in beats per minute.
 *               respiration:
 *                 type: integer
 *                 example: 16
 *                 description: Respiratory rate in breaths per minute.
 *               systolic:
 *                 type: integer
 *                 example: 120
 *               diastolic:
 *                 type: integer
 *                 example: 80
 *               spo2:
 *                 type: integer
 *                 example: 98
 *                 description: Oxygen saturation percentage.
 *               weightKg:
 *                 type: number
 *                 example: 70.5
 *               heightCm:
 *                 type: number
 *                 example: 172
 *     responses:
 *       "201":
 *         description: Vital signs recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: vitals recorded
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     encounterId:
 *                       type: string
 *                       format: uuid
 *                     patientId:
 *                       type: string
 *                       format: uuid
 *                     temperature:
 *                       type: number
 *                       nullable: true
 *                       example: 37.5
 *                     pulse:
 *                       type: integer
 *                       nullable: true
 *                       example: 78
 *                     respiration:
 *                       type: integer
 *                       nullable: true
 *                       example: 16
 *                     systolic:
 *                       type: integer
 *                       nullable: true
 *                       example: 120
 *                     diastolic:
 *                       type: integer
 *                       nullable: true
 *                       example: 80
 *                     spo2:
 *                       type: integer
 *                       nullable: true
 *                       example: 98
 *                     weightKg:
 *                       type: number
 *                       nullable: true
 *                       example: 70.5
 *                     heightCm:
 *                       type: number
 *                       nullable: true
 *                       example: 172
 *                     bmi:
 *                       type: number
 *                       nullable: true
 *                       example: 23.83
 *                     recordedAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body, or encounter is already closed
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Encounter not found
 */
router.post(
  "/:id/vitals",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = recordVitalSignSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;
      const { patientId } = req.body as { patientId: string }; // or fetch from encounter
      const data = await recordVitalSignUsecase.execute({
        diastolic: parsed.diastolic!,
        heightCm: parsed.heightCm!,
        pulse: parsed.pulse!,
        respiration: parsed.respiration!,
        spo2: parsed.spo2!,
        systolic: parsed.systolic!,
        temperature: parsed.temperature!,
        weightKg: parsed.weightKg!,
        encounterId: id,
        patientId,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "vitals recorded",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/encounters/vitals/patient/{patientId}:
 *   get:
 *     tags:
 *       - Vital Signs
 *     summary: Get recent vital signs for a patient
 *     description: >
 *       Returns a patient's most recent vital sign records across all
 *       encounters, most recent first. Useful for trend charts.
 *     operationId: getVitalSignsForPatient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       "200":
 *         description: Vital signs retrieved successfully
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/vitals/patient/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { page, limit } = req.query as unknown as {
        page: number;
        limit: number;
      };

      const { tenantId } = req.auth as AuthContext;
      const data = await recordVitalSignUsecase.getPatientVitals({
        patientId,
        tenantId,
        page,
        limit,
      });

      successHandler(res, {
        data,
        message: "vitals recorded",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/encounters/{id}/diagnoses:
 *   post:
 *     tags:
 *       - Diagnoses
 *     summary: Record a diagnoses for an encounter
 *     description: >
 *       Records a Diagnoses on an open encounter. If isPrimary is true,
 *       any existing primary Diagnoses for the same encounter is
 *       automatically unset within the same transaction. Fails if the
 *       encounter is already closed.
 *     operationId: recordDiagnoses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the encounter this Diagnoses belongs to.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Acute bronchitis
 *               code:
 *                 type: string
 *                 example: J20.9
 *                 description: ICD-10/11 code, if available.
 *               notes:
 *                 type: string
 *                 example: Symptoms consistent with viral etiology
 *               isPrimary:
 *                 type: boolean
 *                 default: false
 *               type:
 *                 type: string
 *                 enum:
 *                   - PROVISIONAL
 *                   - FINAL
 *                 default: PROVISIONAL
 *     responses:
 *       "201":
 *         description: Diagnoses recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Diagnoses recorded
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     encounterId:
 *                       type: string
 *                       format: uuid
 *                     patientId:
 *                       type: string
 *                       format: uuid
 *                     name:
 *                       type: string
 *                       example: Acute bronchitis
 *                     code:
 *                       type: string
 *                       nullable: true
 *                       example: J20.9
 *                     notes:
 *                       type: string
 *                       nullable: true
 *                     isPrimary:
 *                       type: boolean
 *                       example: false
 *                     type:
 *                       type: string
 *                       example: PROVISIONAL
 *                     diagnosedAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body, or encounter is already closed
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Encounter not found
 */

router.post(
  "/:id/diagnoses",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = recordDiagnosesSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await recordDiagnosesUsecase.execute({
        name: parsed.name!,
        code: parsed.code!,
        isPrimary: parsed.isPrimary!,
        notes: parsed.notes!,
        type: parsed.type!,
        encounterId: id,

        tenantId,
      });
      successHandler(res, {
        data,
        message: "diagnoses recorded",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/encounters/Diagnoses/patient/{patientId}:
 *   get:
 *     tags:
 *       - Vital Signs
 *     summary: Get recent vital signs for a patient
 *     description: >
 *       Returns a patient's most recent vital sign records across all
 *       encounters, most recent first. Useful for trend charts.
 *     operationId: getVitalSignsForPatient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       "200":
 *         description: Vital signs retrieved successfully
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/vitals/patient/:patientId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { page, limit } = req.query as unknown as {
        page: number;
        limit: number;
      };

      const { tenantId } = req.auth as AuthContext;
      const data = await recordVitalSignUsecase.getPatientVitals({
        patientId,
        tenantId,
        page,
        limit,
      });

      successHandler(res, {
        data,
        message: "vitals recorded",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as EncounterRouter };
