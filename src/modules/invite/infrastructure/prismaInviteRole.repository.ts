import { db } from "../../../shared/kernel/prisma";
import {
  InviteRoleProps,
  MembershipInviteRole,
} from "../domain/membershipInviteRole.entity";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";

export class PrismaMembershipInviteRole implements membershipInviteRoleRepository {
  async save(input: MembershipInviteRole): Promise<MembershipInviteRole> {
    const row = await db().membershipInviteRole.upsert({
      where: {
        id: input.id,
      },
      create: {
        id: input.id,
        membershipInviteId: input.membershipInviteId,
        roleId: input.roleId,
        ...(input.locationId && {
          locationId: input.locationId,
        }),
      },
      update: {
        ...(input.locationId && {
          locationId: input.locationId,
        }),
        roleId: input.roleId,
      },
    });

    return this.toDomain(row);
  }

  private toDomain(row: any): MembershipInviteRole {
    const props: InviteRoleProps = {
      id: row.id,
      membershipInviteId: row.membershipInviteId,
      roleId: row.roleId,
      locationId: row.locationId ?? undefined,
    };
    return MembershipInviteRole.reconstitute(props);
  }
}
