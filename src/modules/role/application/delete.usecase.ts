import { BadRequestError } from "../../../errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { RoleRepository } from "../domain/role.repository";

export class DeleteRoleUsecase {
  constructor(private roleRepo: RoleRepository) {}
  async execute(roleId: string, tenantId: string) {
    const role = await this.roleRepo.findById(roleId, tenantId);
    if (!role) {
      throw new BadRequestError("role not found");
    }

    role.assertEditable();
    role.checkForMember();
    await runInTransaction(async () => {
      await this.roleRepo.deleteRolePermission(roleId);
      await this.roleRepo.deleteRole(roleId, tenantId);
    });
  }
}
