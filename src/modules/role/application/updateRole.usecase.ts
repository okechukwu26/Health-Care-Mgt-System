import { RoleRepository } from "../domain/role.repository";
import { RoleNotFoundError, RoleNotEditableError } from "../domain/role.errors";

export class UpdateRoleUsecase {
  constructor(private roleRepo: RoleRepository) {}

  async execute(
    roleId: string,
    tenantId: string,
    input: { name: string; description: string },
  ) {
    const role = await this.roleRepo.getTenantRole(roleId, tenantId);
    if (!role) throw new RoleNotFoundError();

    role.assertEditable();

    await this.roleRepo.update(roleId, input);

    return this.roleRepo.getTenantRole(roleId, tenantId);
  }
}
