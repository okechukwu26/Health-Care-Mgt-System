import { hashOtpCode } from "../../../shared/kernel/hashOtp";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { OtpNotFoundError, OtpExpiredError, OtpLockedOutError, } from "../domain/otp.errors";
export class ResetPasswordUseCase {
    otps;
    passwordHasher;
    user;
    constructor(otps, passwordHasher, user) {
        this.otps = otps;
        this.passwordHasher = passwordHasher;
        this.user = user;
    }
    async execute(input) {
        const codeHash = hashOtpCode(input.code);
        await runInTransaction(async () => {
            const otp = await this.otps.findByHashCode(codeHash);
            if (!otp) {
                throw new OtpNotFoundError();
            }
            if (otp.isExpired)
                throw new OtpExpiredError();
            if (otp.isLockedOut)
                throw new OtpLockedOutError();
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
//# sourceMappingURL=resetPassword.usecase.js.map