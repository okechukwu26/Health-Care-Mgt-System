import { PasswordHasher, passwordHasher } from "../index";
import { OtpRepository } from "../domain/otp.repository";

import { hashOtpCode } from "../../../shared/kernel/hashOtp";
import { runInTransaction } from "../../../shared/kernel/prisma";
import {
  OtpNotFoundError,
  OtpExpiredError,
  OtpLockedOutError,
} from "../domain/otp.errors";

import { UserRepository } from "../domain/user.repository";

export interface VerifyOtpInput {
  password: string;
  code: string;
}

export class ResetPasswordUseCase {
  constructor(
    private otps: OtpRepository,
    private passwordHasher: PasswordHasher,
    private user: UserRepository,
  ) {}

  async execute(input: VerifyOtpInput): Promise<void> {
    const codeHash = hashOtpCode(input.code);
    await runInTransaction(async () => {
      const otp = await this.otps.findByHashCode(codeHash);
      if (!otp) {
        throw new OtpNotFoundError();
      }

      if (otp.isExpired) throw new OtpExpiredError();
      if (otp.isLockedOut) throw new OtpLockedOutError();
      const hashPassword = await this.passwordHasher.hash(input.password);
      otp.consume();
      await runInTransaction(async () => {
        await this.otps.save(otp);
        await this.user.update(otp.userId, { passwordHash: hashPassword });
      });

      // if (!otp) throw new OtpNotFoundError();
      // if (otp.purpose !== input.purpose) throw new OtpNotFoundError();
      // if (otp.isLockedOut) throw new OtpLockedOutError();
      // const submittedHash = hashOtpCode(input.code);
      // if (submittedHash !== otp.codeHash) {
      //   otp.recordFailedAttempt();
      //   await this.otps.save(otp);
      //   if (otp.isLockedOut) throw new OtpLockedOutError();
      //   throw new OtpMismatchError();
      // }
      // otp.consume();
      // await this.otps.save(otp);
    });
  }
}
