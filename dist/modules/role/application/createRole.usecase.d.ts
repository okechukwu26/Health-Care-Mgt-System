import { RoleRepository } from "../domain/role.repository";
interface RoleInput {
    name: string;
    code: string;
    description: string;
    tenantId: string;
}
export declare class createRoleUsecase {
    private roleRepo;
    constructor(roleRepo: RoleRepository);
    execute(input: RoleInput): Promise<void>;
}
export {};
//# sourceMappingURL=createRole.usecase.d.ts.map