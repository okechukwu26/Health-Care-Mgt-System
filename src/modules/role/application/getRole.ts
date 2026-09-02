import { Prisma } from "../../../generated/prisma/client";
import { RoleRepository } from "../domain/role.repository";

export class GetRoles {
  constructor(private roleRepo: RoleRepository) {}
  async getAllRoles(input: {
    page: number;
    limit: number;
    search: string;
    isSystem: string;
    tenantId: string;
  }) {
    const { page, limit, search, isSystem, tenantId } = input;
    const system = Boolean(isSystem === "true");

    let where: Prisma.RoleWhereInput = {
      tenantId: tenantId,
    };
    if (isSystem) {
      where.isSystem = system;
    }
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
          },
        },
        {
          code: {
            contains: search,
          },
        },
        {
          rolePermissions: {
            some: {
              permission: {
                group: {
                  contains: search,
                },
              },
            },
          },
        },
        {
          rolePermissions: {
            some: {
              permission: {
                module: {
                  contains: search,
                },
              },
            },
          },
        },
        {
          rolePermissions: {
            some: {
              permission: {
                action: {
                  contains: search,
                },
              },
            },
          },
        },
        {
          rolePermissions: {
            some: {
              permission: {
                name: {
                  contains: search,
                },
              },
            },
          },
        },
      ];
    }
    const select: Prisma.RoleSelect = {
      id: true,
      name: true,
      code: true,
      description: true,
      isSystem: true,
      isEditable: true,
      isDeletable: true,
      rolePermissions: {
        select: {
          id: true,
          permission: {
            select: {
              id: true,
              action: true,
              group: true,
              code: true,
              description: true,
              name: true,
              resource: true,
              module: true,
            },
          },
        },
      },
    };
    if (!page || !limit) {
      return await this.roleRepo.getTenantRoles(where, select);
    }

    return await this.roleRepo.getPaginatedTenantRoles(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }
  async getPermission(search: string) {
    return (this, this.roleRepo.getAllPermission(search));
  }
}
