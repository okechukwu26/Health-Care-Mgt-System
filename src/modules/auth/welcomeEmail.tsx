import { Resend } from "resend";
import { DomainEvents, eventBus } from "../../shared/kernel/eventBus";
import { configs } from "../../config/app.config";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { TenantRepository } from "../tenant/domain/tenant.repository";
import WelcomeEmail from "../../notification/emails/WelcomeEmail";
import { currentTenantId } from "../../shared/kernel/tenantContext";
import React from "react";
import { sendMail, verifyMailerConnection } from "../../shared/kernel/mailer";
const resend = new Resend(configs.RESEND_API_KEY);

const WELCOME_SUBJECT = "Welcome aboard!";
const LOGIN_URL = configs.APP_URL;

export function registerWelcomeEmailListener(): void {
  eventBus.on("welcome.email", async (payload) => {
    try {
      const repo = new PrismaTenantRepository();
      await createWelcomeEmail(payload, repo);
    } catch (err) {
      console.error(`[welcome-email] unhandled error processing event`, err);
    }
  });
}

async function createWelcomeEmail(
  payload: DomainEvents["welcome.email"],
  tenants: TenantRepository,
) {
  const { userId, email, firstName, lastName } = payload;

  const tenantId = currentTenantId();
  if (!tenantId) {
    console.error(
      `[welcome-email] no tenant in context — skipping send for user ${userId}`,
    );
    return;
  }

  const tenant = await tenants.findById(tenantId);
  if (!tenant) {
    console.error(
      `[welcome-email] tenant ${tenantId} not found — skipping send`,
    );
    return;
  }

  const { error, messageId } = await sendMail({
    to: email,
    subject: WELCOME_SUBJECT,
    react: (
      <WelcomeEmail
        firstName={firstName}
        lastName={lastName}
        tenantName={tenant.name}
        role={"Owner"}
        tenantLogoUrl={tenant.logoUrl!}
        loginUrl={LOGIN_URL}
      />
    ),
  });
  console.log("messageId");

  if (error) {
    console.error(`[welcome-email] failed to send for user ${userId}`, error);
  }
}
