import crypto from "node:crypto";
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

  const requestId =
    (req.header("x-request-id") || crypto.randomUUID()).toString();
  res.setHeader("X-Request-Id", requestId);

  runWithTenantContext(
    {
      tenantId: req.auth.tenantId,
      userId: req.auth.userId,
      membershipId: req.auth.membershipId,
      locationId: req.auth.assignedLocationId ?? null,
      requestId,
      ipAddress: req.ip || req.socket.remoteAddress || "unknown",
      userAgent: req.header("user-agent") || "unknown",
    },
    () => {
      next();
    },
  );
}
