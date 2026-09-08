// modules/membership/infrastructure/prismaMembershipRole.repository.ts
import { db } from "../../../shared/kernel/prisma";
import { MembershipRoleRepository } from "../domain/membershipRole.repository";

export class PrismaMemberRoleRepository implements MembershipRoleRepository {
  async assign(membershipId: string, roleId: string): Promise<void> {
    await db().membershipRole.create({ data: { membershipId, roleId } });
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

  async hasRole(membershipId: string, roleId: string): Promise<boolean> {
    const count = await db().membershipRole.count({
      where: { membershipId, roleId },
    });
    return count > 0;
  }

  async countRoles(membershipId: string): Promise<number> {
    return db().membershipRole.count({ where: { membershipId } });
  }
  async deleteAllForMembership(id: string) {}
}
