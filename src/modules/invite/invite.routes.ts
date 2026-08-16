import { membershipInviteRoleRepository } from "./domain/membershipInviteRole.respository";
import { NextFunction, Request, Response, Router } from "express";
import {
  hasher,
  inviteRepo,
  locationRepo,
  membershipInviteRepo,
  membershipRepo,
  membershipRoleInviteRepo,
  memberShipRoleRepo,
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
const router = Router();

const sendinvite = new SendInviteUseCase(
  userRepo,
  membershipInviteRepo,
  membershipRepo,
  tenantRepo,
  memberShipRoleRepo,
  locationRepo,
  membershipRoleInviteRepo,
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
 *               - role
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email address of the user to invite.
 *                 example: jane@example.com
 *               tenantId:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the tenant to invite the user to.
 *                 example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *               role:
 *                 type: string
 *                 description: Role assigned to the invited user.
 *                 enum:
 *                   - OWNER
 *                   - ADMIN
 *                   - MEMBER
 *                 example: MEMBER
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
  validate({ body: sendInviteSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.auth as AuthContext;
      const payload = {
        ...req.body,
        invitedById: userId,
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
        message: "invite accepted",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as InviteRouter, publicRouter as PublicInviteRouter };
