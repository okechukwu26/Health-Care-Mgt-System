import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Role, RoleProps } from "../domain/role.entity";
import { RoleRepository } from "../domain/role.repository";

export class PrismaRoleRepository implements RoleRepository {
  async save(input: Role): Promise<void> {
    try {
      await db().role.upsert({
        where: {
          id: input.id,
        },
        create: {
          id: input.id,
          name: input.name,
          code: input.code,
          description: input.description,
          tenantId: input.tenantId,
          isSystem: input.isSystem,
          isEditable: input.isEditable,
        },
        update: {
          name: input.name,
          description: input.description,
        },
      });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        return;
      }
      throw err;
    }
  }

  async getTenantRoles(
    where: Prisma.RoleWhereInput,
    select: Prisma.RoleSelect,
  ): Promise<RoleProps[] | []> {
    const rows = await db().role.findMany({
      where,
      select,
    });

    return rows.length ? rows.map((row) => this.toDomain(row).toProps()) : [];
  }

  async getPaginatedTenantRoles(
    page: number,
    limit: number,
    where: Prisma.RoleWhereInput,
    select: Prisma.RoleSelect,
  ): Promise<PaginatedResult<Role[] | []>> {
    return paginate("role", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getTenantRole(id: string, tenantId: string): Promise<Role | null> {
    const row = await db().role.findUnique({
      where: {
        id,
        tenantId,
      },
      include: {
        rolePermissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    return row ? this.toDomain(row) : null;
  }

  async findByCode(code: string, tenantId: string): Promise<Role | null> {
    const row = await db().role.findFirst({
      where: {
        code,
        tenantId,
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async update(
    id: string,
    role: { name: string; description: string },
  ): Promise<void> {
    await db().role.update({
      where: { id },
      data: {
        name: role.name,
        description: role.description,
      },
    });
  }

  async assignPermissions(
    roleId: string,
    permissionIds: string[],
  ): Promise<void> {
    if (!permissionIds.length) return;

    await db().rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({
        roleId,
        permissionId,
      })),
      skipDuplicates: true,
    });
  }

  async removePermissions(
    roleId: string,
    permissionIds: string[],
  ): Promise<void> {
    if (!permissionIds.length) return;

    await db().rolePermission.deleteMany({
      where: {
        roleId,
        permissionId: { in: permissionIds },
      },
    });
  }

  private toDomain(row: any): Role {
    const props: RoleProps = {
      id: row.id,
      code: row.code,
      tenantId: row.tenantId,
      name: row.name,
      isSystem: row.isSystem,
      isEditable: row.isEditable,
      description: row.description,
      rolePermission: row.rolePermissions?.length
        ? row.rolePermissions.map((rp: any) => ({
            roleId: rp.roleId,
            permissionId: rp.permissionId,
            permission: rp.permission ? [rp.permission] : [],
          }))
        : null,
    };
    return Role.reconstitute(props);
  }
}
