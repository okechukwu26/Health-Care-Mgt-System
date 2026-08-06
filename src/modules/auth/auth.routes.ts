import { Router, Request, Response, NextFunction } from "express";
import { LoginUserUseCase } from "./application/loginUser.usecase";
import { RegisterUserUseCase } from "./application/registerUser.usecase";
import { RefreshSessionUseCase } from "./application/refreshSession.usecase";
import { successHandler } from "../../shared/middleware/successHandler";
import { IdentifyUserUseCase } from "./application/identifyUser.usecase";

import {
  hasher,
  inviteRepo,
  membershipInviteRepo,
  membershipRepo,
  otpRepo,
  session,
  tenantMember,
  tenantRepo,
  token,
  userRepo,
} from "../repo";
import { AuthContext } from "../../types/express";
import { SendInviteUseCase } from "./application/sendInvite.usecase";
import { AcceptInviteUseCase } from "./application/acceptInvite.usecase";
import { ResetPasswordUseCase } from "./application/resetPassword.usecase";
import { ForgetPasswordUseCase } from "./application/forgetPassword.usecase";

const loginUser = new LoginUserUseCase(
  userRepo,
  membershipRepo,
  tenantRepo,
  hasher,
  token,
  session,
);
const resetPasswordUseCase = new ResetPasswordUseCase(
  otpRepo,
  hasher,
  userRepo,
);

const identityUserTenants = new IdentifyUserUseCase(
  userRepo,
  tenantMember,
  hasher,
);
const forgetPasswordUseCase = new ForgetPasswordUseCase(
  userRepo,
  otpRepo,
  membershipRepo,
);

const refreshTokenUseCase = new RefreshSessionUseCase(session, token, hasher);
const sendinvite = new SendInviteUseCase(
  userRepo,
  membershipInviteRepo,
  membershipRepo,
  tenantRepo,
);
const acceptInvite = new AcceptInviteUseCase(
  inviteRepo,
  userRepo,
  membershipRepo,
  hasher,
);
/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Login user
 *     operationId: loginUser
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tenantSlug
 *               - email
 *               - password
 *             properties:
 *               tenantSlug:
 *                 type: string
 *                 example: acme-hospital
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Password@123
 *     responses:
 *       "201":
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: login successful
 *                 data:
 *                   type: object
 *       "401":
 *         description: Invalid email or password
 */
