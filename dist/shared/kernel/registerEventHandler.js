// ...one per module that listens to events
import { registerOtpEmailListener } from "../../modules/auth/otp.requested";
import { registerWelcomeEmailListener } from "../../modules/auth/welcomeEmail";
import { registerSubscriptionEventHandlers } from "../../modules/subscription";
import { registerInviteEmailListener } from "../../modules/invite/inviteEmail";
export function registerEventHandlers() {
    registerSubscriptionEventHandlers();
    registerOtpEmailListener();
    registerWelcomeEmailListener();
    registerInviteEmailListener();
}
//# sourceMappingURL=registerEventHandler.js.map