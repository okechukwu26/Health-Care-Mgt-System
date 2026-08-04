import { OtpRepository } from "../domain/otp.repository";
import { OtpPurpose } from "../domain/otp.entity";
import { hashOtpCode } from "../../../shared/kernel/hashOtp";
import { runInTransaction } from "../../../shared/kernel/prisma";
import {
  OtpNotFoundError,
  OtpExpiredError,
  OtpMismatchError,
  OtpLockedOutError,
} from "../domain/otp.errors";

export interface VerifyOtpInput {
  userId: string;
  purpose: OtpPurpose;
  code: string;
}

export class VerifyOtpUseCase {
  constructor(private otps: OtpRepository) {}

  async execute(input: VerifyOtpInput): Promise<void> {
    await runInTransaction(async () => {
      const otp = await this.otps.findByUserId(input.userId);

      if (!otp) throw new OtpNotFoundError();

      // Since a user can only ever have ONE otp row, a code verification
      // must also check purpose — otherwise a leftover PASSWORD_RESET
      // row could be (mis)used to satisfy a LOGIN_2FA check.
      if (otp.purpose !== input.purpose) throw new OtpNotFoundError();

      if (otp.isExpired) throw new OtpExpiredError();
      if (otp.isLockedOut) throw new OtpLockedOutError();

      const submittedHash = hashOtpCode(input.code);

      if (submittedHash !== otp.codeHash) {
        otp.recordFailedAttempt();
        await this.otps.save(otp);

        if (otp.isLockedOut) throw new OtpLockedOutError();
        throw new OtpMismatchError();
      }

      otp.consume();
      await this.otps.save(otp);
    });
  }
}
