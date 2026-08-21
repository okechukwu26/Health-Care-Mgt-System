import { Router, Request, Response, NextFunction } from "express";
import { PrismaPatientRepository } from "./infrastructure/prismaPatient.repository";

import { GetPatientUseCase } from "./application/getPatient.usecase";
import { RegisterPatientUsecase } from "./application/registerPatient.usecase";
import { locationRepo, patientRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { Gender, PatientStatus } from "../../generated/prisma/enums";
const router = Router();
const repo = new PrismaPatientRepository();
const registerPatient = new RegisterPatientUsecase(patientRepo, locationRepo);
const getPatient = new GetPatientUseCase(repo);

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
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId, membershipId } = req.auth as AuthContext;
    const data = await registerPatient.execute({
      ...req.body,
      tenantId,
      registeredByMembershipId: membershipId,
    });
    successHandler(res, {
      data,
      message: "patient regsitered",
      statusCode: 201,
    });
  } catch (err) {
    next(err);
  }
});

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
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { tenantId } = req.auth as AuthContext;
    const data = await getPatient.execute(id, tenantId);
    successHandler(res, {
      data,
      message: "patient returned",
      statusCode: 200,
    });
  } catch (err) {
    next(err);
  }
});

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
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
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
});

export { router as patientRouter };
