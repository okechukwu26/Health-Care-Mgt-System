import { Request, Response, NextFunction } from "express";
import crypto from "node:crypto";
import { verifyPlatformAdminToken } from "../../modules/platformAdmin/platformAdmin.service";
import { JwtTokenService } from "../../modules/auth/infrastructure/jwtTokenService";
import { PrismaSessionRepository } from "../../modules/auth/infrastructure/prismaSession.repository";
import { db } from "../kernel/prisma";
import { DomainError } from "../kernel/domainError";
import {
  MembershipStatus,
  MembershipType,
  SessionRevokedReason,
  SubscriptionStatus,
} from "../../generated/prisma/enums";
import { RefreshTokenPayload } from "../../modules/auth/domain/tokenService";
import { AuthContext } from "../../types/express";
import { hashToken } from "../kernel/hashToken";
import { RoleCode } from "../../modules/role/roleEnum";

const tokenService = new JwtTokenService();
const sessionRepo = new PrismaSessionRepository();

// What we attach to req so downstream middleware and handlers can read it
// without hitting the DB again.
// declare global {
//   namespace Express {
//     interface Request {
//       auth?: {
//         userId: string;
//         tenantId: string;
//         membershipId: string;
//         role: string;
//         sessionId: string;
//       };
//     }
//   }
// }

class UnauthorizedError extends DomainError {
  readonly statusCode = 401;
  readonly code = "UNAUTHORIZED";
}

class ForbiddenError extends DomainError {
  readonly statusCode = 403;
  readonly code = "FORBIDDEN";
}

// function sha256(value: string): string {
//   return crypto.createHash("sha256").update(value).digest("hex");
// }

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // ── 1. Extract bearer token ──────────────────────────────────────────────

    const header = req.header("authorization") ?? "";
    let rawToken = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!rawToken && req.method === "GET" && req.path === "/api/v1/attendance/stream" && typeof req.query.token === "string") {
      rawToken = req.query.token;
    }
    if (!rawToken) throw new UnauthorizedError("Missing bearer token");

    const platformPayload = verifyPlatformAdminToken(rawToken);
    if (platformPayload) {
      const admin = await db().platformAdmin.findUnique({
        where: { id: platformPayload.sub },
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

      next();
      return;
    }

    const payload = tokenService.verifyAccess(rawToken);

    const { jti, tenantId, userId } = payload as RefreshTokenPayload;
    if (!jti) throw new UnauthorizedError("Token missing jti claim");

    const session = await sessionRepo.findByJti(jti);
    if (!session) throw new UnauthorizedError("Session not found");

    const now = new Date();
    if (!session.isValid(now)) {
      throw new UnauthorizedError(
        session.revokedReason === SessionRevokedReason.SUSPENDED
          ? "Your access to this workspace has been suspended"
          : "Session expired or revoked — please log in again",
      );
    }

    const membership = await db().membership.findFirst({
      where: { id: session.membershipId, deletedAt: null },
      select: {
        id: true,
        tenantId: true,
        type: true,
        primaryLocationId: true,
        user: {
          select: {
            id: true,
            status: true,
            deletedAt: true,
          },
        },
        staffProfile: {
          select: {
            id: true,
            locationId: true,
            assignments: {
              where: { isActive: true },
              select: { locationId: true, isPrimary: true },
            },
          },
        },
        roles: {
          select: {
            locationId: true,
            role: {
              select: {
                id: true,
                code: true,
                name: true,
              },
            },
          },
        },
        status: true,
        tenant: {
          select: {
            name: true,
            currentSubscription: {
              select: {
                id: true,
                trialEndsAt: true,
                status: true,
                gracePeriodEndsAt: true, // see below
              },
            },
          },
        },
      },
    });
    const user =
      membership?.user &&
      membership.user.id === userId &&
      membership.user.deletedAt === null
        ? membership.user
        : null;
    if (!membership) throw new ForbiddenError("Membership not found");
    if (membership.status === "SUSPENDED") {
      throw new ForbiddenError(
        "Your access to this workspace has been suspended",
      );
    }
    if (membership.status === MembershipStatus.DEACTIVATED) {
      throw new ForbiddenError(
        "Your access to this workspace has been deactivated",
      );
    }
    if (membership.tenantId !== tenantId) {
      throw new ForbiddenError("Token tenant does not match membership");
    }
    const subscription = membership.tenant.currentSubscription;
    const urlPath = (req.originalUrl || "").split("?")[0] || "";
    const isSubscriptionExemptRoute =
      urlPath.startsWith("/api/v1/payment/") ||
      urlPath.startsWith("/api/v1/subscription-event/") ||
      urlPath.startsWith("/api/v1/plans");
    if (!subscription) {
      throw new ForbiddenError(
        "This tenant does not have a subscription record",
      );
    }

    if (
      !isSubscriptionExemptRoute &&
      subscription?.status === SubscriptionStatus.TRIALING &&
      subscription.trialEndsAt &&
      subscription.trialEndsAt <= new Date()
    ) {
      throw new ForbiddenError(
        "Your trial subscription has expired. Please subscribe to continue.",
      );
    }

    if (
      !isSubscriptionExemptRoute &&
      subscription.status === SubscriptionStatus.DEACTIVATED
    ) {
      throw new ForbiddenError("your tenant subscription has been deactivated");
    }
    if (
      !isSubscriptionExemptRoute &&
      subscription.status === SubscriptionStatus.PAST_DUE &&
      subscription.gracePeriodEndsAt &&
      subscription.gracePeriodEndsAt <= new Date()
    ) {
      throw new ForbiddenError(
        "Your subscription grace period has ended. Please update your payment method to continue.",
      );
    }

    if (!user) throw new UnauthorizedError("User not found");
    if (user.status === "SUSPENDED" || user.status === "DEACTIVATED") {
      throw new ForbiddenError("This account has been suspended");
    }

    const LAST_USED_THROTTLE_MS = 5 * 60 * 1000;
    const lastUsedMs = session.toProps().lastUsedAt?.getTime() ?? 0;
    if (now.getTime() - lastUsedMs > LAST_USED_THROTTLE_MS) {
      sessionRepo.touchLastUsed(session.id).catch((err) => {
        console.error("[authenticate] touchLastUsed failed", err);
      });
    }

    const roles = membership.roles.flatMap((item) => item.role);
    const roleCodes = roles.map((r) => r.code);
    const isSuperAdmin =
      membership.type === MembershipType.OWNER ||
      roleCodes.includes(RoleCode.SUPER_ADMIN) ||
      roleCodes.includes("SUPER_ADMIN" as any) ||
      roleCodes.includes("OWNER" as any);

    // Primary or active assigned location for staff member
    const primaryAssignment = membership.staffProfile?.assignments.find(
      (a) => a.isPrimary,
    );
    const anyAssignment = membership.staffProfile?.assignments[0];
    const assignedLocationId = isSuperAdmin
      ? null
      : (membership.staffProfile?.locationId ||
        primaryAssignment?.locationId ||
        anyAssignment?.locationId ||
        membership.primaryLocationId ||
        null);

    req.auth = {
      userId: user.id,
      tenantId: membership.tenantId,
      membershipId: membership.id,
      membershipType: membership.type,
      roles: roles,
      sessionId: session.id,
      isSuperAdmin,
      assignedLocationId,
      currentSubscription: membership.tenant.currentSubscription,
      tenantName: membership.tenant.name,
    } as AuthContext;

    next();
  } catch (err) {
    next(err);
  }
}
