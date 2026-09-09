import { Identifier } from "./../../../node_modules/acorn/dist/acorn.d";
import { Router, Request, Response, NextFunction } from "express";
import { PrismaTenantRepository } from "./infrastructure/prismaTenant.repository";
import { SignupTenantUseCase } from "./application/signupTenant.usecase";
import {
  clonseSystemService,
  passwordHasher,
  registerUserUseCase,
} from "../auth";
import { GetTenantUseCase } from "./application/getTenant.usecase";
import { successHandler } from "../../shared/middleware/successHandler";
import { db } from "../../shared/kernel/prisma";
import {
  hasher,
  membershipRepo,
  membershipRoleRepo,
  staffProfileRepo,
  tenantRepo,
} from "../repo";
import { CloneSystemRolesService } from "../auth/application/cloneSystemRoles.service";
import { validate } from "../../shared/middleware/validate";
import { signupTenantSchema } from "./validation";
import { EmployeeNoService } from "../staffProfile/domain/staffProfile.employeeNo.service";

const router = Router();
const signupTenant = new SignupTenantUseCase(
  tenantRepo,
  registerUserUseCase,
  hasher,
  membershipRepo,
  clonseSystemService,
  membershipRoleRepo,
  staffProfileRepo,
  new EmployeeNoService(staffProfileRepo),
);
const getTenant = new GetTenantUseCase(tenantRepo);
/**
 * @openapi
 * /api/v1/tenant/signup:
 *   post:
 *     tags:
 *       - Tenant
 *     summary: Create a new tenant
 *     description: Creates a new tenant and registers the tenant owner as the first user.
 *     operationId: signupTenant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SignupTenantInput'
 *     responses:
 *       "201":
 *         description: Tenant created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SignupTenantResponse'
 *       "400":
 *         description: Validation error
 *       "409":
 *         description: Tenant slug or owner email already exists
 *       "500":
 *         description: Internal server error
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     SignupTenantInput:
 *       type: object
 *       required:
 *         - tenantName
 *         - ownerFirstName
 *         - ownerLastName
 *         - ownerEmail
 *         - ownerPassword
 *       properties:
 *         tenantName:
 *           type: string
 *           example: Acme Hospital
 *         ownerFirstName:
 *           type: string
 *           example: John
 *         ownerLastName:
 *           type: string
 *           example: Doe
 *         ownerEmail:
 *           type: string
 *           format: email
 *           example: john.doe@example.com
 *         ownerPassword:
 *           type: string
 *           format: password
 *           minLength: 8
 *           example: Password@123
 *
 *     SignupTenantResponse:
 *       type: object
 *       properties:
 *         tenant:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             name:
 *               type: string
 *             slug:
 *               type: string
 *         owner:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             firstName:
 *               type: string
 *             lastName:
 *               type: string
 *             email:
 *               type: string
 *               format: email
 *         accessToken:
 *           type: string
 *           description: JWT access token issued to the tenant owner.
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *         refreshToken:
 *           type: string
 *           description: JWT refresh token.
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */

// Public — this is how a tenant context gets created in the first place.
router.post(
  "/signup",
  validate({ body: signupTenantSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await signupTenant.execute({
        tenantName: req.body.tenantName,
        slug: req.body.slug,
        ownerFirstName: req.body.ownerFirstName,
        ownerLastName: req.body.ownerLastName,
        ownerEmail: req.body.ownerEmail,
        ownerPassword: req.body.ownerPassword,
        currency: req.body.currency,
        country: req.body.country,
        timezone: req.body.timezone,
      });
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  },
);
/**
 * @openapi
 * /api/v1/tenant/public:
 *   get:
 *     tags:
 *       - Tenant
 *     summary: List all active tenants
 *     description: Returns a public list of active healthcare organizations/tenants for patient selection during login and registration.
 *     responses:
 *       "200":
 *         description: List of active tenants returned successfully.
 */
router.get(
  "/public",
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const tenants = await db().tenant.findMany({
        where: {
          status: { in: ["ACTIVE", "PENDING"] },
          deletedAt: null,
        },
        select: {
          id: true,
          name: true,
          slug: true,
          logoUrl: true,
          defaultCurrency: true,
          status: true,
        },
        orderBy: { name: "asc" },
      });

      successHandler(res, {
        data: tenants,
        message: "public tenants returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/tenant/{identifier}:
 *   get:
 *     tags:
 *       - Tenant
 *     summary: Get tenant by ID or slug
 *     description: Retrieves a tenant using either its unique ID or slug.
 *     operationId: getTenant
 *     parameters:
 *       - in: path
 *         name: identifier
 *         required: true
 *         description: Tenant ID or tenant slug.
 *         schema:
 *           type: string
 *         example: acme-hospital
 *     responses:
 *       "200":
 *         description: Tenant retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: tenant returned
 *                 data:
 *                   $ref: "#/components/schemas/Tenant"
 *       "404":
 *         description: Tenant not found.
 *       "500":
 *         description: Internal server error.
 */
router.get(
  "/:identifier",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { identifier } = req.params as unknown as { identifier: string };
      const data = await getTenant.execute(identifier);
      successHandler(res, {
        data: data.toProps(),
        message: "tenant returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
export { router as tenantRoutes };