const publicRouter = Router();
publicRouter.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await loginUser.execute({
        tenantSlug: req.body.tenantSlug,
        email: req.body.email,
        password: req.body.password,
      });
      successHandler(res, {
        data,
        message: "login successful",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);
/**
 * @openapi
 * /api/v1/auth/refresh-token:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Refresh access token
 *     operationId: refreshAccessToken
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
 *                 description: Refresh token issued during login
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       "200":
 *         description: Token refreshed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: token issued
 *                 data:
 *                   $ref: "#/components/schemas/AuthTokens"
 *       "401":
 *         description: Invalid or expired refresh token
 */
publicRouter.post(
  "/refresh-token",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const data = await refreshToken.execute(refreshToken);
      successHandler(res, {
        data,
        message: "token issued",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);
/**
 * @openapi
 * /api/v1/auth/identify:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Identify user and retrieve associated tenants
 *     description: >
 *       Verifies a user's email and password, then returns the list of tenants
 *       the user belongs to. This endpoint is intended for multi-tenant
 *       applications where a user may belong to more than one tenant before
 *       selecting which tenant to log into.
 *     operationId: identifyUser
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/IdentifyUserInput"
 *     responses:
 *       "201":
 *         description: User identified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: identify successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           format: uuid
 *                           example: 4d9d0b8f-4ec6-4e59-b8b7-2c3a3cfbfc4f
 *                         firstName:
 *                           type: string
 *                           example: John
 *                         lastName:
 *                           type: string
 *                           example: Doe
 *                         email:
 *                           type: string
 *                           format: email
 *                           example: john@example.com
 *                     tenants:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                             example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *                           name:
 *                             type: string
 *                             example: Acme Hospital
 *                           slug:
 *                             type: string
 *                             example: acme-hospital
 *                           role:
 *                             type: string
 *                             enum:
 *                               - OWNER
 *                               - ADMIN
 *                               - MEMBER
 *                             example: ADMIN
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Invalid email or password
 *       "404":
 *         description: User not found
 */
publicRouter.post(
  "/identify",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await identityUserTenants.execute(req.body);
      successHandler(res, {
        data,
        message: "identify successful",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/auth/reset-password:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Reset user password
 *     description: >
 *       Resets a user's password using the verification code sent to their email
 *       and a new password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *               - password
 *             properties:
 *               code:
 *                 type: string
 *                 description: Password reset verification code.
 *                 example: "482913"
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 description: The user's new password.
 *                 example: "NewPassword123!"
 *     responses:
 *       201:
 *         description: Password reset successfully.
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
 *                   example: password reset successfully
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: {}
 *       400:
 *         description: Invalid or expired reset code.
 *       404:
 *         description: User not found.
 *       500:
 *         description: Internal server error.
 */
publicRouter.post(
  "/reset-password",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await resetPasswordUseCase.execute(req.body);
      successHandler(res, {
        data,
        message: "password reset successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/auth/forget-password:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Forget user password
 *     description: >
 *       forget password and get email otp.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 description: The user email
 *                 example: "example@gmail.com"
 *     responses:
 *       201:
 *         description: Password reset successfully.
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
 *                   example: password reset successfully
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: {}
 *       400:
 *         description: Invalid or expired reset code.
 *       404:
 *         description: User not found.
 *       500:
 *         description: Internal server error.
 */
publicRouter.post(
  "/forget-password",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await forgetPasswordUseCase.execute(req.body);
      successHandler(res, {
        data,
        message: "an otp has been sent to your email",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/auth/accept:
 *   post:
 *     tags:
 *       - Authentication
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
 * /api/v1/auth/refresh:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Refresh access token
 *     description: >
 *       Generates a new access token using a valid refresh token.
 *       If the refresh token is invalid, expired, or revoked, the request
 *       will be rejected.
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
 *                 description: Valid refresh token issued during login.
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refresh.token
 *     responses:
 *       201:
 *         description: Token generated successfully.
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
 *                   example: token generated
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new.access.token
 *                     refreshToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new.refresh.token
 *       400:
 *         description: Invalid request payload.
 *       401:
 *         description: Invalid or expired refresh token.
 *       500:
 *         description: Internal server error.
 */
publicRouter.post(
  "/refresh",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const data = await refreshTokenUseCase.execute(refreshToken);
      successHandler(res, {
        data,
        message: "token generated",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
const protectedRouter = Router();
/**
 * @openapi
 * /api/v1/auth/invite:
 *   post:
 *     tags:
 *       - Authentication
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
protectedRouter.post(
  "/auth/invite",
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

export {
  publicRouter as authPublicRoutes,
  protectedRouter as authProtectedRoutes,
};

/**
 * @openapi
 * components:
 *   schemas:
 *     RegisterUserInput:
 *       type: object
 *       required:
 *         - tenantId
 *         - firstName
 *         - lastName
 *         - email
 *         - password
 *       properties:
 *         tenantId:
 *           type: string
 *           format: uuid
 *           example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *         firstName:
 *           type: string
 *           example: John
 *         lastName:
 *           type: string
 *           example: Doe
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         password:
 *           type: string
 *           format: password
 *           minLength: 8
 *           example: Password@123
 *
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         tenantId:
 *           type: string
 *           format: uuid
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     AuthTokens:
 *       type: object
 *       properties:
 *         accessToken:
 *           type: string
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *         refreshToken:
 *           type: string
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *         expiresIn:
 *           type: number
 *           example: 3600
 *
 *     Membership:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         tenantId:
 *           type: string
 *           format: uuid
 *         userId:
 *           type: string
 *           format: uuid
 *         role:
 *           type: string
 *           enum:
 *             - OWNER
 *             - ADMIN
 *             - MEMBER
 *
 *     RegisterUserResponse:
 *       type: object
 *       properties:
 *         user:
 *           $ref: "#/components/schemas/User"
 *         membership:
 *           $ref: "#/components/schemas/Membership"
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     IdentifyUserInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         password:
 *           type: string
 *           format: password
 *           example: Password@123
 */
