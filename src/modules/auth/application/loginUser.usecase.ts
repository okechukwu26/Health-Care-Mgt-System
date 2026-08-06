import { UserRepository } from "../domain/user.repository";
import { MembershipRepository } from "../domain/membership.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { TokenService } from "../domain/tokenService";
import { InvalidCredentialsError } from "../domain/user.errors";
import { MembershipNotFoundError } from "../domain/membership.errors";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { SessionRepository } from "../domain/session.repository";
import { hashToken } from "../../../shared/kernel/hashToken";
import { Tenant } from "../../tenant";
import { User, UserProps } from "../domain/user.entity";
import { Membership, MembershipProps } from "../domain/membership.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";

export interface LoginInput {
  tenantSlug: string;
  email: string;
  password: string;
}

export interface LoginResult {
  token: string;
  user: Omit<UserProps, "passwordHash">;
  tenant: TenantProps;

  refreshToken: string;
  member: MembershipProps;
}
export class LoginUserUseCase {
  constructor(
    private users: UserRepository,
    private memberships: MembershipRepository,
    private tenants: TenantRepository,
    private hasher: PasswordHasher,
    private tokens: TokenService,
    private session: SessionRepository,
  ) {}

  async execute(input: LoginInput): Promise<LoginResult> {
    const tenant = await this.tenants.findBySlug(input.tenantSlug);
    if (!tenant) throw new TenantNotFoundError(input.tenantSlug);
    const user = await this.users.findByEmail(input.email);

    if (!user) throw new InvalidCredentialsError();

    user.assertCanLogIn(); // account-level (SUSPENDED/DEACTIVATED)

    const membership = await this.memberships.findByUserAndTenant(
      user.id,
      tenant.id,
    );
    if (!membership) throw new MembershipNotFoundError();
    membership.assertActive();

    const valid = await this.hasher.compare(input.password, user.passwordHash!);
    if (!valid) throw new InvalidCredentialsError();
    console.log({ user });
    user.noPassword();
    user.recordLogin(new Date());
    await this.users.save(user);

    const newJti = crypto.randomUUID();
    const token = this.tokens.signAccess({
      tenantId: tenant.id,
      userId: user.id,
      jti: newJti,
    });
    const newRefreshToken = this.tokens.signRefresh({
      userId: user.id,
      tenantId: tenant.id,
      jti: newJti,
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
    };
  }
}
