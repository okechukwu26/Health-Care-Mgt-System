import { Otp } from "../domain/otp.entity";
import { hashOtpCode, generateOtpCode } from "../../../shared/kernel/hashOtp";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext, } from "../../../shared/kernel/tenantContext";
import { BadRequestError } from "../../../errors";
import { OtpPurpose } from "../../../generated/prisma/enums";
export class ForgetPasswordUseCase {
    user;
    otpRepo;
    membership;
    constructor(user, otpRepo, membership) {
        this.user = user;
        this.otpRepo = otpRepo;
        this.membership = membership;
    }
    async execute(input) {
        const user = await this.user.findByEmail(input.email);
        if (!user) {
            throw new BadRequestError("no user with this email exists");
        }
        const member = await this.membership.findUserById(user.id);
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
//# sourceMappingURL=forgetPassword.usecase.js.map