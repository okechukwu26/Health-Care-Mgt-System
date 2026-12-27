// ...one per module that listens to events

import { registerOtpEmailListener } from "../../modules/auth/otp.requested";
import { registerWelcomeEmailListener } from "../../modules/auth/welcomeEmail";
import { registerSubscriptionEventHandlers } from "../../modules/subscription";
import { registerInviteEmailListener } from "../../modules/invite/inviteEmail";
import { PatientAccountRegister } from "../../modules/patientAccount";
import { registerAppointmentNotificationListener } from "../../notification/appointmentNotification.listener";
import { registerComplianceEventListeners } from "../../modules/compliance/compliance.listeners";

export function registerEventHandlers(): void {
  registerSubscriptionEventHandlers();
  registerOtpEmailListener();
  registerWelcomeEmailListener();
  registerInviteEmailListener();
  PatientAccountRegister();
  registerAppointmentNotificationListener();
  registerComplianceEventListeners();
}
