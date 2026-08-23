import { RoleRepository } from "../domain/role.repository";
export declare class AssignUsecase {
    private roleRepo;
    constructor(roleRepo: RoleRepository);
    assignPermissions(input: {
        roleId: string;
        permissionIds: string[];
        tenantId: string;
    }): Promise<{
        assigned: string[];
        alreadyAssigned: string[];
    }>;
    removePermissionsFromRole(input: {
        roleId: string;
        permissionIds: string[];
        tenantId: string;
    }): Promise<{
        removed: string[];
        notAssigned: string[];
    }>;
}
//# sourceMappingURL=assignRole.usecase.d.ts.map