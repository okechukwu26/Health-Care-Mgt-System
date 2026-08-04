import { Resend } from "resend";
import { ReactElement } from "react";
import { configs } from "../../config/app.config";

const resend = new Resend(configs.RESEND_API_KEY);

export async function sendEmail(params: {
  to: string;
  subject: string;
  react: ReactElement;
}): Promise<void> {
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "no-reply@yourdomain.com",
    to: params.to,
    subject: params.subject,
    react: params.react,
  });

  if (error) {
    // matches your existing pattern of logging + not throwing across
    // fire-and-forget listener boundaries (see eventBus.on's .catch)
    console.error("[email] send failed", error);
    throw error;
  }
}