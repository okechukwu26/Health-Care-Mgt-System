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
  deleteAllForMembership(id: string): Promise<void>;
}
