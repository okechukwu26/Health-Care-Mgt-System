import { Prisma } from "../../../generated/prisma/client";
import { MembershipStatus } from "../../../generated/prisma/enums";
import { MembershipRepository } from "../domain/membership.repository";

export interface MemberQuery {
  page: number;
  limit: number;
  search: string;
  status: MembershipStatus;
  tenantId: string;
}
export class MembershipUsecase {
  constructor(private membership: MembershipRepository) {}
  async getAllPaginatedMembership(payload: MemberQuery) {
    const { tenantId, page, limit, search, status } = payload;
    const where: Prisma.MembershipWhereInput = {
      tenantId: tenantId,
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
    const select: Prisma.MembershipSelect = {
      id: true,
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },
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
}
