import { membershipInviteRoleRepository } from "./domain/membershipInviteRole.respository";
import { NextFunction, Request, Response, Router } from "express";
import {
  departmentRepo,
  hasher,
  inviteRepo,
  locationRepo,
  membershipInviteRepo,
  membershipRepo,
  membershipRoleInviteRepo,
  memberShipRoleRepo,
  subscriptionEntitlementServiceRepo,
  tenantRepo,
  userRepo,
} from "../repo";
import { SendInviteUseCase } from "./application/sendInvite.usecase";
import { successHandler } from "../../shared/middleware/successHandler";
import { AuthContext } from "../../types/express";
import { AcceptInviteUseCase } from "./application/acceptInvite.usecase";
import { ResendInviteUseCase } from "./application/resendInvite.usecase";
import { validate } from "../../shared/middleware/validate";
import {
  acceptInviteSchema,
  resendInviteSchema,
  sendInviteSchema,
} from "./validation";
import { Revokeinvite } from "./application/revokeinvite.usecase";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
const router = Router();

const sendinvite = new SendInviteUseCase(
  userRepo,
  membershipInviteRepo,
  membershipRepo,
  tenantRepo,
  memberShipRoleRepo,
  locationRepo,
  membershipRoleInviteRepo,
  departmentRepo,
  subscriptionEntitlementServiceRepo,
);
const acceptInvite = new AcceptInviteUseCase(
  inviteRepo,
  userRepo,
  membershipRepo,
  hasher,
  memberShipRoleRepo,
);
const resendInvite = new ResendInviteUseCase(
  inviteRepo,
  membershipRoleInviteRepo,
  tenantRepo,
  userRepo,
);
const revokeIvite = new Revokeinvite(inviteRepo);
/**
 * @openapi
 * /api/v1/invite:
 *   post:
 *     tags:
 *       - Invite
 *     summary: Invite a user to a tenant
 *     description: >
 *       Sends an invitation to a user to join a tenant with a specified role.
 *       The authenticated user is automatically recorded as the inviter.
 *     operationId: sendInvite
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - tenantId
 *               - roleId
 *               - firstName
 *               - lastName
 *               - type
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email address of the user to invite.
 *                 example: jane@example.com
 *               roleId:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the role to assign to the invited user.
 *                 example: 4b1e2f3a-7c9d-4e2a-8f1a-2d3e4f5a6b7c
 *               locationId:
 *                 type: string
 *                 format: uuid
 *                 description: Optional location to scope the invite to.
 *                 example: 1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *                 description: Optional department to scope the invite to.
 *                 example: 9f8e7d6c-5b4a-4c3d-2e1f-0a9b8c7d6e5f
 *               firstName:
 *                 type: string
 *                 description: First name of the invited user.
 *                 example: Jane
 *               lastName:
 *                 type: string
 *                 description: Last name of the invited user.
 *                 example: Doe
 *               type:
 *                 type: string
 *                 description: Membership type assigned to the invited user.
 *                 enum:
 *                   - OWNER
 *                   - STANDARD
 *                 example: OWNER
 *     responses:
 *       "201":
 *         description: Invitation sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: invites send successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     email:
 *                       type: string
 *                       format: email
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     roleId:
 *                       type: string
 *                       format: uuid
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *       "404":
 *         description: Tenant not found
 *       "409":
 *         description: User has already been invited or is already a member
 */
