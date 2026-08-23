import { MembershipInvite } from "../domain/membershipInvite.entity";
import { InviteStatus } from "../../../generated/prisma/enums";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
export declare class PrismaMembershipInviteRepository implements MembershipInviteRepository {
    findByTokenHash(tokenHash: string): Promise<MembershipInvite | null>;
    findById(id: string, tenantId: string): Promise<MembershipInvite | null>;
    findPendingByEmailAndTenant(email: string, tenantId: string): Promise<MembershipInvite | null>;
    findAllByTenant(tenantId: string, status?: InviteStatus): Promise<MembershipInvite[]>;
    findPendingByEmail(email: string): Promise<MembershipInvite[]>;
    save(invite: MembershipInvite): Promise<MembershipInvite>;
    private toDomain;
}
//# sourceMappingURL=prismaMembershipInvite.repository.d.ts.map