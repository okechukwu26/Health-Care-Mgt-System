import { RoleNotFoundError } from "../domain/role.errors";
export class UpdateRoleUsecase {
    roleRepo;
    constructor(roleRepo) {
        this.roleRepo = roleRepo;
    }
    async execute(roleId, tenantId, input) {
        const role = await this.roleRepo.getTenantRole(roleId, tenantId);
        if (!role)
            throw new RoleNotFoundError();
        role.assertEditable();
        await this.roleRepo.update(roleId, input);
        return this.roleRepo.getTenantRole(roleId, tenantId);
    }
}
//# sourceMappingURL=updateRole.usecase.js.map