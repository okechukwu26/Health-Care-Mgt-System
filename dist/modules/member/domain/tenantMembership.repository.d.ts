export interface TenantMemberShipRepository {
    findAllByUser(userId: string): Promise<MembershipWithTenant[]>;
}
export interface MembershipWithTenant {
    membershipId: string;
    tenantId: string;
    tenantName: string;
    tenantSlug: string;
    role: string;
    status: string;
}
//# sourceMappingURL=tenantMembership.repository.d.ts.map