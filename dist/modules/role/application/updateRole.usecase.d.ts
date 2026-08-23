import { RoleRepository } from "../domain/role.repository";
export declare class UpdateRoleUsecase {
    private roleRepo;
    constructor(roleRepo: RoleRepository);
    execute(roleId: string, tenantId: string, input: {
        name: string;
        description: string;
    }): Promise<import("../domain/role.entity").Role | null>;
}
//# sourceMappingURL=updateRole.usecase.d.ts.map