import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Permission, Role, RoleProps } from "./role.entity";

export interface RoleRepository {
  save(role: Role): Promise<void>;
  getTenantRoles(
    where: Prisma.RoleWhereInput,
    select: Prisma.RoleSelect,
  ): Promise<RoleProps[] | []>;
  getTenantRole(id: string, tenantId: string): Promise<Role | null>;
  getPaginatedTenantRoles(
    page: number,
    limit: number,
    where: Prisma.RoleWhereInput,
    select: Prisma.RoleSelect,
  ): Promise<PaginatedResult<Role[] | []>>;
  update(
    id: string,
    role: { name: string; description: string },
  ): Promise<void>;
  findByCode(code: string, tenantId: string): Promise<Role | null>;
  findByName(name: string, tenantId: string): Promise<Role | null>;
  findById(id: string, tenantId: string): Promise<Role | null>;
  assignPermissions(roleId: string, permissionIds: string[]): Promise<void>;
  removePermissions(roleId: string, permissionIds: string[]): Promise<void>;
  getAllPermission(search: string): Promise<any>;
  findPermissionByIds(ids: string[]): Promise<Permission[] | []>;
  deleteRolePermission(id: string): Promise<void>;
  deleteRole(id: string, tenantId: string): Promise<void>;
}
