import { Membership } from "./membership.entity";

export interface MembershipRepository {
  findByUserAndTenant(
    userId: string,
    tenantId: string,
  ): Promise<Membership | null>;
  save(membership: Membership): Promise<Membership>;
  findMemberByUserId(userId: string): Promise<Membership | null>;
  // findTenantsByEmail(email: string): Promise<UserTenant[]>;
}
