import { Resend } from "resend";
import { DomainEvents, eventBus } from "../../shared/kernel/eventBus";
import { configs } from "../../config/app.config";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { TenantRepository } from "../tenant/domain/tenant.repository";
import WelcomeEmail from "../../notification/emails/WelcomeEmail";
import { currentTenantId } from "../../shared/kernel/tenantContext";
import {
  InviteEmail,
  InviteEmailProps,
} from "../../notification/emails/inviteEmail";
import { sendMail } from "../../shared/kernel/mailer";

const resend = new Resend(configs.RESEND_API_KEY);

const WELCOME_SUBJECT = "Welcome Invite!";

export function registerInviteEmailListener(): void {
  eventBus.on("invite.email", async (payload: InviteEmailProps) => {
    try {
      const repo = new PrismaTenantRepository();
      await createInviteEmail(payload, repo);
    } catch (err) {
      console.error(`[welcome-email] unhandled error processing event`, err);
    }
  });
}

async function createInviteEmail(
  payload: DomainEvents["invite.email"],
  tenants: TenantRepository,
) {
  const { email, firstName, lastName, inviteUrl, tenantName, tenantLogoUrl } =
    payload;

  const tenantId = currentTenantId();
  if (!tenantId) {
    console.error(`[welcome-email] no tenant in context`);
    return;
  }

  const tenant = await tenants.findById(tenantId);
  if (!tenant) {
    console.error(
      `[welcome-email] tenant ${tenantId} not found — skipping send`,
    );
    return;
  }

  const { error } = await sendMail({
    from: configs.FROM,
    to: email,
    subject: WELCOME_SUBJECT,
    react: (
      <InviteEmail
        firstName={firstName}
        lastName={lastName}
        tenantName={tenantName}
        role={payload.role}
        tenantLogoUrl={tenantLogoUrl!}
        inviteUrl={inviteUrl}
        email={email}
        inviterName={payload.inviterName}
        expiresInHours={24}
        type={payload.type}
      />
    ),
  });

  if (error) {
    console.error(`[invite-email] failed to send `, error);
  }
}
