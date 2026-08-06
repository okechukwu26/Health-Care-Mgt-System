import { Prisma } from "@prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { Membership, MembershipProps } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";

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
          role: props.role,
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
          role: props.role,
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

  private toDomain(row: any): Membership {
    const props: MembershipProps = {
      id: row.id,
      userId: row.userId,
      tenantId: row.tenantId,
      role: row.role,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
    return Membership.reconstitute(props);
  }
}
