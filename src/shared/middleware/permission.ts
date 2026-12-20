import { NextFunction, Request, Response } from "express";
import { PermissionCode } from "../../modules/role/permission.enum";
import { AuthContext } from "../../types/express";
import { db } from "../kernel/prisma";
import { ForbiddenError } from "../../errors";
import { RoleCode } from "../../modules/role/roleEnum";

export const validatePermission =
  (permission: PermissionCode | PermissionCode[]) =>
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const auth = req.auth as AuthContext;
        if (!auth) {
          next();
          return;
        }
        const { membershipId, tenantId, roles } = auth;

        const flatRole = (roles || []).flatMap((item) => [item.code, item.name]);

        // Super admin or Owner bypasses all permission checks
        if (
          auth.isSuperAdmin ||
          (auth as any).membershipType === "OWNER" ||
          flatRole.includes(RoleCode.SUPER_ADMIN) ||
          flatRole.includes("SUPER_ADMIN") ||
          flatRole.includes("SUPER ADMIN") ||
          flatRole.includes("OWNER")
        ) {
          next();
          return;
        }

        const permissionsToCheck = Array.isArray(permission)
          ? permission
          : [permission];

        const dbRole = await db().role.findMany({
          where: {
            tenantId,
            membershipRoles: {
              some: { membershipId },
            },
          },
          select: {
            id: true,
            rolePermissions: {
              select: {
                permission: {
                  select: { code: true, name: true },
                },
              },
            },
          },
        });

        const grantedCodes = new Set(
          dbRole
            .flatMap((r) => r.rolePermissions)
            .map((rp) => rp.permission.code),
        );

        const hasPermission = permissionsToCheck.some((p) => grantedCodes.has(p));


        if (!hasPermission) {
          const required = await db().permission.findFirst({
            where: { code: { in: permissionsToCheck } },
            select: { name: true },
          });

          throw new ForbiddenError(
            `You do not have permission to ${required?.name ?? permissionsToCheck.join(", ")}`,
          );
        }

        next();
      } catch (error) {
        next(error);
      }
    };

/**
 * Restricts platform-level monitoring/operations (health, request metrics,
 * error logs, platform feature flags) to system admins only.
 *
 * Hooks into the existing AuthContext + Permission system:
 * - If `SYSTEM_ADMIN_EMAILS` env var is configured (comma-separated), the
 *   authenticated user's email must be in that allowlist.
 * - Otherwise, the caller must be a super-admin (`auth.isSuperAdmin`) or hold
 *   the required `PermissionCode` (e.g. `system:monitoring:read`).
 */
export const validateSystemAdmin =
  (
    permission: PermissionCode | PermissionCode[] = PermissionCode.SystemMonitoringRead,
  ) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.platformAdmin) {
        next();
        return;
      }

      const auth = req.auth as AuthContext | undefined;
      if (!auth) {
        throw new ForbiddenError("Authentication required");
      }

      const allowlistRaw = process.env.SYSTEM_ADMIN_EMAILS?.trim();
      if (allowlistRaw) {
        const allowlist = new Set(
          allowlistRaw
            .split(",")
            .map((e) => e.trim().toLowerCase())
            .filter(Boolean),
        );
        const user = await db().user.findUnique({
          where: { id: auth.userId },
          select: { email: true },
        });
        if (!user || !allowlist.has(user.email.toLowerCase())) {
          throw new ForbiddenError(
            "Platform system administrator access required",
          );
        }
        next();
        return;
      }

      return validatePermission(permission)(req, res, next);
    } catch (error) {
      next(error);
    }
  };
