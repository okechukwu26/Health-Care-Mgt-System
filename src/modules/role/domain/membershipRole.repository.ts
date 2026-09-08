import { MembershipRole, RoleWithPermissions } from "./membershipRole.entity";

// domain/membershipRole.repository.ts
export interface MembershipRoleRepository {
  assign(membership: MembershipRole): Promise<void>;
  findRoleIdsByMembership(membershipId: string): Promise<string[]>;
  unassign(membershipId: string, roleId: string): Promise<void>;
  findByMembershipWithAccess(membershipId: string): Promise<MembershipRole[]>;
  findRoleById(id: string): Promise<RoleWithPermissions>;
  deleteAllForMembership(id: string): Promise<void>;
}
