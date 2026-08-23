import { MembershipWithTenant, TenantMemberShipRepository } from "../domain/tenantMembership.repository";
export declare class PrismaTenantMembershipRepository implements TenantMemberShipRepository {
    findAllByUser(userId: string): Promise<MembershipWithTenant[]>;
}
//# sourceMappingURL=prismaTenantMembership.repository.d.ts.map