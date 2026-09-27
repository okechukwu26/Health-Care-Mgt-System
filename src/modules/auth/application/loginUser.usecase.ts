import { UserRepository } from "../domain/user.repository";

import { PasswordHasher } from "../domain/passwordHasher";
import { TokenService } from "../domain/tokenService";
import { InvalidCredentialsError } from "../domain/user.errors";

import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { SessionRepository } from "../domain/session.repository";
import { hashToken } from "../../../shared/kernel/hashToken";
import { Tenant } from "../../tenant";
import { User, UserProps } from "../domain/user.entity";

import { TenantProps } from "../../tenant/domain/tenant.entity";

import { MembershipProps } from "../../member/domain/membership.entity";
import { MembershipNotFoundError } from "../../member/domain/membership.errors";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { BadRequestError } from "../../../errors";
import { StaffProfileRepository } from "../../staffProfile/domain/staffProfile.repository";
import { StaffProfileProps } from "../../staffProfile/domain/staffProfile.entity";
import {
  MembershipRole,
  MembershipRoleProps,
} from "../../memberRole/domain/membershipRole.entity";
import { MembershipRoleRepository } from "../../memberRole/domain/membershipRole.repository";

export interface LoginInput {
  id: string;
  email: string;
  password: string;
}

export interface LoginResult {
  token: string;
  user: Omit<UserProps, "passwordHash">;
  tenant: TenantProps;

  refreshToken: string;
  member: MembershipProps;
  role: MembershipRoleProps[];
  staffProfile: StaffProfileProps | undefined;
}

export class LoginUserUseCase {
  constructor(
    private users: UserRepository,
    private memberships: MembershipRepository,
    private tenants: TenantRepository,
    private hasher: PasswordHasher,
    private tokens: TokenService,
    private session: SessionRepository,
    private membershipRole: MembershipRoleRepository,
    private staffProfileRepo: StaffProfileRepository,
  ) {}

  async execute(input: LoginInput): Promise<LoginResult> {
    const tenant = await this.tenants.findById(input.id);
    if (!tenant) throw new InvalidCredentialsError();
    const user = await this.users.findByEmail(input.email);

    if (!user) throw new InvalidCredentialsError();
    console.log(user.toPublicProps());
    user.assertCanLogIn(); // account-level (SUSPENDED/DEACTIVATED)

    const membership = await this.memberships.findByUserAndTenant(
      user.id,
      tenant.id,
    );
    if (!membership) throw new MembershipNotFoundError();
    membership.assertActive();

    const valid = await this.hasher.compare(input.password, user.passwordHash!);
    if (!valid) throw new InvalidCredentialsError();
    const membershipRole = await this.membershipRole.findByMembershipWithAccess(
      membership.id,
    );

    user.noPassword();
    user.recordLogin(new Date());
    await this.users.save(user);
    const staff = await this.staffProfileRepo.findByMembershipId(
      membership.id,
      membership.tenantId,
    );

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
    const currentTokenHash = hashToken(newRefreshToken);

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
      role: membershipRole.map((mr: MembershipRole) => mr.toProps()),
      staffProfile: staff?.toProps(),
    };
  }
}
