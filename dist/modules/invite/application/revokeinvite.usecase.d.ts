import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
export declare class Revokeinvite {
    private invites;
    constructor(invites: MembershipInviteRepository);
    execute(inviteId: string, tenantId: string): Promise<void>;
}
//# sourceMappingURL=revokeinvite.usecase.d.ts.map