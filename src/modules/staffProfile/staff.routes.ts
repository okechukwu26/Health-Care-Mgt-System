import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { departmentRepo, locationRepo, staffProfileRepo } from "../repo";
import { CreateStaffProfileUsecase } from "./application/createStaffProfile.usecase";
import { UpdateStaffProfileUsecase } from "./application/updateStaffProfile.usecase";
import { TerminateStaffProfileUsecase } from "./application/terminateStaffProfile.usecase";
import { GetStaffProfileUsecase } from "./application/getStaffProfile.usecase";
import {
  createStaffProfileSchema,
  updateStaffProfileSchema,
  terminateStaffProfileSchema,
  getStaffQuerySchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { EmployeeNoService } from "./domain/staffProfile.employeeNo.service";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";

const router = Router();
const employeeNoService = new EmployeeNoService(staffProfileRepo);

const createStaffProfileUsecase = new CreateStaffProfileUsecase(
  staffProfileRepo,
  employeeNoService,
  locationRepo,
  departmentRepo,
);
const updateStaffProfileUsecase = new UpdateStaffProfileUsecase(
  staffProfileRepo,
);
const terminateStaffProfileUsecase = new TerminateStaffProfileUsecase(
  staffProfileRepo,
);
const getStaffProfileUsecase = new GetStaffProfileUsecase(staffProfileRepo);

/**
 * @openapi
 * /api/v1/staff-profile:
 *   post:
 *     tags:
 *       - Staff Profile
 *     summary: Create a staff profile
 *     description: >
 *       Creates a staff profile linked to a membership, scoped to the
 *       authenticated user's tenant. If departmentId is provided,
 *       locationId is also required.
 *     operationId: createStaffProfile
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - membershipId
 *               - employeeNo
 *             properties:
 *               membershipId:
 *                 type: string
 *                 format: uuid
 *               employeeNo:
 *                 type: string
 *                 example: EMP-00123
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *               jobTitle:
 *                 type: string
 *                 example: Staff Nurse
 *               specialty:
 *                 type: string
 *                 example: Cardiology
 *               licenseNumber:
 *                 type: string
 *               employmentType:
 *                 type: string
 *                 example: FULL_TIME
 *               hireDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "201":
 *         description: Staff profile created successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "409":
 *         description: A profile already exists for this membership, or duplicate employeeNo
 */
router.post(
  "/",
  validatePermission(PermissionCode.StaffProfileCreate),
  validate({ body: createStaffProfileSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = createStaffProfileSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await createStaffProfileUsecase.execute({
        ...req.body,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "staff profile created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/staff-profile:
 *   get:
 *     tags:
 *       - Staff Profile
 *     summary: Get all staff profiles for a tenant
 *     description: Returns a paginated list of staff profiles scoped to the authenticated user's tenant, with optional filters.
 *     operationId: getAllStaffProfiles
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
 *         name: isActive
 *         schema:
 *           type: string
 *           enum: ["true", "false"]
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
 *     responses:
 *       "200":
 *         description: Staff profiles retrieved successfully
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/",
  // validatePermission(PermissionCode.StaffProfileRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = getStaffQuerySchema.parse(req.query);

      const { tenantId } = req.auth as AuthContext;

      const { page, limit, search } = parsed as unknown as {
        page: number;
        limit: number;
        isActive: string;
        locationId: string;
        departmentId: string;
        search: string;
      };

      const data = await getStaffProfileUsecase.getAllTenantStaff({
        page: Number(page),
        limit: Number(limit),
        departmentId: parsed.departmentId!,
        locationId: parsed.locationId!,
        isActive: parsed.isActive!,
        tenantId,
        search,
      });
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
 * /api/v1/staff-profile/{id}:
 *   get:
 *     tags:
 *       - Staff Profile
 *     summary: Get a staff profile by ID
 *     operationId: getStaffProfileById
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
 *         description: Staff profile retrieved successfully
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff profile not found
 */
router.get("/me", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { membershipId, tenantId } = req.auth as AuthContext;

    const data = await getStaffProfileUsecase.getByMembershipId(
      membershipId,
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
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { tenantId } = req.auth as AuthContext;

    const data = await getStaffProfileUsecase.getById(id, tenantId);
    successHandler(res, {
      data,
      message: "okay",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/staff-profile/{id}:
 *   patch:
 *     tags:
 *       - Staff Profile
 *     summary: Update a staff profile's details
 *     operationId: updateStaffProfile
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
 *               jobTitle:
 *                 type: string
 *               specialty:
 *                 type: string
 *               licenseNumber:
 *                 type: string
 *               employmentType:
 *                 type: string
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       "200":
 *         description: Staff profile updated successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff profile not found
 */
router.patch(
  "/:id",
  validatePermission(PermissionCode.StaffProfileUpdate),
  validate({ body: updateStaffProfileSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };

      const { tenantId } = req.auth as AuthContext;

      const data = await updateStaffProfileUsecase.execute(
        id,
        tenantId,
        req.body,
      );
      successHandler(res, {
        data,
        message: "staff profile updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/staff-profile/{id}/terminate:
 *   patch:
 *     tags:
 *       - Staff Profile
 *     summary: Terminate a staff profile
 *     description: Marks a staff profile as inactive with an optional termination date.
 *     operationId: terminateStaffProfile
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
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               terminationDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "200":
 *         description: Staff profile terminated successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff profile not found
 */
router.patch(
  "/:id/terminate",
  validatePermission(PermissionCode.StaffProfileUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = terminateStaffProfileSchema.parse(req.body ?? {});
      const { tenantId } = req.auth as AuthContext;

      const data = await terminateStaffProfileUsecase.execute(
        id,
        tenantId,
        parsed.terminationDate,
      );
      successHandler(res, {
        data,
        message: "staff profile terminated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as StaffProfileRouter };
