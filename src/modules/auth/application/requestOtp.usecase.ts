import { OtpRepository } from "../domain/otp.repository";
import { Otp, OtpPurpose } from "../domain/otp.entity";
import { hashOtpCode, generateOtpCode } from "../../../shared/kernel/hashOtp";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";

export interface RequestOtpInput {
  userId: string;
  tenantId: string;
  purpose: OtpPurpose;
}

export class RequestOtpUseCase {
  constructor(private otps: OtpRepository) {}

  async execute(input: RequestOtpInput): Promise<void> {
    const code = generateOtpCode();
    const codeHash = hashOtpCode(code);

    const otp = Otp.create({
      userId: input.userId,
      tenantId: input.tenantId,
      purpose: input.purpose,
      codeHash,
    });

    // Single upsert — replaces whatever OTP (any purpose) the user
    // previously had, since the relation only allows one row per user.
    await this.otps.save(otp);

    await runWithTenantContext({ tenantId: input.tenantId }, async () => {
      eventBus.emit("otp.email", {
        userId: input.userId,
        email: otp.user?.email!,
        firstName: otp.user?.firstName!,
        lastName: otp.user?.lastName!,
        otp: code,
      });
    });
  }
}
