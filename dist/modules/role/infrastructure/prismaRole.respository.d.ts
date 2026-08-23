import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Role } from "../domain/role.entity";
import { RoleRepository } from "../domain/role.repository";
export declare class PrismaRoleRepository implements RoleRepository {
    save(input: Role): Promise<void>;
    getTenantRoles(where: Prisma.RoleWhereInput, select: Prisma.RoleSelect): Promise<Role[] | []>;
    getPaginatedTenantRoles(page: number, limit: number, where: Prisma.RoleWhereInput, select: Prisma.RoleSelect): Promise<PaginatedResult<Role[] | []>>;
    getTenantRole(id: string, tenantId: string): Promise<Role | null>;
    findByCode(code: string, tenantId: string): Promise<Role | null>;
    update(id: string, role: {
        name: string;
        description: string;
    }): Promise<void>;
    assignPermissions(roleId: string, permissionIds: string[]): Promise<void>;
    removePermissions(roleId: string, permissionIds: string[]): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaRole.respository.d.ts.map