import { NextFunction, Request, Response, Router } from "express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import { validatePermission } from "../../shared/middleware/permission";
import { successHandler } from "../../shared/middleware/successHandler";
import { tenantScope } from "../../shared/middleware/tenantScope.middleware";
import { validate } from "../../shared/middleware/validate";
import { AuthContext } from "../../types/express";
import { PermissionCode } from "../role/permission.enum";
import {
  AdminAnalyticsService,
  AnalyticsRange,
} from "./adminAnalytics.service";
import { analyticsRangeQuerySchema } from "./validation";

const router = Router();
const service = new AdminAnalyticsService();

router.use(authenticate, tenantScope);

/**
 * @openapi
 * /api/v1/admin/analytics:
 *   get:
 *     tags: [Admin Analytics]
 *     summary: Server-side KPI and chart aggregates for the tenant admin dashboard
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: range
 *         schema:
 *           type: string
 *           enum: [7d, 30d, 90d]
 *     responses:
 *       200:
 *         description: Dashboard KPIs and chart datasets
 */
router.get(
  "/",
  validatePermission(PermissionCode.AdminAnalyticsRead),
  validate({ query: analyticsRangeQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const range = ((req.query.range as string) || "30d") as AnalyticsRange;
      const data = await service.getDashboardAnalytics(auth.tenantId, range);
      successHandler(res, {
        data,
        message: "Admin analytics fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export const AdminAnalyticsRouter = router;
