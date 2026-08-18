import {
  InviteRoleProps,
  MembershipInviteRole,
} from "./membershipInviteRole.entity";

export interface membershipInviteRoleRepository {
  save(inviteRole: MembershipInviteRole): Promise<MembershipInviteRole>;
  findByInviteId(id: string): Promise<InviteRoleProps[] | null>;
}
