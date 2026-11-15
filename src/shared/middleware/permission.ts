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
