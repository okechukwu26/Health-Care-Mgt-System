import { OtpEmail } from '../../notification/emails/otp.email';
import { Resend } from "resend";
import { DomainEvents, eventBus } from "../../shared/kernel/eventBus";

import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { OtpPurpose } from "../../generated/prisma/enums";
import { TenantRepository } from "../tenant/domain/tenant.repository";
import { configs } from '../../config/app.config';

const resend = new Resend(process.env.RESEND_API_KEY);

const OTP_SUBJECT_MAP: Record<OtpPurpose, string> = {
  EMAIL_VERIFICATION: "Verify your email",
  LOGIN_2FA: "Your login code",
  PASSWORD_RESET: "Reset your password",
};

const OTP_EXPIRY_MINUTES = 10;

export function registerOtpEmailListener(): void {
  eventBus.on("otp.email", async (payload) => {
    try {
      const repo = new PrismaTenantRepository();
      await createOtpEmail(payload, repo);
    } catch (err) {
      console.error(`[otp-email] unhandled error processing event`, err);
    }
  });
}

async function createOtpEmail(
  payload: DomainEvents["otp.email"],
  tenants: TenantRepository,
) {
  const { tenantId, email, purpose, firstName, lastName, otp, userId } = payload;

  const tenant = await tenants.findById(tenantId);
  if (!tenant) {
    console.error(`[otp-email] tenant ${tenantId} not found — skipping send`);
    return;
  }

  const { error } = await resend.emails.send({
    from:  configs.FROM,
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
    )
  })

  if (error) {
    console.error(`[otp-email] failed to send for user ${userId}`, error);
  }
}