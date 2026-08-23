import { jsx as _jsx } from "react/jsx-runtime";
import { Resend } from "resend";
import { eventBus } from "../../shared/kernel/eventBus";
import { configs } from "../../config/app.config";
import { PrismaTenantRepository } from "../tenant/infrastructure/prismaTenant.repository";
import { currentTenantId } from "../../shared/kernel/tenantContext";
import { InviteEmail, } from "../../notification/emails/inviteEmail";
const resend = new Resend(configs.RESEND_API_KEY);
const WELCOME_SUBJECT = "Welcome Invite!";
export function registerInviteEmailListener() {
    eventBus.on("invite.email", async (payload) => {
        try {
            const repo = new PrismaTenantRepository();
            await createInviteEmail(payload, repo);
        }
        catch (err) {
            console.error(`[welcome-email] unhandled error processing event`, err);
        }
    });
}
async function createInviteEmail(payload, tenants) {
    const { email, firstName, lastName, inviteUrl, tenantName, tenantLogoUrl } = payload;
    const tenantId = currentTenantId();
    if (!tenantId) {
        console.error(`[welcome-email] no tenant in context`);
        return;
    }
    const tenant = await tenants.findById(tenantId);
    if (!tenant) {
        console.error(`[welcome-email] tenant ${tenantId} not found — skipping send`);
        return;
    }
    const { error } = await resend.emails.send({
        from: configs.FROM,
        to: email,
        subject: WELCOME_SUBJECT,
        react: (_jsx(InviteEmail, { firstName: firstName, lastName: lastName, tenantName: tenantName, role: payload.role, tenantLogoUrl: tenantLogoUrl, inviteUrl: inviteUrl, email: email, inviterName: payload.inviterName, expiresInHours: 24, type: payload.type })),
    });
    if (error) {
        console.error(`[invite-email] failed to send `, error);
    }
}
//# sourceMappingURL=inviteEmail.js.map