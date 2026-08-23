import { InviteRoleProps, MembershipInviteRole } from "../domain/membershipInviteRole.entity";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";
export declare class PrismaMembershipInviteRole implements membershipInviteRoleRepository {
    save(input: MembershipInviteRole): Promise<MembershipInviteRole>;
    findByInviteId(id: string): Promise<InviteRoleProps[] | null>;
    private toDomain;
}
//# sourceMappingURL=prismaInviteRole.repository.d.ts.map