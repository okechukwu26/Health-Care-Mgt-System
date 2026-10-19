import { db } from "../../../shared/kernel/prisma";
import {
  MembershipInvite,
  MembershipInviteProps,
} from "../domain/membershipInvite.entity";

import { DuplicatePendingInviteError } from "../domain/membershipInvite.errors";

import { InviteStatus } from "../../../generated/prisma/enums";
import { MembershipRole, Prisma, User } from "../../../generated/prisma/client";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { UserProps } from "../../auth/domain/user.entity";

export class PrismaMembershipInviteRepository implements MembershipInviteRepository {
  async findByTokenHash(tokenHash: string): Promise<MembershipInvite | null> {
    const row = await db().membershipInvite.findUnique({
      where: { tokenHash },
      include: {
        roles: {
          select: {
            roleId: true,
            id: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        invitedBy: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
        tenant: {
          select: {
            name: true,
          },
        },
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async findById(
    id: string,
    tenantId: string,
  ): Promise<MembershipInvite | null> {
    const row = await db().membershipInvite.findUnique({
      where: {
        id,
        tenantId,
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async findByEmail(email: string) {
    const row = await db().user.findFirst({
      where: { email: email.toLowerCase() },
    });
    return row;
  }

  async findPendingByEmailAndTenant(
    email: string,
    tenantId: string,
  ): Promise<MembershipInvite | null> {
    const row = await db().membershipInvite.findFirst({
      where: {
        email: email.toLowerCase(),
        tenantId,
        status: "PENDING",
        deletedAt: null,
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async getPaginatedMemberInvite(
    page: number,
    limit: number,
    where: Prisma.MembershipInviteWhereInput,
    select: Prisma.MembershipInviteSelect,
  ): Promise<PaginatedResult<MembershipInvite[] | []>> {
    return paginate("membershipInvite", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findAllByTenant(
    where: Prisma.MembershipInviteWhereInput,
    select: Prisma.MembershipInviteSelect,
  ): Promise<MembershipInviteProps[] | []> {
    const rows = await db().membershipInvite.findMany({
      where,
      select,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row: any) => this.toDomain(row).toProps());
  }

  async findPendingByEmail(email: string): Promise<MembershipInvite[]> {
    const rows = await db().membershipInvite.findMany({
      where: {
        email: email.toLowerCase(),
        status: "PENDING",
        deletedAt: null,
      },
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row: any) => this.toDomain(row));
  }

  async save(invite: MembershipInvite): Promise<MembershipInvite> {
    const props = invite.toProps();

    try {
      const row = await db().membershipInvite.upsert({
        where: { id: props.id },
        create: {
          id: props.id,
          firstName: props.firstName,
          lastName: props.lastName,
          tenantId: props.tenantId,
          email: props.email,
          type: props.type,

          status: props.status,
          tokenHash: props.tokenHash,
          invitedById: props.invitedById,
          expiresAt: props.expiresAt,
          acceptedAt: props.acceptedAt ?? null,
          acceptedById: props.acceptedById ?? null,
          membershipId: props.membershipId ?? null,
          primaryDepartmentId: props.primaryDepartmentId ?? null,
          primaryLocationId: props.primaryLocationId ?? null,
          previousMembershipId: props.previousMembershipId ?? null,
        },
        update: {
          status: props.status,
          acceptedAt: props.acceptedAt ?? null,
          acceptedById: props.acceptedById ?? null,
          membershipId: props.membershipId ?? null,
          updatedAt: props.updatedAt ?? null,
          tokenHash: props.tokenHash,
          deletedAt: props.deletedAt ?? null,
          revokedById: props.revokedById ?? null,
          expiresAt: props.expiresAt ?? null,
          rejectedAt: props.rejectedAt ?? null,
          primaryDepartmentId: props.primaryDepartmentId ?? null,
          primaryLocationId: props.primaryLocationId ?? null,
        },
      });
      return this.toDomain(row);
    } catch (err) {
      // P2002 on @@unique([tenantId, email, status]) — a PENDING invite
      // for this email at this tenant already exists. The application-level
      // findPendingByEmailAndTenant() check in the use-case is the friendly
      // early error; this catch is what closes the race under concurrency.
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        throw new DuplicatePendingInviteError(props.email);
      }
      throw err;
    }
  }

  private toDomain(row: any): MembershipInvite {
    const props: MembershipInviteProps = {
      id: row.id,
      tenantId: row.tenantId,
      email: row.email,
      type: row.type,
      roles: row.roles,
      status: row.status as InviteStatus,
      firstName: row.firstName,
      lastName: row.lastName,
      tokenHash: row.tokenHash,
      invitedById: row.invitedById,
      expiresAt: row.expiresAt,
      acceptedAt: row.acceptedAt,
      rejectedAt: row.rejectedAt,
      acceptedById: row.acceptedById,
      membershipId: row.membershipId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      primaryLocation: row.primaryLocation,
      primaryLocationId: row.primaryLocationId,
      primaryDepartmentId: row.primaryDepartmentId,
      invitedBy: row.invitedBy,
      tenant: row.tenant,
      revokedBy: row.revokedBy,
      revokedById: row.revokedById,
      previousMembershipId: row.previousMembershipId,
      previousMembership: row.previousMembership,
    };
    return MembershipInvite.reconstitute(props);
  }
}
