import { RoleNotFoundError, NoPermissionsProvidedError, } from "../domain/role.errors";
export class AssignUsecase {
    roleRepo;
    constructor(roleRepo) {
        this.roleRepo = roleRepo;
    }
    async assignPermissions(input) {
        if (!input.permissionIds?.length) {
            throw new NoPermissionsProvidedError();
        }
        const role = await this.roleRepo.getTenantRole(input.roleId, input.tenantId);
        if (!role)
            throw new RoleNotFoundError();
        role.assertEditable();
        const uniqueIds = [...new Set(input.permissionIds)];
        const toAssign = role.filterUnassigned(uniqueIds);
        const alreadyAssigned = role.filterAssigned(uniqueIds);
        if (toAssign.length) {
            await this.roleRepo.assignPermissions(input.roleId, toAssign);
        }
        return { assigned: toAssign, alreadyAssigned };
    }
    async removePermissionsFromRole(input) {
        if (!input.permissionIds?.length) {
            throw new NoPermissionsProvidedError();
        }
        const role = await this.roleRepo.getTenantRole(input.roleId, input.tenantId);
        if (!role)
            throw new RoleNotFoundError();
        role.assertEditable();
        const uniqueIds = [...new Set(input.permissionIds)];
        const toRemove = role.filterAssigned(uniqueIds);
        const notAssigned = role.filterUnassigned(uniqueIds);
        if (toRemove.length) {
            await this.roleRepo.removePermissions(input.roleId, toRemove);
        }
        return { removed: toRemove, notAssigned };
    }
}
//# sourceMappingURL=assignRole.usecase.js.map