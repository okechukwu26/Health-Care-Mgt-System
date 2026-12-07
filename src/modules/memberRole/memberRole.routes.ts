import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";

import { membershipRoleRepo, roleRepo } from "../repo";
import { ChangeMembershipRoleUseCase } from "./application/changeMembershipRole.usecase";
import { AssignRoleToMembershipUseCase } from "./application/assignRoleToMembership.usecase";
import { RemoveRoleFromMembershipUseCase } from "./application/removeRoleFromMembership.usecase";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validatePermission } from "../../shared/middleware/permission";
import { validate } from "../../shared/middleware/validate";
import { PermissionCode } from "../role/permission.enum";

const router = Router();
const changeMembershipRoleUsecase = new ChangeMembershipRoleUseCase(
  membershipRoleRepo,
  roleRepo,
);
const assignMembershipRoleUsecase = new AssignRoleToMembershipUseCase(
  membershipRoleRepo,
  roleRepo,
);
const removeMemberRoleUsecase = new RemoveRoleFromMembershipUseCase(
  membershipRoleRepo,
  roleRepo,
);

const changeRoleSchema = z.object({
  membershipId: z.string().uuid(),
  fromRoleId: z.string().uuid(),
  toRoleId: z.string().uuid(),
});

const memberRoleActionSchema = z.object({
  membershipId: z.string().uuid(),
  roleId: z.string().uuid(),
});

router.post(
  "/change-role",
  validatePermission(PermissionCode.RoleAssign),
  validate({ body: changeRoleSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { fromRoleId, toRoleId, membershipId } = req.body as z.infer<
        typeof changeRoleSchema
      >;

      const data = await changeMembershipRoleUsecase.execute(
        membershipId,
        fromRoleId,
        toRoleId,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "role changed successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/assign-role",
  validatePermission(PermissionCode.RoleAssign),
  validate({ body: memberRoleActionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { membershipId, roleId } = req.body as z.infer<
        typeof memberRoleActionSchema
      >;
      const data = await assignMembershipRoleUsecase.execute(
        membershipId,
        roleId,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "role assigned succesfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/remove-role",
  validatePermission(PermissionCode.RoleAssign),
  validate({ body: memberRoleActionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { roleId, membershipId } = req.body as z.infer<
        typeof memberRoleActionSchema
      >;
      const data = await removeMemberRoleUsecase.execute(
        membershipId,
        roleId,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "role removed",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as MembershipRoleRouter };
