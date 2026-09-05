import { Prisma } from "../../../generated/prisma/client";
import { InviteStatus } from "../../../generated/prisma/enums";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
interface InviteQuery {
  page: number;
  limit: number;
  search: string;
  status: InviteStatus;
  tenantId: string;
}
export class GetInviteUsecase {
  constructor(private memberInviteRepo: MembershipInviteRepository) {}

  async getAllInvite(input: InviteQuery) {
    const { tenantId, page, limit, status, search } = input;
    let where: Prisma.MembershipInviteWhereInput = {
      tenantId,
      // deletedAt: null,
    };
    if (status) {
      where.status = status;
    }
    if (search) {
      where.OR = [
        {
          firstName: {
            contains: search,
          },
        },
        {
          lastName: {
            contains: search,
          },
        },
        {
          email: {
            contains: search,
          },
        },
      ];
    }
    const select: Prisma.MembershipInviteSelect = {
      id: true,
      status: true,
      acceptedAt: true,
      email: true,
      firstName: true,
      lastName: true,
      expiresAt: true,
      deletedAt: true,
      revokedBy: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      roles: {
        select: {
          id: true,

          role: {
            select: {
              name: true,
              code: true,
            },
          },
        },
      },
      invitedBy: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },

      acceptedBy: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    };
    if (!page || !limit) {
      return this.memberInviteRepo.findAllByTenant(where, select);
    }

    return this.memberInviteRepo.getPaginatedMemberInvite(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }
}
