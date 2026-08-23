import { RoleRepository } from "../domain/role.repository";
export declare class GetRoles {
    private roleRepo;
    constructor(roleRepo: RoleRepository);
    getAllRoles(input: {
        page: number;
        limit: number;
        search: string;
        isSystem: string;
        tenantId: string;
    }): Promise<import("../domain/role.entity").Role[] | import("../../../shared/pagination").PaginatedResult<import("../domain/role.entity").Role[] | []>>;
}
//# sourceMappingURL=getRole.d.ts.map