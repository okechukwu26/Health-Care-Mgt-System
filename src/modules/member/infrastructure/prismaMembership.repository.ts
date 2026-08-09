import { MembershipWhereInput } from "./../../../generated/prisma/models/Membership";

import { db } from "../../../shared/kernel/prisma";
import { Membership, MembershipProps } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";
import { PrismaClient, Prisma } from "../../../generated/prisma/client";
import { paginate, PaginatedResult } from "../../../shared/pagination";

export class PrismaMembershipRepository implements MembershipRepository {
  async findByUserAndTenant(
    userId: string,
    tenantId: string,
  ): Promise<Membership | null> {
    const row = await db().membership.findFirst({
      where: { userId, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }
  async findMemberByUserId(userId: string) {
    const row = await db().membership.findFirst({
      where: { userId, deletedAt: null },
      orderBy: {
        createdAt: "desc",
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async save(membership: Membership): Promise<Membership> {
    const props = membership.toProps();
    try {
      const member = await db().membership.upsert({
        where: { id: props.id },
        create: {
          id: props.id,
          userId: props.userId,
          tenantId: props.tenantId,

          status: props.status,
          ...(membership.inviteId && {
            invite: {
              connect: {
                id: membership.inviteId,
              },
            },
          }),
        },
        update: {
          status: props.status,
          updatedAt: props.updatedAt,
        },
      });
      return this.toDomain(member);
    } catch (err) {
      // P2002 here means @@unique([userId, tenantId]) — this user already
      // has a membership at this tenant. Same belt-and-suspenders pattern
      // as PrismaUserRepository: the application-level check is the fast
      // path, this is what's actually atomic under concurrency.
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        throw new DuplicateMembershipError();
      }
      throw err;
    }
  }
  async findAllPaginationMembers(
    page: number,
    limit: number,
    where: Prisma.MembershipWhereInput,
    select: Prisma.MembershipSelect,
  ): Promise<PaginatedResult<Membership[] | []>> {
    const data = await paginate("membership", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
    return data;
  }

  private toDomain(row: any): Membership {
    const props: MembershipProps = {
      id: row.id,
      userId: row.userId,
      tenantId: row.tenantId,
      type: row.type,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
    return Membership.reconstitute(props);
  }
}
