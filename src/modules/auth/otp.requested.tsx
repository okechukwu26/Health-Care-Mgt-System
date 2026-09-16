import { OtpEmail } from "../../notification/emails/otp.email";
import { Resend } from "resend";
import { DomainEvents, eventBus } from "../../shared/kernel/eventBus";
import { PasswordResetEmail } from "../../notification/emails/passwordResetEmail";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { OtpPurpose } from "../../generated/prisma/enums";
import { TenantRepository } from "../tenant/domain/tenant.repository";
import { configs } from "../../config/app.config";

import { sendMail } from "../../shared/kernel/mailer";

const resend = new Resend(process.env.RESEND_API_KEY);

const OTP_SUBJECT_MAP: Record<OtpPurpose, string> = {
  EMAIL_VERIFICATION: "Verify your email",
  LOGIN_2FA: "Your login code",
  PASSWORD_RESET: "Reset your password",
};

const OTP_EXPIRY_MINUTES = 10;

export function registerOtpEmailListener(): void {
  const repo = new PrismaTenantRepository();
  eventBus.on("otp.email", async (payload) => {
    try {
      await createOtpEmail(payload, repo);
    } catch (err) {
      console.error(`[otp-email] unhandled error processing event`, err);
    }
  });
  eventBus.on("password.reset", async (payload) => {
    try {
      await passwordRest(payload);
    } catch (error) {
      console.log(error);
    }
  });
}

async function createOtpEmail(
  payload: DomainEvents["otp.email"],
  tenants: TenantRepository,
) {
  const { tenantId, email, purpose, firstName, lastName, otp, userId } =
    payload;

  const tenant = await tenants.findById(tenantId);
  if (!tenant) {
    console.error(`[otp-email] tenant ${tenantId} not found — skipping send`);
    return;
  }
  const { error } = await sendMail({
    to: email,
    subject: OTP_SUBJECT_MAP[purpose],
    react: (
      <OtpEmail
        firstName={firstName}
        lastName={lastName}
        code={otp}
        purpose={purpose}
        expiryMinutes={OTP_EXPIRY_MINUTES}
        tenantName={tenant.name}
        tenantLogoUrl={tenant.logoUrl!}
      />
    ),
  });

  // const { error } = await resend.emails.send({
  //   from: configs.FROM,
  //   to: email,
  //   subject: OTP_SUBJECT_MAP[purpose],
  //   react: (
  //     <OtpEmail
  //       firstName={firstName}
  //       lastName={lastName}
  //       code={otp}
  //       purpose={purpose}
  //       expiryMinutes={OTP_EXPIRY_MINUTES}
  //       tenantName={tenant.name}
  //       tenantLogoUrl={tenant.logoUrl!}
  //     />
  //   ),
  // });

  if (error) {
    console.error(`[otp-email] failed to send for user ${userId}`, error);
  }
}
async function passwordRest(payload: DomainEvents["password.reset"]) {
  const { email, firstName, lastName, otpCode, expireAt } = payload;
  console.log(payload);

  await sendMail({
    to: email,
    subject: "Your password reset code",
    react: (
      <PasswordResetEmail
        firstName={firstName}
        lastName={lastName}
        otp={otpCode}
        expiresInMinutes={`${expireAt} miniutes`}
      />
    ),
  });

  // await resend.emails.send({
  //   from: configs.FROM,
  //   to: email,
  //   subject: `Your  password reset code`,
  //   react: (
  //     <PasswordResetEmail

  //     />
  //   ),
  // });
}
