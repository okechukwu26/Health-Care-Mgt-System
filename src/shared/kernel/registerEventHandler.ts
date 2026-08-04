// ...one per module that listens to events

import { registerOtpEmailListener } from "../../modules/auth/otp.requested";
import {registerWelcomeEmailListener} from "../../modules/auth/welcomeEmail"
import { registerSubscriptionEventHandlers } from "../../modules/subscription";

export function registerEventHandlers(): void {
  registerSubscriptionEventHandlers();
  registerOtpEmailListener();
  registerWelcomeEmailListener()
}
