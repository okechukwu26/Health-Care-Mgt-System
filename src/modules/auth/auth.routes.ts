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
  membershipRoleRepo,
  otpRepo,
  session,
  staffProfileRepo,
  tenantMember,
  tenantRepo,
  token,
  userRepo,
} from "../repo";
import { AuthContext } from "../../types/express";

import { ResetPasswordUseCase } from "./application/resetPassword.usecase";
import { ForgetPasswordUseCase } from "./application/forgetPassword.usecase";
import { ChangePasswordUseCase } from "./application/changePassword.usecase";

import {
  changePasswordSchema,
  forgetPasswordSchema,
  identitySchema,
  loginSchema,
  mfaOptionsSchema,
  refreshTokenSchema,
  resetPasswordSchema,
  updateProfileImageSchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { mfaService } from "../compliance/mfa.service";
import { UnauthorizedError } from "../../errors";

const loginUser = new LoginUserUseCase(
  userRepo,
  membershipRepo,
  tenantRepo,
  hasher,
  token,
  session,
  membershipRoleRepo,
  staffProfileRepo,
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

const changePasswordUseCase = new ChangePasswordUseCase(userRepo, hasher);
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
 *               - tenantId
 *               - email
 *               - password
 *             properties:
 *               tenantId:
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
  validate({ body: loginSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await loginUser.execute({
        id: req.body.tenantId,
        email: req.body.email,
        password: req.body.password,
        mfaCode: req.body.mfaCode,
        mfaPassword: req.body.mfaPassword,
        mfaAssertion: req.body.mfaAssertion,
        originHeader: req.header("origin"),
      });
      successHandler(res, {
        data,
        message:
          "mfaRequired" in data && data.mfaRequired
            ? "MFA verification required"
            : "login successful",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

publicRouter.post(
  "/mfa/options",
  validate({ body: mfaOptionsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await userRepo.findByEmail(req.body.email);
      if (!user || !user.passwordHash) {
        throw new UnauthorizedError("Invalid email or password");
      }
      const valid = await hasher.compare(req.body.password, user.passwordHash);
      if (!valid) {
        throw new UnauthorizedError("Invalid email or password");
      }
      const data = await mfaService.createPasskeyAuthOptions(
        user.id,
        req.header("origin"),
      );
      successHandler(res, {
        data,
        message: "MFA verification options generated",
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
  validate({ body: identitySchema }),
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
  validate({ body: resetPasswordSchema }),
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
  validate({ body: forgetPasswordSchema }),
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
  validate({ body: refreshTokenSchema }),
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
 * /api/v1/auth/change-password:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Change user password
 *     description: >
 *       Allows an authenticated user to change their password by providing
 *       their current password and a new password.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *                 format: password
 *                 example: OldPassword123!
 *                 description: The user's current password.
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 example: NewPassword123!
 *                 description: The new password to be set.
 *     responses:
 *       201:
 *         description: Password updated successfully.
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
 *                   example: password updated successfully
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: {}
 *       400:
 *         description: Invalid request or current password is incorrect.
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       500:
 *         description: Internal server error.
 */
protectedRouter.post(
  "/auth/change-password",
  validate({ body: changePasswordSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.auth as AuthContext;
      const payload = {
        ...req.body,
        userId,
      };
      const data = await changePasswordUseCase.execute(payload);
      successHandler(res, {
        data,
        message: "password updated successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

protectedRouter.patch(
  "/auth/profile-image",
  validate({ body: updateProfileImageSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.auth as AuthContext;
      const { profileUrl } = req.body as { profileUrl: string };
      await userRepo.update(userId, { profileUrl });
      successHandler(res, {
        data: { profileUrl },
        message: "profile image updated successfully",
        statusCode: 200,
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
