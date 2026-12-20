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
import { db } from "../../../shared/kernel/prisma";
import { mfaService } from "../../compliance/mfa.service";
import { UnauthorizedError } from "../../../errors";

export interface LoginInput {
  id: string;
  email: string;
  password: string;
  mfaCode?: string;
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

    user.assertCanLogIn(); // account-level (SUSPENDED/DEACTIVATED)

    const membership = await this.memberships.findByUserAndTenant(
      user.id,
      tenant.id,
    );
    if (!membership) throw new MembershipNotFoundError();
    membership.assertActive();

    const secState = await db().user.findUnique({
      where: { id: user.id },
      select: { failedLoginAttempts: true, lockedUntil: true, mfaEnabled: true },
    });
    if (secState?.lockedUntil && secState.lockedUntil > new Date()) {
      throw new UnauthorizedError(
        "Account temporarily locked due to multiple failed login attempts. Try again later.",
      );
    }

    const valid = await this.hasher.compare(input.password, user.passwordHash!);
    if (!valid) {
      const nextAttempts = (secState?.failedLoginAttempts ?? 0) + 1;
      const shouldLock = nextAttempts >= 5;
      await db().user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: nextAttempts,
          ...(shouldLock
            ? { lockedUntil: new Date(Date.now() + 15 * 60 * 1000) }
            : {}),
        },
      });
      throw new InvalidCredentialsError();
    }

    if (secState?.mfaEnabled) {
      if (!input.mfaCode) {
        throw new UnauthorizedError("MFA code is required for this account");
      }
      const mfaOk = await mfaService.verifyUserMfaCode(user.id, input.mfaCode);
      if (!mfaOk) {
        throw new UnauthorizedError("Invalid MFA verification code");
      }
    }

    if (secState && (secState.failedLoginAttempts > 0 || secState.lockedUntil)) {
      await db().user.update({
        where: { id: user.id },
        data: { failedLoginAttempts: 0, lockedUntil: null },
      });
    }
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
