import { MembershipInvite } from "./membershipInvite.entity";
export interface MembershipInviteRepository {
    findByTokenHash(tokenHash: string): Promise<MembershipInvite | null>;
    findPendingByEmailAndTenant(email: string, tenantId: string): Promise<MembershipInvite | null>;
    findById(id: string, tenantId: string): Promise<MembershipInvite | null>;
    findAllByTenant(tenantId: string, status?: "PENDING" | "ACCEPTED" | "EXPIRED" | "REVOKED"): Promise<MembershipInvite[]>;
    findPendingByEmail(email: string): Promise<MembershipInvite[]>;
    save(invite: MembershipInvite): Promise<MembershipInvite>;
}
//# sourceMappingURL=membershipInvite.repository.d.ts.map