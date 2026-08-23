import { InvalidCredentialsError } from "../domain/user.errors";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { hashToken } from "../../../shared/kernel/hashToken";
import { MembershipNotFoundError } from "../../member/domain/membership.errors";
export class LoginUserUseCase {
    users;
    memberships;
    tenants;
    hasher;
    tokens;
    session;
    membershipRole;
    constructor(users, memberships, tenants, hasher, tokens, session, membershipRole) {
        this.users = users;
        this.memberships = memberships;
        this.tenants = tenants;
        this.hasher = hasher;
        this.tokens = tokens;
        this.session = session;
        this.membershipRole = membershipRole;
    }
    async execute(input) {
        const tenant = await this.tenants.findBySlug(input.tenantSlug);
        if (!tenant)
            throw new TenantNotFoundError(input.tenantSlug);
        const user = await this.users.findByEmail(input.email);
        if (!user)
            throw new InvalidCredentialsError();
        user.assertCanLogIn(); // account-level (SUSPENDED/DEACTIVATED)
        const membership = await this.memberships.findByUserAndTenant(user.id, tenant.id);
        if (!membership)
            throw new MembershipNotFoundError();
        membership.assertActive();
        const valid = await this.hasher.compare(input.password, user.passwordHash);
        if (!valid)
            throw new InvalidCredentialsError();
        const membershipRole = await this.membershipRole.findByMembershipWithAccess(membership.id);
        user.noPassword();
        user.recordLogin(new Date());
        await this.users.save(user);
        const newJti = crypto.randomUUID();
        const token = this.tokens.signAccess({
            tenantId: tenant.id,
            userId: user.id,
            jti: newJti,
            membershipId: membership.id,
        });
        const newRefreshToken = this.tokens.signRefresh({
            userId: user.id,
            tenantId: tenant.id,
            jti: newJti,
            membershipId: membership.id,
        });
        const SESSION_TTL_DAYS = 30;
        const currentTokenHash = hashToken(token);
        await this.session.createWithEviction({
            jti: newJti,
            expiresAt: new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000),
            currentTokenHash,
            membershipId: membership.id,
            userId: user.id,
            maxConcurrent: 2,
        });
        return {
            token,
            refreshToken: newRefreshToken,
            user: user.toPublicProps(),
            tenant: tenant.toProps(),
            member: membership.toProps(),
            role: membershipRole.map((mr) => mr.toProps()),
        };
    }
}
//# sourceMappingURL=loginUser.usecase.js.map