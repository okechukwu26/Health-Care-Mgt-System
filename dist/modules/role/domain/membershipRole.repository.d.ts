import { MembershipRole, RoleWithPermissions } from "./membershipRole.entity";
export interface MembershipRoleRepository {
    assign(membership: MembershipRole): Promise<void>;
    findRoleIdsByMembership(membershipId: string): Promise<string[]>;
    unassign(membershipId: string, roleId: string): Promise<void>;
    findByMembershipWithAccess(membershipId: string): Promise<MembershipRole[]>;
    findRoleById(id: string): Promise<RoleWithPermissions>;
}
//# sourceMappingURL=membershipRole.repository.d.ts.map