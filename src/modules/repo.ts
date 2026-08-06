import { MembershipInviteRepository } from "./auth/domain/membershipInvite.repository";
import { BcryptPasswordHasher } from "./auth/infrastructure/bcryptPasswordHasher";
import { JwtTokenService } from "./auth/infrastructure/jwtTokenService";
import { PrismaMembershipRepository } from "./auth/infrastructure/prismaMembership.repository";
import { PrismaMembershipInviteRepository } from "./auth/infrastructure/prismaMembershipInvite.repository";
import { PrismaOtpRepository } from "./auth/infrastructure/prismaOtp.repository";
import { PrismaSessionRepository } from "./auth/infrastructure/prismaSession.repository";
import { PrismaTenantMembershipRepository } from "./auth/infrastructure/prismaTenantMembership.repository";
import { PrismaUserRepository } from "./auth/infrastructure/prismaUser.repository";
import { PrismaTenantRepository } from "./tenant/infrastructure/prismaTenant.repository";

const userRepo = new PrismaUserRepository();
const membershipRepo = new PrismaMembershipRepository();
const hasher = new BcryptPasswordHasher();
const session = new PrismaSessionRepository();
const token = new JwtTokenService();
const tenantMember = new PrismaTenantMembershipRepository();
const otpRepo = new PrismaOtpRepository();
const membershipInviteRepo = new PrismaMembershipInviteRepository();
const tenantRepo = new PrismaTenantRepository();
const inviteRepo = new PrismaMembershipInviteRepository();

export {
  userRepo,
  membershipInviteRepo,
  membershipRepo,
  otpRepo,
  token,
  tenantMember,
  session,
  hasher,
  tenantRepo,
  inviteRepo,
};
