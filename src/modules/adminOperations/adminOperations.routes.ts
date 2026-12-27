import { NextFunction, Request, Response, Router } from "express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import {
  validatePermission,
  validateSystemAdmin,
} from "../../shared/middleware/permission";
import { successHandler } from "../../shared/middleware/successHandler";
import { tenantScope } from "../../shared/middleware/tenantScope.middleware";
import { validate } from "../../shared/middleware/validate";
import { AuthContext } from "../../types/express";
import { PermissionCode } from "../role/permission.enum";
import { AdminOperationsService } from "./adminOperations.service";
import {
  announcementIdParamSchema,
  createAnnouncementSchema,
  featureFlagKeyParamSchema,
  listAuditLogsQuerySchema,
  listTenantUsersQuerySchema,
  membershipIdParamSchema,
  toggleFeatureFlagSchema,
  updateAnnouncementSchema,
} from "./validation";

const router = Router();
const publicRouter = Router();
const service = new AdminOperationsService();

/**
 * @openapi
 * /api/v1/admin/operations/public/flags:
 *   get:
 *     tags: [Admin Operations]
 *     summary: Public read endpoint for feature flags and maintenance mode
 *     responses:
 *       200:
 *         description: Resolved feature flags and maintenanceMode status
 */
publicRouter.get(
  "/flags",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const tenantId =
        typeof req.query.tenantId === "string" ? req.query.tenantId : undefined;
      const data = await service.getPublicFlags(tenantId);
      successHandler(res, {
        data,
        message: "Public feature flags fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/public/announcements:
 *   get:
 *     tags: [Admin Operations]
 *     summary: Public read endpoint for active facility/platform announcements
 *     responses:
 *       200:
 *         description: Active announcements
 */
publicRouter.get(
  "/announcements",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const tenantId =
        typeof req.query.tenantId === "string" ? req.query.tenantId : undefined;
      const data = await service.listActiveAnnouncements(tenantId);
      successHandler(res, {
        data,
        message: "Public announcements fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.use(authenticate, tenantScope);

/**
 * @openapi
 * /api/v1/admin/operations/users:
 *   get:
 *     tags: [Admin Operations]
 *     summary: List and search tenant members
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Paginated tenant members
 */
router.get(
  "/users",
  validatePermission(PermissionCode.UserRead),
  validate({ query: listTenantUsersQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const q = req.query as Record<string, unknown>;
      const data = await service.listTenantUsers({
        tenantId: auth.tenantId,
        search: q.search as string | undefined,
        status: q.status as any,
        page: Number(q.page ?? 1),
        limit: Number(q.limit ?? 20),
      });
      successHandler(res, {
        data,
        message: "Tenant users fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/users/{membershipId}:
 *   get:
 *     tags: [Admin Operations]
 *     summary: Get tenant member details and active sessions
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Member details
 */
router.get(
  "/users/:membershipId",
  validatePermission(PermissionCode.UserRead),
  validate({ params: membershipIdParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.getTenantUserDetail(
        auth.tenantId,
        String(req.params.membershipId),
      );
      successHandler(res, {
        data,
        message: "Tenant user detail fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/users/{membershipId}/suspend:
 *   patch:
 *     tags: [Admin Operations]
 *     summary: Suspend a tenant member and revoke active sessions
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Member suspended
 */
router.patch(
  "/users/:membershipId/suspend",
  validatePermission(PermissionCode.UserSuspend),
  validate({ params: membershipIdParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.suspendMember({
        tenantId: auth.tenantId,
        membershipId: String(req.params.membershipId),
        adminUserId: auth.userId,
      });
      successHandler(res, {
        data,
        message: "Member suspended",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/users/{membershipId}/reactivate:
 *   patch:
 *     tags: [Admin Operations]
 *     summary: Reactivate a suspended tenant member
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Member reactivated
 */
router.patch(
  "/users/:membershipId/reactivate",
  validatePermission(PermissionCode.UserReactivate),
  validate({ params: membershipIdParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.reactivateMember({
        tenantId: auth.tenantId,
        membershipId: String(req.params.membershipId),
        adminUserId: auth.userId,
      });
      successHandler(res, {
        data,
        message: "Member reactivated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/users/{membershipId}/force-logout:
 *   post:
 *     tags: [Admin Operations]
 *     summary: Revoke all active sessions for a tenant member
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Sessions revoked
 */
router.post(
  "/users/:membershipId/force-logout",
  validatePermission([PermissionCode.UserUpdate, PermissionCode.UserSuspend]),
  validate({ params: membershipIdParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.forceLogoutMember({
        tenantId: auth.tenantId,
        membershipId: String(req.params.membershipId),
        adminUserId: auth.userId,
      });
      successHandler(res, {
        data,
        message: "User logged out from all sessions",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/audit-logs:
 *   get:
 *     tags: [Admin Operations]
 *     summary: Query tenant audit logs
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Paginated audit log entries
 */
router.get(
  "/audit-logs",
  validatePermission(PermissionCode.AdminAuditRead),
  validate({ query: listAuditLogsQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const q = req.query as Record<string, unknown>;
      const data = await service.listAuditLogs({
        tenantId: auth.tenantId,
        action: q.action as any,
        entityType: q.entityType as string | undefined,
        actorUserId: q.actorUserId as string | undefined,
        search: q.search as string | undefined,
        dateFrom: q.dateFrom ? new Date(String(q.dateFrom)) : undefined,
        dateTo: q.dateTo ? new Date(String(q.dateTo)) : undefined,
        page: Number(q.page ?? 1),
        limit: Number(q.limit ?? 20),
      });
      successHandler(res, {
        data,
        message: "Audit logs fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/feature-flags:
 *   get:
 *     tags: [Admin Operations]
 *     summary: List platform and tenant feature flags
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Feature flag list
 */
router.get(
  "/feature-flags",
  validatePermission([
    PermissionCode.AdminFeatureFlagManage,
    PermissionCode.SystemMonitoringManage,
  ]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.listFeatureFlags(auth.tenantId);
      successHandler(res, {
        data,
        message: "Feature flags fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/feature-flags/{key}:
 *   patch:
 *     tags: [Admin Operations]
 *     summary: Toggle a tenant or platform feature flag
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Feature flag updated
 */
router.patch(
  "/feature-flags/:key",
  validate({
    params: featureFlagKeyParamSchema,
    body: toggleFeatureFlagSchema,
  }),
  async (req: Request, res: Response, next: NextFunction) => {
    const scope = (req.body.scope as "TENANT" | "PLATFORM") ?? "TENANT";
    const guard =
      scope === "PLATFORM"
        ? validateSystemAdmin(PermissionCode.SystemMonitoringManage)
        : validatePermission(PermissionCode.AdminFeatureFlagManage);

    return guard(req, res, async (err?: unknown) => {
      if (err) {
        next(err);
        return;
      }
      try {
        const auth = req.auth as AuthContext;
        const data = await service.toggleFeatureFlag({
          tenantId: auth.tenantId,
          adminUserId: auth.userId,
          key: String(req.params.key),
          enabled: Boolean(req.body.enabled),
          scope,
          name: req.body.name,
          description: req.body.description,
        });
        successHandler(res, {
          data,
          message: "Feature flag updated",
          statusCode: 200,
        });
      } catch (error) {
        next(error);
      }
    });
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/announcements/active:
 *   get:
 *     tags: [Admin Operations]
 *     summary: Fetch active announcements for the authenticated user's tenant
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Active announcements
 */
router.get(
  "/announcements/active",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.listActiveAnnouncements(auth.tenantId);
      successHandler(res, {
        data,
        message: "Active announcements fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/announcements:
 *   get:
 *     tags: [Admin Operations]
 *     summary: List all announcements for admin management
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Announcements list
 */
router.get(
  "/announcements",
  validatePermission(PermissionCode.AdminAnnouncementManage),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.listAnnouncementsAdmin(auth.tenantId);
      successHandler(res, {
        data,
        message: "Announcements fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/announcements:
 *   post:
 *     tags: [Admin Operations]
 *     summary: Create an announcement banner
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       201:
 *         description: Announcement created
 */
router.post(
  "/announcements",
  validatePermission(PermissionCode.AdminAnnouncementManage),
  validate({ body: createAnnouncementSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.createAnnouncement({
        tenantId: auth.tenantId,
        adminUserId: auth.userId,
        isPlatformAdmin: Boolean(req.platformAdmin),
        ...req.body,
      });
      successHandler(res, {
        data,
        message: "Announcement created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/announcements/{id}:
 *   patch:
 *     tags: [Admin Operations]
 *     summary: Update an announcement banner
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Announcement updated
 */
router.patch(
  "/announcements/:id",
  validatePermission(PermissionCode.AdminAnnouncementManage),
  validate({
    params: announcementIdParamSchema,
    body: updateAnnouncementSchema,
  }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.updateAnnouncement({
        id: String(req.params.id),
        tenantId: auth.tenantId,
        adminUserId: auth.userId,
        ...req.body,
      });
      successHandler(res, {
        data,
        message: "Announcement updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/admin/operations/announcements/{id}:
 *   delete:
 *     tags: [Admin Operations]
 *     summary: Delete an announcement banner
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Announcement deleted
 */
router.delete(
  "/announcements/:id",
  validatePermission(PermissionCode.AdminAnnouncementManage),
  validate({ params: announcementIdParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await service.deleteAnnouncement(
        String(req.params.id),
        auth.tenantId,
        auth.userId,
      );
      successHandler(res, {
        data,
        message: "Announcement deleted",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export const AdminOperationsRouter = router;
export const AdminOperationsPublicRouter = publicRouter;
