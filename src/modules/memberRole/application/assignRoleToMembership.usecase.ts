import { eventBus } from "../../../shared/kernel/eventBus";
import { db } from "../../../shared/kernel/prisma";
import { NotFoundError } from "../../../errors";
// modules/membership/application/assignRoleToMembership.usecase.ts
import { MembershipRoleRepository } from "../domain/membershipRole.repository";
import { RoleRepository } from "../../role/domain/role.repository";
import { RoleNotFoundError } from "../../role/domain/role.errors";
import { RoleAlreadyAssignedError } from "../domain/membershipRole.error";

export class AssignRoleToMembershipUseCase {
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

    if (await this.membershipRoles.hasRole(membershipId, roleId)) {
      throw new RoleAlreadyAssignedError();
    }

    await this.membershipRoles.assign(membershipId, roleId);
    eventBus.emit("member.role.changed", { membershipId, tenantId });
  }
}
