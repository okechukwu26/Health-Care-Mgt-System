import { eventBus } from "../../../shared/kernel/eventBus";
import { db } from "../../../shared/kernel/prisma";
import { NotFoundError } from "../../../errors";
// modules/membership/application/changeMembershipRole.usecase.ts
import { MembershipRoleRepository } from "../domain/membershipRole.repository";

import {
  RoleNotFoundError,
  RoleNotAssignedError,
  RoleAlreadyAssignedError,
  SystemRoleImmutableError,
} from "../domain/membershipRole.error";
import { RoleRepository } from "../../role/domain/role.repository";

// "Change" = swap ONE assigned role for a different one, atomically,
// while leaving any other roles on the membership untouched.
// This is not remove+assign from the client's perspective — it's a
// single transactional operation so you never observe a membership
// mid-swap with neither role.
export class ChangeMembershipRoleUseCase {
  constructor(
    private membershipRoles: MembershipRoleRepository,
    private roles: RoleRepository,
  ) {}

  async execute(
    membershipId: string,
    fromRoleId: string,
    toRoleId: string,
    tenantId: string,
  ): Promise<void> {
    if (fromRoleId === toRoleId) return;

  
    const targetMembership = await db().membership.findFirst({
      where: { id: membershipId, tenantId, deletedAt: null },
      select: { id: true },
    });
    if (!targetMembership) {
      throw new NotFoundError("Membership not found in this workspace");
    }

    const [fromRole, toRole] = await Promise.all([
      this.roles.findById(fromRoleId, tenantId),
      this.roles.findById(toRoleId, tenantId),
    ]);
    if (!fromRole || !toRole) throw new RoleNotFoundError();
    // if (fromRole.isSystem) throw new SystemRoleImmutableError();

    if (!(await this.membershipRoles.hasRole(membershipId, fromRoleId))) {
      throw new RoleNotAssignedError();
    }
    if (await this.membershipRoles.hasRole(membershipId, toRoleId)) {
      throw new RoleAlreadyAssignedError();
    }

    await this.membershipRoles.change(membershipId, fromRoleId, toRoleId);
    eventBus.emit("member.role.changed", { membershipId, tenantId });
  }
}
