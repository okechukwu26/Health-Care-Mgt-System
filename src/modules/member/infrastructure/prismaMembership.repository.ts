import { MembershipWhereInput } from "./../../../generated/prisma/models/Membership";

import { db } from "../../../shared/kernel/prisma";
import { Membership, MembershipProps } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";
import {
  PrismaClient,
  Prisma,
  MembershipStatus,
  InviteStatus,
} from "../../../generated/prisma/client";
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
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
        primaryLocation: true,
      },
    });

    return row ? this.toDomain(row).toProps() : null;
  }
  async findById(id: string, tenantId: string) {
    const row = await db().membership.findUnique({
      where: { id, tenantId, deletedAt: null },
    });

    return row ? this.toDomain(row) : null;
  }
  async findUserById(id: string) {
    const row = await db().membership.findFirst({
      where: { userId: id, deletedAt: null },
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
          type: props.type,
          tenantId: props.tenantId,
          ...(props.primaryDepartmentId && {
            primaryDepartmentId: props.primaryDepartmentId,
          }),
          ...(props.deactivatedById && {
            deactivatedById: props.deactivatedById,
          }),
          ...(props.primaryLocationId && {
            primaryLocationId: props.primaryLocationId,
          }),
          ...(props.previousMembershipId && {
            previousMembershipId: props.previousMembershipId,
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
          lastKnownRoles: props.lastKnownRoles,
          deactivatedAt: props.deactivatedAt,
          deactivatedById: props.deactivatedById,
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
  async deleteMemberRole(id: string, membershipId: string) {
    await db().membershipRole.delete({
      where: {
        id,
        membershipId,
      },
    });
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
  async createMemberRole(payload: { roleId: string; membershipId: string }) {
    await db().membershipRole.create({
      data: {
        roleId: payload.roleId,
        membershipId: payload.membershipId,
      },
    });
  }
  async getActiveSeat(tenantId: string) {
    const member = await db().membership.count({
      where: {
        tenantId,
        status: {
          not: MembershipStatus.DEACTIVATED,
        },
      },
    });
    const invite = await db().membershipInvite.count({
      where: {
        tenantId,
        status: {
          in: [InviteStatus.PENDING],
        },
      },
    });

    return member + invite;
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
      deletedAt: row.deletedAt,
      primaryDepartment: row.primaryDepartment,
      primaryLocation: row.primaryLocation,
      lastKnownRoles: row.lastKnownRoles,
      roles: row.roles,
      deactivatedAt: row.deactivatedAt,
      deactivatedBy: row.deactivatedBy,
      deactivatedById: row.deactivatedById,
    };
    return Membership.reconstitute(props);
  }
}
