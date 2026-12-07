import { NextFunction, Request, Response, Router } from "express";
import { MembershipUsecase } from "./application/member.usecase";
import { membershipRepo, membershipRoleRepo } from "../repo";
import { MembershipStatus } from "../../generated/prisma/enums";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { SuspendUsecase } from "./application/suspend.usecase";
import { DeactivateMemberUsecase } from "./application/deactivate.usecase";
import { ReactivateMemberUsecase } from "./application/reactivate.usecase";

const router = Router();

const membershipUsecase = new MembershipUsecase(membershipRepo);
const suspendUsecase = new SuspendUsecase(membershipRepo);
const deactivateUsecase = new DeactivateMemberUsecase(
  membershipRepo,
  membershipRoleRepo,
);
const reactivateUsecase = new ReactivateMemberUsecase(membershipRepo);

/**
 * @openapi
 * /api/v1/membership:
 *   get:
 *     tags:
 *       - Membership
 *     summary: Get memberships
 *     description: >
 *       Retrieves a paginated list of memberships belonging to the
 *       authenticated user's tenant. Results can be filtered by search
 *       term and membership status.
 *     operationId: getMemberships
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
 *         description: Page number.
 *         example: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         description: Number of memberships to return per page.
 *         example: 20
 *
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Search term used to filter memberships.
 *         example: John
 *
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - ACTIVE
 *             - INACTIVE
 *         description: Filter memberships by their status.
 *         example: ACTIVE
 *
 *     responses:
 *       "200":
 *         description: Memberships returned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: member returned successfully
 *                 data:
 *                   type: object
 *                   description: Paginated membership data.
 *                   properties:
 *                     data:
 *                       type: array
 *                       description: List of memberships.
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                             example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *                           userId:
 *                             type: string
 *                             format: uuid
 *                             example: 7f8c9d12-3456-7890-abcd-ef1234567890
 *                           tenantId:
 *                             type: string
 *                             format: uuid
 *                             example: 3f8c9d12-3456-7890-abcd-ef1234567890
 *                           status:
 *                             type: string
 *                             example: ACTIVE
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 20
 *                     total:
 *                       type: integer
 *                       example: 45
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *       "400":
 *         description: Invalid query parameters.
 *       "401":
 *         description: Unauthorized. Authentication is required.
 *       "403":
 *         description: Forbidden. The authenticated user does not have access to the tenant's memberships.
 *       "500":
 *         description: Internal server error.
 */

router.get("/", validatePermission(PermissionCode.UserRead), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search, status, roleId } = req.query as unknown as {
      page: number;
      limit: number;
      search: string;
      status: MembershipStatus;
      roleId: string;
    };
    const { tenantId } = req.auth as AuthContext;

    const data = await membershipUsecase.getAllPaginatedMembership({
      page,
      limit,
      search,
      status,
      tenantId,
      roleId,
    });
    successHandler(res, {
      data,
      message: "member returned successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});
/**
 * @openapi
 * /api/v1/membership/{memberId}:
 *   get:
 *     summary: Get a membership by ID
 *     description: Retrieves a single membership record for the authenticated tenant by member ID.
 *     tags:
 *       - Membership
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: memberId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: The unique identifier of the member
 *     responses:
 *       200:
 *         description: Member retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: member return successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     role:
 *                       type: string
 *                     status:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       401:
 *         description: Unauthorized — missing or invalid auth token
 *       404:
 *         description: Member not found
 *       500:
 *         description: Internal server error
 */

router.get(
  "/:memberId",
  validatePermission(PermissionCode.UserRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { memberId } = req.params as unknown as { memberId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await membershipUsecase.getMemberById(memberId, tenantId);
      successHandler(res, {
        data,
        message: "member  return successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/membership/all/account:
 *   get:
 *     summary: Get all memberships for the authenticated user
 *     description: Retrieves every membership associated with the currently authenticated user across tenants.
 *     tags:
 *       - Membership
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Memberships retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: members return successful
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       tenantId:
 *                         type: string
 *                         format: uuid
 *                       userId:
 *                         type: string
 *                         format: uuid
 *                       role:
 *                         type: string
 *                       status:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *       401:
 *         description: Unauthorized — missing or invalid auth token
 *       500:
 *         description: Internal server error
 */

router.get(
  "/all/account",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.auth as AuthContext;
      const data = await membershipUsecase.getAllMyMembers(userId);
      successHandler(res, {
        data,
        message: "membes return successful",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/membership/mine/account:
 *   get:
 *     summary: Get the authenticated user's membership for the current tenant
 *     description: Retrieves the membership record belonging to the currently authenticated user within the current tenant context.
 *     tags:
 *       - Membership
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Membership retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: member return successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     userId:
 *                       type: string
 *                       format: uuid
 *                     role:
 *                       type: string
 *                     status:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       401:
 *         description: Unauthorized — missing or invalid auth token
 *       404:
 *         description: Membership not found for this user/tenant
 *       500:
 *         description: Internal server error
 */

router.get(
  "/mine/account",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId, tenantId } = req.auth as AuthContext;
      const data = await membershipUsecase.getMyMember(userId, tenantId);
      successHandler(res, {
        data,
        message: "member return successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.patch(
  "/suspend/:membershipId",
  validatePermission(PermissionCode.UserUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { membershipId } = req.params as { membershipId: string };
      const data = await suspendUsecase.execute(membershipId, tenantId);
      successHandler(res, {
        data,
        message: "member suspended",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.delete(
  "/deactivate/:membershipId",
  validatePermission(PermissionCode.UserDelete),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { membershipId } = req.params as { membershipId: string };
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await deactivateUsecase.execute(
        membershipId,
        tenantId,
        userId,
      );
      successHandler(res, {
        data,
        message: "user deactivated",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.patch(
  "/reactivate/:membershipId",
  validatePermission(PermissionCode.UserUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { membershipId } = req.params as { membershipId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await reactivateUsecase.execute(membershipId, tenantId);
      successHandler(res, {
        data,
        message: "user reactivated",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/active/seat",
  validatePermission(PermissionCode.UserRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;

      const data = await membershipUsecase.getActiveSeat(tenantId);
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
export { router as MembershipRouter };