router.post(
  "",
  validatePermission(PermissionCode.UserInvite),
  validate({ body: sendInviteSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId, tenantId } = req.auth as AuthContext;
      const payload = {
        ...req.body,
        invitedById: userId,
        tenantId,
      };
      const data = await sendinvite.execute(payload);
      successHandler(res, {
        data,
        message: "invites send successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
const publicRouter = Router();

/**
 * @openapi
 * /api/v1/invite/accept:
 *   post:
 *     tags:
 *       - Invite
 *     summary: Accept user invitation
 *     description: >
 *       Accepts a pending invitation using the invitation token and sets
 *       the user's password. If the token is valid and has not expired,
 *       the user account is activated and the invitation is marked as accepted.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rawToken
 *               - password
 *             properties:
 *               rawToken:
 *                 type: string
 *                 description: The raw invitation token received in the invitation email.
 *                 example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 description: The password to be set for the new user account.
 *                 example: "SecurePassword123!"
 *     responses:
 *       201:
 *         description: Invitation accepted successfully.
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
 *                   example: invite accepted
 *                 data:
 *                   type: object
 *                   description: Details returned after successfully accepting the invitation.
 *       400:
 *         description: Invalid request, expired invitation token, or token already used.
 *       404:
 *         description: Invitation not found.
 *       500:
 *         description: Internal server error.
 */
publicRouter.post(
  "/accept",
  validate({ body: acceptInviteSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await acceptInvite.execute(req.body);
      successHandler(res, {
        data,
        message: "invite accepted",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/invite/resend:
 *   post:
 *     tags:
 *       - Invite
 *     summary: Resend an invitation
 *     description: >
 *       Resends a previously created invitation to the invited user.
 *       The tenant and requesting user are obtained from the authenticated
 *       user's context. Only the invitation ID is required in the request body.
 *     operationId: resendInvite
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - inviteId
 *             properties:
 *               inviteId:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the invitation to resend.
 *                 example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *     responses:
 *       "201":
 *         description: Invitation resent successfully.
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
 *                   example: invite resent successfully
 *                 data:
 *                   type: object
 *                   description: Details of the resent invitation.
 *       "400":
 *         description: Invalid request body or invitation cannot be resent.
 *       "401":
 *         description: Unauthorized. Authentication is required.
 *       "403":
 *         description: Forbidden. The authenticated user does not have permission to resend the invitation.
 *       "404":
 *         description: Invitation or associated user/tenant was not found.
 *       "409":
 *         description: Invitation cannot be resent because it is no longer valid or has already been accepted.
 *       "500":
 *         description: Internal server error.
 */
router.post(
  "/resend",
  validatePermission(PermissionCode.UserInvite),
  validate({ body: resendInviteSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const payload = {
        ...req.body,
        tenantId,
        requestedById: userId,
      };
      const data = await resendInvite.execute(payload);
      successHandler(res, {
        data,
        message: "invite resend",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/invite/revoke/{inviteId}:
 *   put:
 *     tags:
 *       - Invite
 *     summary: Revoke a pending membership invite
 *     description: Revokes an invite by ID, scoped to the authenticated user's tenant.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: inviteId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID of the invite to revoke
 *     responses:
 *       201:
 *         description: Invite revoked successfully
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
 *                   example: invite revoked
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     status:
 *                       type: string
 *                       example: REVOKED
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Invalid inviteId or invite not in a revocable state
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized - missing or invalid auth context
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Invite not found for the given tenant
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put(
  "/revoke/:inviteId",
  validatePermission(PermissionCode.UserDeactivate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { inviteId } = req.params as unknown as { inviteId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await revokeIvite.execute(inviteId, tenantId);
      successHandler(res, {
        data,
        message: "invite revoked",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/invite/{token}:
 *   get:
 *     tags:
 *       - Invite
 *     summary: Verify invite status by token
 *     description: >
 *       Public endpoint used to look up and verify the status of an invite
 *       using the raw invite token (e.g. from an email link), before the
 *       user accepts it. No authentication required.
 *     operationId: verifyInviteStatus
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Raw invite token issued to the invited user.
 *         example: 8f3a1c2e4b5d6a7f9e0c1b2a3d4e5f6a
 *     responses:
 *       "200":
 *         description: Invite found and returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: invite returned
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     email:
 *                       type: string
 *                       format: email
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     roleId:
 *                       type: string
 *                       format: uuid
 *                     status:
 *                       type: string
 *                       example: PENDING
 *                     expiresAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Malformed or missing token
 *       "404":
 *         description: Invite not found for the given token
 *       "410":
 *         description: Invite has expired or already been used/revoked
 */
publicRouter.get(
  "/:token",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token } = req.params as unknown as { token: string };

      const data = await acceptInvite.verifyinviteStatus(token);
      successHandler(res, {
        data,
        message: "invite returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as InviteRouter, publicRouter as PublicInviteRouter };
