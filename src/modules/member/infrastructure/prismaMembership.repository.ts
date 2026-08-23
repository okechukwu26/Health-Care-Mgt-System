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
  async findMemberByUserId(userId: string, tenantId: string) {
    const row = await db().membership.findFirst({
      where: { userId, deletedAt: null, tenantId },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        primaryDepartment: true,
        primaryLocation: true,
      },
    });
    return row ? this.toDomain(row).toProps() : null;
  }
  async findTenantMember(id: string, tenantId: string) {
    const row = await db().membership.findUnique({
      where: { id, tenantId, deletedAt: null },
      include: {
        primaryDepartment: {
          include: {
            staffAssignments: true,
          },
        },
        primaryLocation: true,
      },
    });

    return row ? this.toDomain(row).toProps() : null;
  }
  async findUserById(id: string) {
    const row = await db().membership.findUnique({
      where: { id, deletedAt: null },
      include: {
        primaryDepartment: {
          include: {
            staffAssignments: true,
          },
        },
        primaryLocation: true,
      },
    });

    return row ? this.toDomain(row).toProps() : null;
  }
  async getAllMyMembers(userId: string) {
    const member = await db().membership.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      include: {
        primaryDepartment: true,
        primaryLocation: true,
      },
    });
    return member.length
      ? member.map((item) => this.toDomain(item).toProps())
      : [];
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
          ...(props.primaryDepartmentId && {
            primaryDepartmentId: props.primaryDepartmentId,
          }),
          ...(props.primaryLocationId && {
            primaryLocationId: props.primaryLocationId,
          }),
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
      primaryDepartment: row.primaryDepartment,
      primaryLocation: row.primaryLocation,
    };
    return Membership.reconstitute(props);
  }
}
