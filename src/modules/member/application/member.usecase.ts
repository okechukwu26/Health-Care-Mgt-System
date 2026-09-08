import { Prisma } from "../../../generated/prisma/client";
import { MembershipStatus } from "../../../generated/prisma/enums";
import { MembershipNotFoundError } from "../domain/membership.errors";
import { MembershipRepository } from "../domain/membership.repository";

export interface MemberQuery {
  page: number;
  limit: number;
  search: string;
  status: MembershipStatus;
  tenantId: string;
  roleId: string;
}
export class MembershipUsecase {
  constructor(private membership: MembershipRepository) {}
  async getAllPaginatedMembership(payload: MemberQuery) {
    const { tenantId, page, limit, search, status, roleId } = payload;
    const where: Prisma.MembershipWhereInput = {
      tenantId: tenantId,
      // status: MembershipStatus.ACTIVE,
      OR: [
        {
          user: {
            firstName: {
              contains: search,
            },
          },
        },
        {
          user: {
            lastName: {
              contains: search,
            },
          },
        },
        {
          roles: {
            some: {
              role: {
                name: {
                  contains: search,
                },
              },
            },
          },
        },
      ],
    };

    if (status) {
      where.status = status;
    }

    if (roleId) {
      where.roles = {
        some: {
          roleId,
        },
      };
    }
    const select: Prisma.MembershipSelect = {
      id: true,
      createdAt: true,
      status: true,
      type: true,
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      deactivatedBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
      deactivatedAt: true,
      primaryLocation: {
        select: {
          id: true,
          city: true,
          addressLine1: true,
          addressLine2: true,
          code: true,
          country: true,
          isOperational: true,
        },
      },
      primaryDepartment: {
        select: {
          id: true,
          code: true,
          name: true,
          isActive: true,
        },
      },
      roles: {
        select: {
          id: true,
          role: {
            select: {
              id: true,
              name: true,
              code: true,
              isSystem: true,
              isEditable: true,
              isDeletable: true,
              rolePermissions: {
                select: {
                  id: true,
                  permission: {
                    select: {
                      action: true,
                      code: true,
                      group: true,
                      id: true,
                      module: true,
                      name: true,
                      description: true,
                      resource: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    };
    return await this.membership.findAllPaginationMembers(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }
  async getMemberById(id: string, tenantId: string) {
    const member = await this.membership.findTenantMember(id, tenantId);
    if (!member) {
      throw new MembershipNotFoundError();
    }
    return member;
  }
  async getMyMember(userId: string, tenantId: string) {
    const member = await this.membership.findMemberByUserId(userId, tenantId);
    if (!member) {
      throw new MembershipNotFoundError();
    }
    return member;
  }
  async getAllMyMembers(userId: string) {
    return await this.membership.getAllMyMembers(userId);
  }
  getActiveSeat(tenantId: string) {
    return this.membership.getActiveSeat(tenantId);
  }
}
