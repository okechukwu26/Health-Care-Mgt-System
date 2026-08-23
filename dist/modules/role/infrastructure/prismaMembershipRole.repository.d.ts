import { MembershipRoleRepository } from "../domain/membershipRole.repository";
import { MembershipRole, RoleWithPermissions } from "../domain/membershipRole.entity";
export declare class PrismaMembershipRoleRepository implements MembershipRoleRepository {
    assign(input: MembershipRole): Promise<void>;
    findRoleById(id: string): Promise<RoleWithPermissions>;
    findRoleIdsByMembership(membershipId: string): Promise<string[]>;
    unassign(membershipId: string, roleId: string): Promise<void>;
    findByMembershipWithAccess(membershipId: string): Promise<MembershipRole[]>;
}
//# sourceMappingURL=prismaMembershipRole.repository.d.ts.map