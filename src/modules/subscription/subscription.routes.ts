import { NextFunction, Request, Response, Router } from "express";
import { GetCurrentTenantSubscription } from "./application/getTenantSubscription";
import { subscriptionRepo, tenantSubEventRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { SubscriptionStatus } from "../../generated/prisma/enums";

const router = Router();
const getTenantSub = new GetCurrentTenantSubscription(
  tenantSubEventRepo,
  subscriptionRepo,
);

/**
 * @swagger
 * /api/v1/subscription-event/current:
 *   get:
 *     summary: Get current tenant subscription
 *     description: Returns the active (or most recent) subscription for the authenticated tenant, including plan and pricing details.
 *     tags:
 *       - Subscription Event
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current subscription returned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: current subscription returned
 *                 data:
 *                   type: object
 *                   description: The tenant's current subscription, including plan and price.
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: No subscription found for this tenant.
 */
router.get(
  "/current",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;

      const data = await getTenantSub.getCurrentTenantSub(tenantId);
      successHandler(res, {
        data,
        message: "current subscription returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @swagger
 * /api/v1/subscription-event:
 *   get:
 *     summary: Get tenant subscription transaction history
 *     description: Returns a paginated, searchable history of subscription events (renewals, upgrades, downgrades, cancellations, etc.) for the authenticated tenant. Search matches against plan name or plan tier; status filters events where the transition's from or to status matches.
 *     tags:
 *       - Subscription Event
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         required: false
 *         description: Page number, 1-indexed. Defaults to 1 if omitted.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         required: false
 *         description: Results per page (max 100). Defaults to 20 if omitted.
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Free-text search against the from/to plan name or plan tier.
 *         example: Professional
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [TRIALING, ACTIVE, PAST_DUE, INCOMPLETE, CANCELED, DEACTIVATED]
 *         required: false
 *         description: Filter events where either the from or to status matches this value.
 *     responses:
 *       200:
 *         description: Subscription transaction history returned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: okay
 *                 data:
 *                   type: object
 *                   properties:
 *                     results:
 *                       type: array
 *                       items:
 *                         type: object
 *                         description: A subscription event row, including related plan/price data.
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *       401:
 *         description: Unauthorized.
 */
router.get("/", validatePermission([PermissionCode.TenantRead, PermissionCode.SystemSettingsRead]), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search, status } = req.query as unknown as {
      page: number;
      limit: number;
      search: string;
      status: SubscriptionStatus;
    };
    const { tenantId } = req.auth as AuthContext;
    const data = await getTenantSub.getTenantTransactionHistory({
      page: Number(page),
      limit: Number(limit),
      status,
      search,
      tenantId,
    });
    successHandler(res, {
      data,
      message: "okay",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

export { router as TenantSubscriptionEventRouter };
