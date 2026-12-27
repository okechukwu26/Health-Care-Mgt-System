import { Request, Response, NextFunction } from "express";
import { verifyPlatformAdminToken } from "../../modules/platformAdmin/platformAdmin.service";
import { db } from "../kernel/prisma";
import { DomainError } from "../kernel/domainError";
import { AuthContext } from "../../types/express";
import { authenticate } from "./auth.middleware";

class UnauthorizedError extends DomainError {
  readonly statusCode = 401;
  readonly code = "UNAUTHORIZED";
}

function extractBearerToken(req: Request): string {
  const header = req.header("authorization") ?? "";
  return header.startsWith("Bearer ") ? header.slice(7) : "";
}

async function attachPlatformAdminContext(
  req: Request,
  adminId: string,
): Promise<void> {
  const admin = await db().platformAdmin.findUnique({
    where: { id: adminId },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      isActive: true,
    },
  });
  if (!admin || !admin.isActive) {
    throw new UnauthorizedError("Platform admin account is inactive");
  }

  req.platformAdmin = {
    adminId: admin.id,
    email: admin.email,
    firstName: admin.firstName,
    lastName: admin.lastName,
    role: admin.role,
  };

  const requestedTenantId = req.header("x-tenant-id")?.trim();
  const targetTenant = requestedTenantId
    ? await db().tenant.findFirst({
        where: { id: requestedTenantId, deletedAt: null },
        select: { id: true, name: true },
      })
    : await db().tenant.findFirst({
        where: { deletedAt: null },
        orderBy: { createdAt: "asc" },
        select: { id: true, name: true },
      });

  req.auth = {
    userId: admin.id,
    tenantId: targetTenant?.id ?? "",
    membershipId: admin.id,
    membershipType: "OWNER",
    roles: [{ id: "platform-admin", name: admin.role, code: "SUPER_ADMIN" }],
    tenantName: targetTenant?.name ?? "Platform",
    sessionId: admin.id,
    isSuperAdmin: true,
    assignedLocationId: null,
    currentSubscription: {
      id: "platform",
      trialEndsAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      status: "ACTIVE" as any,
    },
  } as AuthContext;
}

/**
 * Strictly authenticates requests from the standalone vitacore-admin app
 * using PlatformAdmin JWTs. Never touches regular tenant user sessions.
 */
export async function authenticatePlatformAdmin(
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const rawToken = extractBearerToken(req);
    if (!rawToken) throw new UnauthorizedError("Missing bearer token");

    const payload = verifyPlatformAdminToken(rawToken);
    if (!payload) {
      throw new UnauthorizedError("Invalid platform admin token");
    }

    await attachPlatformAdminContext(req, payload.sub);
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Only for shared routes (e.g. /api/v1/tickets) accessed by both
 * regular HMS users and PlatformAdmins.
 */
export async function authenticateUserOrPlatformAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const rawToken = extractBearerToken(req);
    if (!rawToken) throw new UnauthorizedError("Missing bearer token");

    const platformPayload = verifyPlatformAdminToken(rawToken);
    if (platformPayload) {
      await attachPlatformAdminContext(req, platformPayload.sub);
      next();
      return;
    }

    await authenticate(req, res, next);
  } catch (err) {
    next(err);
  }
}
