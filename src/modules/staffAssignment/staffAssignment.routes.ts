import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { staffAssignmentRepo, staffProfileRepo } from "../repo";
import { ForbiddenError, NotFoundError } from "../../errors";
import { db } from "../../shared/kernel/prisma";
import { RoleCode } from "../role/roleEnum";
import { AssignStaffUsecase } from "./application/assignStaff.usecase";
import { EndStaffAssignmentUsecase } from "./application/endStaffAssignment.usecase";
import { GetStaffAssignmentsUsecase } from "./application/getStaffAssignments.usecase";
import {
  assignStaffSchema,
  endStaffAssignmentSchema,
  getAssignmentsQuerySchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";

const router = Router();

const assignStaffUsecase = new AssignStaffUsecase(staffAssignmentRepo);
const endStaffAssignmentUsecase = new EndStaffAssignmentUsecase(
  staffAssignmentRepo,
);
const getStaffAssignmentsUsecase = new GetStaffAssignmentsUsecase(
  staffAssignmentRepo,
);

/**
 * @openapi
 * /api/v1/staff-assignment:
 *   post:
 *     tags:
 *       - Staff Assignment
 *     summary: Assign a staff member to a location
 *     description: >
 *       Creates a staff assignment scoped to the authenticated user's tenant.
 *       If isPrimary is true, any existing active primary assignment for the
 *       same staff profile is automatically unset within the same transaction.
 *     operationId: assignStaff
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - staffProfileId
 *               - locationId
 *             properties:
 *               staffProfileId:
 *                 type: string
 *                 format: uuid
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *               isPrimary:
 *                 type: boolean
 *                 default: false
 *               startDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "201":
 *         description: Staff assignment created successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Referenced location not found
 */
router.post(
  "/",
  validatePermission(PermissionCode.StaffAssignmentCreate),
  validate({ body: assignStaffSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = assignStaffSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await assignStaffUsecase.execute({
        ...req.body,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "staff assignment created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/staff-assignment:
 *   get:
 *     tags:
 *       - Staff Assignment
 *     summary: Get all staff assignments for a tenant
 *     operationId: getAllStaffAssignments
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
 *         name: isPrimary
 *         schema:
 *           type: string
 *           enum: ["true",  "false"]
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: string
 *           enum: ["true", "false"]
 *     responses:
 *       "200":
 *         description: Staff assignments retrieved successfully
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/",
  validatePermission(PermissionCode.StaffAssignmentRead),

  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = getAssignmentsQuerySchema.parse(req.query);
      const { tenantId } = req.auth as AuthContext;
      const { page, limit, departmentId, locationId, isActive, isPrimary } =
        parsed;

      const data = await getStaffAssignmentsUsecase.getAllTenantAssignments({
        page: Number(page),
        limit: Number(limit),
        locationId: locationId!,
        departmentId: departmentId!,
        isActive: isActive!,
        isPrimary: isPrimary!,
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
  },
);

/**
 * @openapi
 * /api/v1/staff-assignment/staff/{staffProfileId}:
 *   get:
 *     tags:
 *       - Staff Assignment
 *     summary: Get active assignments for a staff profile
 *     operationId: getActiveAssignmentsForStaff
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: staffProfileId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Active assignments retrieved successfully
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/me",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const profile = await staffProfileRepo.findByMembershipId(
        membershipId,
        tenantId,
      );
      if (!profile) {
        throw new NotFoundError("Staff profile not found for your account");
      }

      const data = await getStaffAssignmentsUsecase.getActiveForStaff(
        profile.id,
        tenantId,
        req.query.includeEnded !== "false",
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

router.get(
  "/staff/:staffProfileId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { staffProfileId } = req.params as { staffProfileId: string };
      const auth = req.auth as AuthContext;
      const { tenantId, membershipId, roles } = auth;

      const ownProfile = await staffProfileRepo.findByMembershipId(
        membershipId,
        tenantId,
      );
      const isSelf = ownProfile?.id === staffProfileId;
      const flatRole = (roles || []).flatMap((item) => [item.code, item.name]);
      const isPrivileged =
        auth.isSuperAdmin ||
        auth.membershipType === "OWNER" ||
        flatRole.includes(RoleCode.SUPER_ADMIN) ||
        flatRole.includes("SUPER_ADMIN") ||
        flatRole.includes("SUPER ADMIN") ||
        flatRole.includes("OWNER");

      if (!isSelf && !isPrivileged) {
        const granted = await db().role.findFirst({
          where: {
            tenantId,
            membershipRoles: { some: { membershipId } },
            rolePermissions: {
              some: {
                permission: {
                  code: {
                    in: [
                      PermissionCode.StaffAssignmentRead,
                      PermissionCode.StaffProfileRead,
                      PermissionCode.StaffProfileUpdate,
                    ],
                  },
                },
              },
            },
          },
          select: { id: true },
        });
        if (!granted) {
          throw new ForbiddenError(
            "You do not have permission to view staff assignments",
          );
        }
      }

      const data = await getStaffAssignmentsUsecase.getActiveForStaff(
        staffProfileId,
        tenantId,
        req.query.includeEnded !== "false",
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
 * /api/v1/staff-assignment/{id}/end:
 *   patch:
 *     tags:
 *       - Staff Assignment
 *     summary: End a staff assignment
 *     description: Marks an active assignment as ended with an optional end date.
 *     operationId: endStaffAssignment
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
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       "200":
 *         description: Staff assignment ended successfully
 *       "400":
 *         description: >
 *           Invalid request body, endDate before startDate, or assignment
 *           already ended
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff assignment not found
 */
router.patch(
  "/:id/end",
  validatePermission(PermissionCode.StaffAssignmentUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = endStaffAssignmentSchema.parse(req.body ?? {});
      const { tenantId } = req.auth as AuthContext;

      const data = await endStaffAssignmentUsecase.execute(
        id,
        tenantId,
        parsed.endDate,
      );
      successHandler(res, {
        data,
        message: "staff assignment ended successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/staff-assignment/make/primary/{staffAssignmentId}:
 *   patch:
 *     tags:
 *       - Staff Assignment
 *     summary: Mark a staff assignment as primary
 *     description: >
 *       Sets the given staff assignment as the primary assignment for its
 *       staff profile. Any other active primary assignment for the same
 *       staff profile is unset in the same operation.
 *     operationId: makeAssignmentPrimary
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: staffAssignmentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the staff assignment to mark as primary.
 *     responses:
 *       "201":
 *         description: Assignment marked as primary successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: operation successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     staffProfileId:
 *                       type: string
 *                       format: uuid
 *                     locationId:
 *                       type: string
 *                       format: uuid
 *                     departmentId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     isPrimary:
 *                       type: boolean
 *                       example: true
 *                     isActive:
 *                       type: boolean
 *                       example: true
 *                     startDate:
 *                       type: string
 *                       format: date-time
 *                     endDate:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff assignment not found
 */
router.patch(
  "/make/primary/:staffAssignmentId",
  validatePermission(PermissionCode.StaffAssignmentUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { staffAssignmentId } = req.params as unknown as {
        staffAssignmentId: string;
      };
      const { tenantId } = req.auth as AuthContext;

      const data = await assignStaffUsecase.makePrimary(
        staffAssignmentId,
        tenantId,
      );
      successHandler(res, {
        data,
        statusCode: 200,
        message: "operation successful",
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/staff-assignment/make/secondary/{staffAssignmentId}:
 *   patch:
 *     tags:
 *       - Staff Assignment
 *     summary: Mark a staff assignment as secondary
 *     description: >
 *       Unsets the primary flag on the given staff assignment, demoting it
 *       to a secondary assignment for its staff profile.
 *     operationId: makeAssignmentSecondary
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: staffAssignmentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the staff assignment to mark as secondary.
 *     responses:
 *       "201":
 *         description: Assignment marked as secondary successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: operation successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     staffProfileId:
 *                       type: string
 *                       format: uuid
 *                     locationId:
 *                       type: string
 *                       format: uuid
 *                     departmentId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     isPrimary:
 *                       type: boolean
 *                       example: false
 *                     isActive:
 *                       type: boolean
 *                       example: true
 *                     startDate:
 *                       type: string
 *                       format: date-time
 *                     endDate:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Staff assignment not found
 */
router.patch(
  "/make/secondary/:staffAssignmentId",
  validatePermission(PermissionCode.StaffAssignmentUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { staffAssignmentId } = req.params as unknown as {
        staffAssignmentId: string;
      };
      const { tenantId } = req.auth as AuthContext;

      const data = await assignStaffUsecase.makeSecondary(
        staffAssignmentId,
        tenantId,
      );
      successHandler(res, {
        data,
        statusCode: 200,
        message: "operation successful",
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as StaffAssignmentRouter };
