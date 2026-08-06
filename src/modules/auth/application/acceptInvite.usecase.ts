import { hashToken } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { Membership } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { InviteNotFoundError } from "../domain/membershipInvite.errors";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";

export interface AcceptInviteInput {
  rawToken: string;
  password: string;
}
export interface AcceptInviteResult {}
// acceptInvite.usecase.ts
export class AcceptInviteUseCase {
  constructor(
    private invites: MembershipInviteRepository,
    private users: UserRepository,
    private memberships: MembershipRepository,
    private hasher: PasswordHasher,
  ) {}

  async execute(input: AcceptInviteInput): Promise<AcceptInviteResult> {
    const tokenHash = hashToken(input.rawToken);
    const invite = await this.invites.findByTokenHash(tokenHash);
    if (!invite) throw new InviteNotFoundError();

    invite.assertRedeemable(new Date());

    const passwordHash = await this.hasher.hash(input.password);

    const { user, membership } = await runInTransaction(async () => {
      let user = await this.users.findByEmail(invite.email);

      if (!user) {
        user = User.create({
          firstName: invite.firstName,
          lastName: invite.lastName,
          email: invite.email,
          passwordHash,
          hasPassword: true,
        });
        await this.users.save(user);
      }

      // Create the membership
      const membership = Membership.create({
        userId: user.id,
        tenantId: invite.tenantId,
        role: invite.role,
        inviteId: invite.id,
      });
      await this.memberships.save(membership);

      // Mark invite accepted
      invite.accept(user.id, membership.id, new Date());
      await this.invites.save(invite);

      return { user: user.toProps(), membership: membership.toProps() };
    });

    return { user, membership, tenantId: invite.tenantId };
  }
}
