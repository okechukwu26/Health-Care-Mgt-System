import { NextFunction, Request, Response, Router } from "express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import { validateSystemAdmin } from "../../shared/middleware/permission";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { AuthContext } from "../../types/express";
import { PermissionCode } from "../role/permission.enum";
import { MonitoringService } from "./monitoring.service";
import {
  cleanupMetricsSchema,
  errorIdParamSchema,
  listErrorsQuerySchema,
  metricsQuerySchema,
  resolveErrorBodySchema,
} from "./validation";

const router = Router();
const service = new MonitoringService();

router.use(authenticate);

/**
 * @openapi
 * /api/v1/admin/monitoring/health:
 *   get:
 *     tags: [System Monitoring]
 *     summary: Platform health snapshot (DB, Redis, memory, CPU, uptime)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Health snapshot
 */
router.get(
  "/health",
  validateSystemAdmin(PermissionCode.SystemMonitoringRead),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await service.getHealthSnapshot();
      successHandler(res, {
        data,
        message: "System health snapshot",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/monitoring/metrics:
 *   get:
 *     tags: [System Monitoring]
 *     summary: Aggregated Express request metrics (RPM, error rate, p50/p95, slowest routes)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Request metrics
 */
router.get(
  "/metrics",
  validateSystemAdmin(PermissionCode.SystemMonitoringRead),
  validate({ query: metricsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const minutes = Number(req.query.minutes ?? 60);
      const data = await service.getRequestMetrics(minutes);
      successHandler(res, {
        data,
        message: "Request metrics fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/monitoring/metrics/cleanup:
 *   post:
 *     tags: [System Monitoring]
 *     summary: Delete MetricBucket rows older than retentionDays
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Cleanup result
 */
router.post(
  "/metrics/cleanup",
  validateSystemAdmin(PermissionCode.SystemMonitoringManage),
  validate({ body: cleanupMetricsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const retentionDays = Number(req.body.retentionDays ?? 14);
      const data = await service.cleanupMetrics(retentionDays);
      successHandler(res, {
        data,
        message: "Metric buckets cleaned up",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/monitoring/errors:
 *   get:
 *     tags: [System Monitoring]
 *     summary: List captured backend error logs (sanitized; never stores patient payloads)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Paginated error logs
 */
router.get(
  "/errors",
  validateSystemAdmin(PermissionCode.SystemMonitoringRead),
  validate({ query: listErrorsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const q = req.query as Record<string, unknown>;
      const resolved =
        q.resolved === "true"
          ? true
          : q.resolved === "false"
            ? false
            : typeof q.resolved === "boolean"
              ? q.resolved
              : undefined;
      const data = await service.listErrorLogs({
        resolved,
        search: q.search as string | undefined,
        page: Number(q.page ?? 1),
        limit: Number(q.limit ?? 20),
      });
      successHandler(res, {
        data,
        message: "Error logs fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/monitoring/errors/{id}/resolve:
 *   patch:
 *     tags: [System Monitoring]
 *     summary: Mark an error log as resolved or unresolved
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Error log updated
 */
router.patch(
  "/errors/:id/resolve",
  validateSystemAdmin(PermissionCode.SystemMonitoringManage),
  validate({ params: errorIdParamSchema, body: resolveErrorBodySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.toggleErrorResolved(
        String(req.params.id),
        Boolean(req.body.resolved),
        auth.userId,
      );
      successHandler(res, {
        data,
        message: "Error log status updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export const MonitoringRouter = router;
