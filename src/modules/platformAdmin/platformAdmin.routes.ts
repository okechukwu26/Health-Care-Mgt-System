import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { ForbiddenError } from "../../errors";
import { authenticatePlatformAdmin } from "../../shared/middleware/platformAdminAuth.middleware";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { PlatformAdminService } from "./platformAdmin.service";

const router = Router();
const service = new PlatformAdminService();

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

/**
 * @openapi
 * /api/v1/platform-admin/auth/login:
 *   post:
 *     tags: [Platform Admin Auth]
 *     summary: Authenticate a PlatformAdmin into the standalone vitacore-admin app
 *     responses:
 *       200:
 *         description: PlatformAdmin session tokens and available tenants
 */
router.post(
  "/auth/login",
  validate({ body: loginSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.login({
        email: req.body.email,
        password: req.body.password,
        userAgent: req.header("user-agent"),
        ipAddress: req.ip,
      });
      successHandler(res, {
        data,
        message: "Platform admin signed in",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/platform-admin/auth/refresh:
 *   post:
 *     tags: [Platform Admin Auth]
 *     summary: Rotate PlatformAdmin refresh token
 *     responses:
 *       200:
 *         description: Refreshed tokens
 */
router.post(
  "/auth/refresh",
  validate({ body: refreshSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.refresh(req.body.refreshToken);
      successHandler(res, {
        data,
        message: "Platform admin session refreshed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/platform-admin/auth/logout:
 *   post:
 *     tags: [Platform Admin Auth]
 *     summary: Revoke PlatformAdmin refresh session
 *     responses:
 *       200:
 *         description: Logged out
 */
router.post(
  "/auth/logout",
  validate({ body: refreshSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.logout(req.body.refreshToken);
      successHandler(res, {
        data,
        message: "Platform admin signed out",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/platform-admin/tenants:
 *   get:
 *     tags: [Platform Admin Auth]
 *     summary: List tenants for the vitacore-admin tenant switcher
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Tenant list
 */
router.get(
  "/tenants",
  authenticatePlatformAdmin,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.platformAdmin) {
        throw new ForbiddenError("Platform admin token required");
      }
      const data = await service.listTenants();
      successHandler(res, {
        data,
        message: "Tenants fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export const PlatformAdminRouter = router;
