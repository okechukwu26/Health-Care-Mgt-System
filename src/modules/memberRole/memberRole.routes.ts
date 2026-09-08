import { NextFunction, Request, Response, Router } from "express";

import { membershipRoleRepo, roleRepo } from "../repo";
import { ChangeMembershipRoleUseCase } from "./application/changeMembershipRole.usecase";
import { AssignRoleToMembershipUseCase } from "./application/assignRoleToMembership.usecase";
import { RemoveRoleFromMembershipUseCase } from "./application/removeRoleFromMembership.usecase";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";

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
router.post(
  "/change-role",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;

      const { fromRoleId, toRoleId, membershipId } = req.body;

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
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { membershipId, roleId } = req.body;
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
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { roleId, membershipId } = req.body;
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
