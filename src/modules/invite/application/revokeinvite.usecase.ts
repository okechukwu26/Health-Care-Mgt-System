import { hashToken } from "../../../shared/kernel/hashToken";
import { InviteNotFoundError } from "../domain/membershipInvite.errors";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";

export class Revokeinvite {
  constructor(private invites: MembershipInviteRepository) {}

  async execute(inviteId: string, tenantId: string, userId: string) {
    const invite = await this.invites.findById(inviteId, tenantId);
    if (!invite) {
      throw new InviteNotFoundError();
    }
    invite.revoke(new Date(), userId);
    await this.invites.save(invite);
  }
  async rejectInvite(token: string) {
    const tokenHash = hashToken(token);
    const invite = await this.invites.findByTokenHash(tokenHash);
    if (!invite) throw new InviteNotFoundError();
    invite.rejectInvite(new Date());
    console.log(invite);

    await this.invites.save(invite);
  }
}
