import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { PrismaTenantConnectionRepository } from "./infrastructure/prismaTenantConnection.repository";
import { TenantConnectionUseCases } from "./application/tenantConnection.usecases";
import {
  requestTenantConnectionSchema,
  respondTenantConnectionSchema,
} from "./tenantConnection.validation";

const router = Router();
const connectionRepo = new PrismaTenantConnectionRepository();
const connectionUseCases = new TenantConnectionUseCases(connectionRepo);

/**
 * GET /api/v1/tenant-connections
 * List connections for the current tenant (sent, received, or all)
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { page, limit, type, status, search } = req.query as any;

    const data = await connectionUseCases.listConnections(tenantId, {
      page,
      limit,
      type,
      status,
      search,
    });

    successHandler(res, {
      data,
      message: "Tenant connections retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});
router.get(
  "/without/connection",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { page, limit, type, status, search } = req.query as any;

      const data = await connectionUseCases.listTenantWithoutConnections(
        tenantId,
        {
          page,
          limit,
          type,
          status,
          search,
        },
      );

      successHandler(res, {
        data,
        message: "Tenant connections retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/tenant-connections/accepted
 * Quick lookup of active connected facilities for transfers
 */
router.get(
  "/accepted",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data =
        await connectionUseCases.getActiveAcceptedConnections(tenantId);

      successHandler(res, {
        data,
        message: "Accepted connected facilities retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/tenant-connections/directory
 * Directory search to discover hospitals to connect with
 */
router.get(
  "/directory",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { search } = req.query as { search?: string };

      const data = await connectionUseCases.listAvailableDirectory(
        tenantId,
        search,
      );

      successHandler(res, {
        data,
        message: "Healthcare facilities directory retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/tenant-connections/:id
 * Retrieve a single connection record
 */
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const id = String(req.params.id);

    const data = await connectionUseCases.getConnectionById(id, tenantId);

    successHandler(res, {
      data,
      message: "Facility connection retrieved",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/v1/tenant-connections/request
 * Send connection request to another tenant
 */
router.post(
  "/request",
  validate({ body: requestTenantConnectionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;

      const data = await connectionUseCases.requestConnection(
        tenantId,
        membershipId,
        req.body,
      );

      successHandler(res, {
        data,
        message: "Facility connection request sent successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * PATCH /api/v1/tenant-connections/:id/respond
 * Accept, reject, or disconnect
 */
router.patch(
  "/:id/respond",
  validate({ body: respondTenantConnectionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const id = String(req.params.id);

      const data = await connectionUseCases.respondToConnection(
        id,
        tenantId,
        membershipId,
        req.body,
      );

      successHandler(res, {
        data,
        message: `Connection status updated to ${req.body.action}`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * DELETE /api/v1/tenant-connections/:id
 * Cancel or delete connection
 */
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const id = String(req.params.id);

      await connectionUseCases.cancelOrDeleteConnection(id, tenantId);

      successHandler(res, {
        data: { success: true },
        message: "Facility connection removed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as TenantConnectionRouter };
