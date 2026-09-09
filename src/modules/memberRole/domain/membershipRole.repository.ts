import { MembershipRole, RoleWithPermissions } from "./membershipRole.entity";

// modules/membership/domain/membershipRole.repository.ts
export interface MembershipRoleRepository {
  assign(membershipId: string, roleId: string): Promise<void>;
  remove(membershipId: string, roleId: string): Promise<void>;
  change(
    membershipId: string,
    fromRoleId: string,
    toRoleId: string,
  ): Promise<void>;
  hasRole(membershipId: string, roleId: string): Promise<boolean>;
  countRoles(membershipId: string): Promise<number>;
  findRoleIdsByMembership(membershipId: string): Promise<string[]>;
  unassign(membershipId: string, roleId: string): Promise<void>;
  findByMembershipWithAccess(membershipId: string): Promise<MembershipRole[]>;
  findRoleById(id: string): Promise<RoleWithPermissions>;
  deleteAllForMembership(id: string): Promise<void>;
  findAllMemberRoleByMemberId(id: string): Promise<MembershipRole[] | []>;
  findById(id: string): Promise<MembershipRole | null>;
}
