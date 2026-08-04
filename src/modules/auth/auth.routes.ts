import { Router, Request, Response, NextFunction } from "express";
import { PrismaUserRepository } from "./infrastructure/prismaUser.repository";
import { PrismaMembershipRepository } from "./infrastructure/prismaMembership.repository";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { BcryptPasswordHasher } from "./infrastructure/bcryptPasswordHasher";
import { JwtTokenService } from "./infrastructure/jwtTokenService";
import { LoginUserUseCase } from "./application/loginUser.usecase";
import { RegisterUserUseCase } from "./application/registerUser.usecase";
import { RefreshSessionUseCase } from "./application/refreshSession.usecase";
import { PrismaSessionRepository } from "./infrastructure/prismaSession.repository";
import { successHandler } from "../../shared/middleware/successHandler";

const userRepo = new PrismaUserRepository();
const membershipRepo = new PrismaMembershipRepository();
const hasher = new BcryptPasswordHasher();
const session = new PrismaSessionRepository();
const token = new JwtTokenService();

const loginUser = new LoginUserUseCase(
  userRepo,
  membershipRepo,
  new PrismaTenantRepository(),
  hasher,
  token,
  session
);
const registerUser = new RegisterUserUseCase(userRepo, membershipRepo);
const refreshToken = new RefreshSessionUseCase(session, token, hasher);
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
const protectedRouter = Router();
/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register a new user in the current tenant
 *     description: Creates a new user and adds them as a member of the authenticated tenant.
 *     operationId: registerUser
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
 *               - email
 *               - password
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 example: Password@123
 *               role:
 *                 type: string
 *                 description: User membership role
 *                 enum:
 *                   - OWNER
 *                   - ADMIN
 *                   - MEMBER
 *                 example: MEMBER
 *     responses:
 *       "201":
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: registration successful
 *                 data:
 *                   $ref: "#/components/schemas/RegisterUserResponse"
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Authentication required
 *       "409":
 *         description: User already belongs to this tenant
 */
protectedRouter.post(
  "/auth/register",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const passwordHash = await hasher.hash(req.body.password);
      const data = await registerUser.execute({
        tenantId: req.auth!.tenantId,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        passwordHash,
        role: req.body.role, // OWNER | ADMIN | MEMBER — defaults to MEMBER
      });
      successHandler(res, {
        data,
        message: "registration successful",
        statusCode: 201,
      });
    } catch (err) {
      next(err);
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
