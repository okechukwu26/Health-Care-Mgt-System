import { Membership } from './membership.entity';

export interface MembershipRepository {
  findByUserAndTenant(userId: string, tenantId: string): Promise<Membership | null>;
  save(membership: Membership): Promise<void>;
}
