import { eventBus } from "../../../shared/kernel/eventBus";
import { db } from "../../../shared/kernel/prisma";
import { NotFoundError } from "../../../errors";
// modules/membership/application/removeRoleFromMembership.usecase.ts
import { MembershipRoleRepository } from "../domain/membershipRole.repository";

import {
  RoleNotFoundError,
  RoleNotAssignedError,
  CannotRemoveLastRoleError,
  SystemRoleImmutableError,
} from "../domain/membershipRole.error";
import { RoleRepository } from "../../role/domain/role.repository";

export class RemoveRoleFromMembershipUseCase {
  constructor(
    private membershipRoles: MembershipRoleRepository,
    private roles: RoleRepository,
  ) {}

  async execute(
    membershipId: string,
    roleId: string,
    tenantId: string,
  ): Promise<void> {
    const targetMembership = await db().membership.findFirst({
      where: { id: membershipId, tenantId, deletedAt: null },
      select: { id: true },
    });
    if (!targetMembership) {
      throw new NotFoundError("Membership not found in this workspace");
    }

    const role = await this.roles.findById(roleId, tenantId);
    if (!role) throw new RoleNotFoundError();
    // if (role.isSystem) throw new SystemRoleImmutableError();

    if (!(await this.membershipRoles.hasRole(membershipId, roleId))) {
      throw new RoleNotAssignedError();
    }

    // const count = await this.membershipRoles.countRoles(membershipId);
    // if (count <= 1) throw new CannotRemoveLastRoleError();

    await this.membershipRoles.remove(membershipId, roleId);
    eventBus.emit("member.role.changed", { membershipId, tenantId });
  }
}
