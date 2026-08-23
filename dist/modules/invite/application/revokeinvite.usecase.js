import { InviteNotFoundError } from "../domain/membershipInvite.errors";
export class Revokeinvite {
    invites;
    constructor(invites) {
        this.invites = invites;
    }
    async execute(inviteId, tenantId) {
        const invite = await this.invites.findById(inviteId, tenantId);
        if (!invite) {
            throw new InviteNotFoundError();
        }
        invite.revoke(new Date());
        await this.invites.save(invite);
    }
}
//# sourceMappingURL=revokeinvite.usecase.js.map