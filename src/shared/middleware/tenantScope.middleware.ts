import { Request, Response, NextFunction } from "express";
import { runWithTenantContext } from "../kernel/tenantContext";
import { ForbiddenError } from "../../errors";

export function tenantScope(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!req.auth?.tenantId) {
    throw new ForbiddenError("Missing bearer token");
  }

  runWithTenantContext(
    {
      tenantId: req.auth.tenantId,
      userId: req.auth.userId,
      membershipId: req.auth.membershipId,
    },
    () => {
      next();
    },
  );
}
