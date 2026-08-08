import { MembershipInviteRole } from "./membershipInviteRole.entity";

export interface membershipInviteRoleRepository {
  save(inviteRole: MembershipInviteRole): Promise<MembershipInviteRole>;
}
