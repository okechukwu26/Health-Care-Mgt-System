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

      if (!hasPermission) {
        const required = await db().permission.findUnique({
          where: { code: permission },
          select: { name: true },
        });

        throw new ForbiddenError(
          `You do not have permission to ${required?.name ?? permission}`,
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
