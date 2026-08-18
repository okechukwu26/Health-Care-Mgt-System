import { InviteNotFoundError } from "../domain/membershipInvite.errors";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";

export class Revokeinvite {
  constructor(private invites: MembershipInviteRepository) {}

  async execute(inviteId: string, tenantId: string) {
    const invite = await this.invites.findById(inviteId, tenantId);
    if (!invite) {
      throw new InviteNotFoundError();
    }
    invite.revoke(new Date());
    await this.invites.save(invite);
  }
}
