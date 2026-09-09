// modules/membership/infrastructure/prismaMembershipRole.repository.ts
import { BadRequestError } from "../../../errors";
import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import {
  MembershipRole,
  MembershipRoleProps,
  RoleWithPermissions,
} from "../domain/membershipRole.entity";
import { MembershipRoleRepository } from "../domain/membershipRole.repository";
import { v7 as uuidv7 } from "uuid";
export class PrismaMemberRoleRepository implements MembershipRoleRepository {
  async assign(membershipId: string, roleId: string): Promise<void> {
    try {
      await db().membershipRole.create({
        data: {
          id: uuidv7(),
          membershipId,
          roleId,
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

  async remove(membershipId: string, roleId: string): Promise<void> {
    await db().membershipRole.deleteMany({ where: { membershipId, roleId } });
  }

  async change(
    membershipId: string,
    fromRoleId: string,
    toRoleId: string,
  ): Promise<void> {
    await db().membershipRole.updateMany({
      where: { membershipId, roleId: fromRoleId },
      data: { roleId: toRoleId },
    });
  }
  async findRoleById(id: string): Promise<RoleWithPermissions> {
    const role = await db().role.findUnique({
      where: { id },
      include: {
        rolePermissions: { include: { permission: true } },
      },
    });

    if (!role) {
      throw new BadRequestError("role not found");
    }

    return {
      id: role.id,
      code: role.code,
      name: role.name,
      description: role.description,
      isSystem: role.isSystem,
      permissions: role.rolePermissions.map((rp) => ({
        id: rp.permission.id,
        code: rp.permission.code,
        name: rp.permission.name,
        module: rp.permission.module,
        resource: rp.permission.resource,
        action: rp.permission.action,
        group: rp.permission.group,
      })),
    };
  }
  async findById(id: string): Promise<MembershipRole | null> {
    const row = await db().membershipRole.findUnique({
      where: {
        id,
      },
    });
    return row ? this.toDomain(row) : null;
  }
  async findAllMemberRoleByMemberId(
    membershipId: string,
  ): Promise<MembershipRole[] | []> {
    const rows = await db().membershipRole.findMany({
      where: {
        membershipId,
      },
    });
    return rows.length ? rows.map((item) => this.toDomain(item)) : [];
  }
  async findRoleIdsByMembership(membershipId: string): Promise<string[]> {
    const rows = await db().membershipRole.findMany({
      where: { membershipId },
      select: { roleId: true },
    });
    return rows.map((r) => r.roleId);
  }

  async hasRole(membershipId: string, roleId: string): Promise<boolean> {
    const count = await db().membershipRole.count({
      where: { membershipId, roleId },
    });
    return count > 0;
  }

  async countRoles(membershipId: string): Promise<number> {
    return db().membershipRole.count({ where: { membershipId } });
  }
  async unassign(membershipId: string, roleId: string): Promise<void> {
    await db().membershipRole.deleteMany({ where: { membershipId, roleId } });
  }
  async findByMembershipWithAccess(
    membershipId: string,
  ): Promise<MembershipRole[]> {
    const rows = await db().membershipRole.findMany({
      where: { membershipId },
      include: {
        role: {
          include: {
            rolePermissions: { include: { permission: true } },
          },
        },
      },
    });

    return rows.map((mr) =>
      MembershipRole.reconstitute({
        id: mr.id,
        membershipId: mr.membershipId,
        roleId: mr.roleId,
        createdAt: mr.createdAt,
        role: {
          id: mr.role.id,
          code: mr.role.code,
          name: mr.role.name,
          description: mr.role.description,
          isSystem: mr.role.isSystem,
        },
        permissions: mr.role.rolePermissions.map((rp) => ({
          id: rp.permission.id,
          code: rp.permission.code,
          name: rp.permission.name,
          module: rp.permission.module,
          resource: rp.permission.resource,
          action: rp.permission.action,
          group: rp.permission.group,
        })),
      }),
    );
  }
  async deleteAllForMembership(id: string) {
    await db().membershipRole.deleteMany({
      where: {
        membershipId: id,
      },
    });
  }
  private toDomain(row: any): MembershipRole {
    const props: MembershipRoleProps = {
      id: row.id,
      membershipId: row.membershipId,
      roleId: row.roleId,
      createdAt: row.createdAt,
      role: row.role,
      permissions: row.role?.rolePermissions
        ? row.role.rolePermissions.map((rp: any) => ({
            id: rp.permission.id,
            code: rp.permission.code,
            name: rp.permission.name,
            module: rp.permission.module,
            resource: rp.permission.resource,
            action: rp.permission.action,
            group: rp.permission.group,
          }))
        : undefined,
    };
    return MembershipRole.reconstitute(props);
  }
}
