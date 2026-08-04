import { Request, Response, NextFunction } from "express";
import { runWithTenantContext } from "../kernel/tenantContext";
import { ForbiddenError } from "../../errors";

// Extend Express's Request type with what auth.middleware attaches.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: { tenantId: string; userId: string };
    }
  }
}

/**
 * Must run AFTER auth middleware (req.auth needs to already be populated).
 * Every route handler downstream — and every repository it calls into,
 * however many layers deep — can now call currentTenantId() safely.
 */
export function tenantScope(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!req.auth?.tenantId) {
    throw new ForbiddenError("Missing bearer token");
  }

  runWithTenantContext(
    { tenantId: req.auth.tenantId, userId: req.auth.userId },
    () => {
      next();
    },
  );
}
