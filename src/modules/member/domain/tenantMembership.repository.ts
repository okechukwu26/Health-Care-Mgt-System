export interface TenantMemberShipRepository {
  findAllByUser(userId: string): Promise<MembershipWithTenant[]>;
}

export interface MembershipWithTenant {
  membershipId: string;
  tenantId: string;
  tenantName: string;
  tenantSlug: string;
  role: any;
  status: string;
}
