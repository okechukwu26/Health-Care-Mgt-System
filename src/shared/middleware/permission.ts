import { NextFunction, Request, Response } from "express";
import { PermissionCode } from "../../modules/role/permission.enum";
import { AuthContext } from "../../types/express";
import { db } from "../kernel/prisma";
import { ForbiddenError } from "../../errors";

export const validatePermission =
  (permission: PermissionCode) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { membershipId, tenantId } = req.auth as AuthContext;
      console.log(membershipId, tenantId);

      const roles = await db().role.findMany({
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

      const hasPermission = roles
        .flatMap((r) => r.rolePermissions)
        .some((rp) => rp.permission.code === permission);

      const permissions = roles
        .flatMap((item) => item.rolePermissions)
        .flatMap((item) => item.permission);
      if (!hasPermission) {
        const permissionName = permissions.find(
          (p) => p.code === permission,
        )?.name;
        throw new ForbiddenError(
          `You do not have permission to ${permissionName ?? permission}`,
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
