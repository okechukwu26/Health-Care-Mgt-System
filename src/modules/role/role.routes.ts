import { NextFunction, Request, Response, Router } from "express";
import { createRoleUsecase } from "./application/createRole.usecase";
import { roleRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { GetRoles } from "./application/getRole";
import { AssignUsecase } from "./application/assignRole.usecase";
import { UpdateRoleUsecase } from "./application/updateRole.usecase";
import { validate } from "../../shared/middleware/validate";
import {
  createRoleSchema,
  permissionIdsSchema,
  updateRoleSchema,
} from "./validation";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "./permission.enum";
import { DeleteRoleUsecase } from "./application/delete.usecase";

const router = Router();
const createRoleUseCase = new createRoleUsecase(roleRepo);
const getRoleUsecase = new GetRoles(roleRepo);
const assignUsecase = new AssignUsecase(roleRepo);
const updateRoleUsecase = new UpdateRoleUsecase(roleRepo);
const deleteUsecase = new DeleteRoleUsecase(roleRepo);

/**
 * @openapi
 * /api/v1/role:
 *   post:
 *     tags:
 *       - Roles
 *     summary: Create a new role
 *     description: >
 *       Creates a custom role scoped to the authenticated user's tenant.
 *       tenantId is derived from the auth context and does not need to be
 *       sent in the request body.
 *     operationId: createRole
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 description: Display name of the role.
 *                 example: Ward Supervisor
 *               code:
 *                 type: string
 *                 description: Unique code identifying the role within the tenant.
 *                 example: WARD_SUPERVISOR
 *               description:
 *                 type: string
 *                 description: Description of what the role is for.
 *                 example: Oversees ward staff scheduling and patient assignments.
 *     responses:
 *       "201":
 *         description: Role created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: role created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     name:
 *                       type: string
 *                       example: Ward Supervisor
 *                     code:
 *                       type: string
 *                       example: WARD_SUPERVISOR
 *                     description:
 *                       type: string
 *                       example: Oversees ward staff scheduling and patient assignments.
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     isSystem:
 *                       type: boolean
 *                       example: false
 *                     isEditable:
 *                       type: boolean
 *                       example: true
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *       "409":
 *         description: A role with this code already exists in the tenant
 */
router.post(
  "/",
  validatePermission(PermissionCode.RoleWrite),
  validate({ body: createRoleSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const payload = {
        ...req.body,
        tenantId,
      };

      const data = await createRoleUseCase.execute(payload);
      successHandler(res, {
        data,
        message: "role created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/role:
 *   get:
 *     tags:
 *       - Roles
 *     summary: Get all roles for a tenant
 *     description: >
 *       Returns a paginated list of roles scoped to the authenticated
 *       user's tenant, with optional filtering by name search and
 *       system-role flag.
 *     operationId: getAllRoles
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter roles whose name contains this string.
 *         example: supervisor
 *       - in: query
 *         name: isSystem
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - "true"
 *             - "false"
 *         description: Filter by whether the role is a system-defined role.
 *         example: "false"
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number to retrieve.
 *         example: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         description: Number of roles to return per page.
 *         example: 20
 *     responses:
 *       "200":
 *         description: Roles retrieved successfully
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
 *                           name:
 *                             type: string
 *                             example: Ward Supervisor
 *                           code:
 *                             type: string
 *                             example: WARD_SUPERVISOR
 *                           description:
 *                             type: string
 *                             example: Oversees ward staff scheduling and patient assignments.
 *                           tenantId:
 *                             type: string
 *                             format: uuid
 *                           isSystem:
 *                             type: boolean
 *                             example: false
 *                           isEditable:
 *                             type: boolean
 *                             example: true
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
 *                           example: 42
 *                         totalPages:
 *                           type: integer
 *                           example: 3
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 */
router.get(
  "/",
  validatePermission(PermissionCode.RoleRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { search, isSystem, page, limit } = req.query as unknown as {
        search: string;
        isSystem: string;
        page: number;
        limit: number;
      };
      const { tenantId } = req.auth as AuthContext;

      const data = await getRoleUsecase.getAllRoles({
        page: Number(page),
        limit: Number(limit),
        search,
        isSystem,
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
 * /api/v1/role/{roleId}/permissions:
 *   post:
 *     tags:
 *       - Roles
 *     summary: Assign one or more permissions to a role
 *     description: >
 *       Assigns a batch of permissions to a role scoped to the authenticated
 *       user's tenant. Permissions already assigned are skipped rather than
 *       causing the whole request to fail; the response reports which
 *       permissions were newly assigned versus already present. System roles
 *       and non-editable roles cannot be modified.
 *     operationId: assignPermissionsToRole
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the role to assign permissions to.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - permissionIds
 *             properties:
 *               permissionIds:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: string
 *                   format: uuid
 *                 description: IDs of the permissions to assign.
 *                 example:
 *                   - 3f2c1a4b-5d6e-4f7a-8b9c-0d1e2f3a4b5c
 *                   - 7a8b9c0d-1e2f-4a3b-9c8d-7e6f5a4b3c2d
 *     responses:
 *       "200":
 *         description: Permissions processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: permissions assigned successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     assigned:
 *                       type: array
 *                       items:
 *                         type: string
 *                         format: uuid
 *                     alreadyAssigned:
 *                       type: array
 *                       items:
 *                         type: string
 *                         format: uuid
 *       "400":
 *         description: Invalid request body (e.g. empty permissionIds array)
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden - role is a system role or not editable
 *       "404":
 *         description: Role not found
 */
router.post(
  "/:roleId/permissions",
  validatePermission(PermissionCode.RoleAssign),
  validate({ body: permissionIdsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { roleId } = req.params as unknown as { roleId: string };
      const { permissionIds } = req.body as { permissionIds: string[] };
      const { tenantId } = req.auth as AuthContext;

      const data = await assignUsecase.assignPermissions({
        roleId,
        permissionIds,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "permissions assigned successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/role/{roleId}/remove/permissions:
 *   post:
 *     tags:
 *       - Roles
 *     summary: Remove one or more permissions from a role
 *     description: >
 *       Removes a batch of permissions from a role scoped to the
 *       authenticated user's tenant. Permissions not currently assigned are
 *       skipped rather than causing the whole request to fail; the response
 *       reports which permissions were removed versus not assigned. System
 *       roles and non-editable roles cannot be modified.
 *     operationId: removePermissionsFromRole
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the role to remove permissions from.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - permissionIds
 *             properties:
 *               permissionIds:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: string
 *                   format: uuid
 *                 description: IDs of the permissions to remove.
 *                 example:
 *                   - 3f2c1a4b-5d6e-4f7a-8b9c-0d1e2f3a4b5c
 *     responses:
 *       "200":
 *         description: Permissions processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: permissions removed successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     removed:
 *                       type: array
 *                       items:
 *                         type: string
 *                         format: uuid
 *                     notAssigned:
 *                       type: array
 *                       items:
 *                         type: string
 *                         format: uuid
 *       "400":
 *         description: Invalid request body (e.g. empty permissionIds array)
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden - role is a system role or not editable
 *       "404":
 *         description: Role not found
 */
router.post(
  "/:roleId/remove/permissions",
  validatePermission(PermissionCode.RoleAssign),
  validate({ body: permissionIdsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { roleId } = req.params as unknown as { roleId: string };
      const { permissionIds } = req.body as { permissionIds: string[] };
      const { tenantId } = req.auth as AuthContext;

      const data = await assignUsecase.removePermissionsFromRole({
        roleId,
        permissionIds,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "permissions removed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/role/{roleId}:
 *   patch:
 *     tags:
 *       - Roles
 *     summary: Update a role's name and description
 *     description: >
 *       Updates the name and description of a role scoped to the
 *       authenticated user's tenant. System roles and non-editable roles
 *       cannot be modified.
 *     operationId: updateRole
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the role to update.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 description: New display name for the role.
 *                 example: Senior Ward Supervisor
 *               description:
 *                 type: string
 *                 description: New description for the role.
 *                 example: Oversees ward staff scheduling, patient assignments, and shift approvals.
 *     responses:
 *       "200":
 *         description: Role updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: role updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     name:
 *                       type: string
 *                       example: Senior Ward Supervisor
 *                     code:
 *                       type: string
 *                       example: WARD_SUPERVISOR
 *                     description:
 *                       type: string
 *                       example: Oversees ward staff scheduling, patient assignments, and shift approvals.
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     isSystem:
 *                       type: boolean
 *                       example: false
 *                     isEditable:
 *                       type: boolean
 *                       example: true
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden - role is a system role or not editable
 *       "404":
 *         description: Role not found
 */
router.patch(
  "/:roleId",
  validatePermission(PermissionCode.RoleWrite),
  validate({ body: updateRoleSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { roleId } = req.params as unknown as { roleId: string };
      const { name, description } = req.body as {
        name: string;
        description: string;
      };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateRoleUsecase.execute(roleId, tenantId, {
        name,
        description,
      });
      successHandler(res, {
        data,
        message: "role updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/permission",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { search } = req.query as { search: string };
      const data = await getRoleUsecase.getPermission(search);
      successHandler(res, {
        data,
        message: "permission returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.delete(
  "/:roleId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { roleId } = req.params as { roleId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await deleteUsecase.execute(roleId, tenantId);
      successHandler(res, {
        data,
        message: "role deleted",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as RoleRouter };
