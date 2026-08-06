import { createHash } from "node:crypto";
import { OtpRepository } from "../domain/otp.repository";
import { Otp } from "../domain/otp.entity";
import { hashOtpCode, generateOtpCode } from "../../../shared/kernel/hashOtp";
import { eventBus } from "../../../shared/kernel/eventBus";
import {
  currentTenantId,
  runWithTenantContext,
} from "../../../shared/kernel/tenantContext";
import { UserRepository } from "../domain/user.repository";
import { BadRequestError } from "../../../errors";
import { OtpPurpose } from "../../../generated/prisma/enums";
import { MembershipRepository } from "../domain/membership.repository";

export interface forgetPasswordInput {
  email: string;
}

export class ForgetPasswordUseCase {
  constructor(
    private user: UserRepository,
    private otpRepo: OtpRepository,
    private membership: MembershipRepository,
  ) {}

  async execute(input: forgetPasswordInput): Promise<void> {
    const user = await this.user.findByEmail(input.email);
    if (!user) {
      throw new BadRequestError("no user with this email exists");
    }
    const member = await this.membership.findMemberByUserId(user.id);
    if (!member) {
      throw new BadRequestError("This user does not have any member");
    }

    const DEFAULT_EXPIRY_MINUTES = 10;
    const code = generateOtpCode(6);
    const hashCode = hashOtpCode(code);
    const otp = Otp.create({
      userId: user.id,
      codeHash: hashCode,
      purpose: OtpPurpose.PASSWORD_RESET,
      expiryMinutes: DEFAULT_EXPIRY_MINUTES,
    });
    console.log("after hash");

    await this.otpRepo.save(otp);
    await runWithTenantContext({ tenantId: member.tenantId }, async () => {
      const payload = {
        expireAt: String(DEFAULT_EXPIRY_MINUTES),
        firstName: user.firstName,
        lastName: user.lastName,
        otpCode: code,
        email: user.email,
      };
      eventBus.emit("password.reset", payload);
    });
  }
}
