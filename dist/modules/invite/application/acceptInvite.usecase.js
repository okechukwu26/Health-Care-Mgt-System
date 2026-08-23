import { hashToken } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { InviteNotFoundError } from "../domain/membershipInvite.errors";
import { User } from "../../auth/domain/user.entity";
import { Membership } from "../../member/domain/membership.entity";
import { MembershipRole } from "../../role/domain/membershipRole.entity";
import { BadRequestError } from "../../../errors";
// acceptInvite.usecase.ts
export class AcceptInviteUseCase {
    invites;
    users;
    memberships;
    hasher;
    membershipRole;
    constructor(invites, users, memberships, hasher, membershipRole) {
        this.invites = invites;
        this.users = users;
        this.memberships = memberships;
        this.hasher = hasher;
        this.membershipRole = membershipRole;
    }
    async execute(input) {
        const tokenHash = hashToken(input.rawToken);
        const invite = await this.invites.findByTokenHash(tokenHash);
        if (!invite)
            throw new InviteNotFoundError();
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
                    ...(invite.primaryLocationId && {
                        locationId: invite.primaryLocationId,
                    }),
                });
                await this.users.save(user);
            }
            const membership = Membership.create({
                userId: user.id,
                tenantId: invite.tenantId,
                type: invite.type,
                inviteId: invite.id,
                ...(invite.primaryDepartmentId && {
                    primaryDepartmentId: invite.primaryDepartmentId,
                }),
                ...(invite.primaryLocationId && {
                    primaryLocationId: invite.primaryDepartmentId,
                }),
            });
            await this.memberships.save(membership);
            invite.accept(user.id, membership.id, new Date());
            await this.invites.save(invite);
            const invitesRoles = invite?.roles?.[0]?.roleId;
            const roleExist = await this.membershipRole.findRoleById(invitesRoles);
            if (!roleExist) {
                throw new BadRequestError("role not found");
            }
            const membershipRole = MembershipRole.create({
                membershipId: membership.id,
                roleId: invitesRoles,
            });
            await this.membershipRole.assign(membershipRole);
            return { user: user.toProps(), membership: membership.toProps() };
        });
        return { user, membership, tenantId: invite.tenantId };
    }
    async verifyinviteStatus(token) {
        const tokenHash = hashToken(token);
        const invite = await this.invites.findByTokenHash(tokenHash);
        if (!invite) {
            throw new InviteNotFoundError();
        }
        return invite.toProps();
    }
}
//# sourceMappingURL=acceptInvite.usecase.js.map