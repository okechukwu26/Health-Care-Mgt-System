import { Resend } from "resend";
import { configs } from "../../config/app.config";
const resend = new Resend(configs.RESEND_API_KEY);
export async function sendEmail(params) {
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
//# sourceMappingURL=%20sendEmail.js.map