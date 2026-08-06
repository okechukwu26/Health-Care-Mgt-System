import { passwordHasher } from "./../index";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { Membership, MembershipRole } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";
import { PasswordHasher } from "../domain/passwordHasher";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { eventBus } from "../../../shared/kernel/eventBus";
import { OtpPurpose } from "../../../generated/prisma/enums";
import { OtpRepository } from "../domain/otp.repository";
import { Otp } from "../domain/otp.entity";
import { generateOtpCode, hashOtpCode } from "../../../shared/kernel/hashOtp";
import { MembershipInvite } from "../domain/membershipInvite.entity";
import {
  generateInviteToken,
  hashToken,
} from "../../../shared/kernel/hashToken";

export interface RegisterUserInput {
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash?: string;
  role: MembershipRole;
}

export interface RegisterUserResult {
  user: User;
  membership: Membership;
}

export class RegisterUserUseCase {
  constructor(private users: UserRepository) {}

  async execute(input: RegisterUserInput): Promise<User> {
    let user = await this.users.findByEmail(input.email);

    if (!user) {
      user = User.create({
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        ...(input.passwordHash && {
          passwordHash: input.passwordHash,
          hasPassword: true,
        }),
      });
      await this.users.save(user);
    }

    return user;
  }
}
