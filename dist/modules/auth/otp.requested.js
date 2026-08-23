import { jsx as _jsx } from "react/jsx-runtime";
import { OtpEmail } from "../../notification/emails/otp.email";
import { Resend } from "resend";
import { eventBus } from "../../shared/kernel/eventBus";
import { PasswordResetEmail } from "../../notification/emails/passwordResetEmail";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { configs } from "../../config/app.config";
const resend = new Resend(process.env.RESEND_API_KEY);
const OTP_SUBJECT_MAP = {
    EMAIL_VERIFICATION: "Verify your email",
    LOGIN_2FA: "Your login code",
    PASSWORD_RESET: "Reset your password",
};
const OTP_EXPIRY_MINUTES = 10;
export function registerOtpEmailListener() {
    const repo = new PrismaTenantRepository();
    eventBus.on("otp.email", async (payload) => {
        try {
            await createOtpEmail(payload, repo);
        }
        catch (err) {
            console.error(`[otp-email] unhandled error processing event`, err);
        }
    });
    eventBus.on("password.reset", async (payload) => {
        try {
            await passwordRest(payload);
        }
        catch (error) {
            console.log(error);
        }
    });
}
async function createOtpEmail(payload, tenants) {
    const { tenantId, email, purpose, firstName, lastName, otp, userId } = payload;
    const tenant = await tenants.findById(tenantId);
    if (!tenant) {
        console.error(`[otp-email] tenant ${tenantId} not found — skipping send`);
        return;
    }
    const { error } = await resend.emails.send({
        from: configs.FROM,
        to: email,
        subject: OTP_SUBJECT_MAP[purpose],
        react: (_jsx(OtpEmail, { firstName: firstName, lastName: lastName, code: otp, purpose: purpose, expiryMinutes: OTP_EXPIRY_MINUTES, tenantName: tenant.name, tenantLogoUrl: tenant.logoUrl })),
    });
    if (error) {
        console.error(`[otp-email] failed to send for user ${userId}`, error);
    }
}
async function passwordRest(payload) {
    const { email, firstName, lastName, otpCode, expireAt } = payload;
    await resend.emails.send({
        from: configs.FROM,
        to: email,
        subject: `Your  password reset code`,
        react: (_jsx(PasswordResetEmail, { firstName: firstName, lastName: lastName, otp: otpCode, expiresInMinutes: `${expireAt} miniutes` })),
    });
}
//# sourceMappingURL=otp.requested.js.map