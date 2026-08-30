import { PatientWelcomeEmail } from "../../notification/emails/PatientWelcomeEmail";
import { eventBus, PatientAccountEmail } from "../../shared/kernel/eventBus";
import { sendMail, verifyMailerConnection } from "../../shared/kernel/mailer";
import React from "react";
export const PatientAccountRegister = () => {
  eventBus.on(
    "patientAccount.created",
    async (payload: PatientAccountEmail) => {
      const { error, messageId } = await sendMail({
        to: payload.email,
        subject: "Patient Portal Registrtaion",
        react: <PatientWelcomeEmail {...payload} />,
      });

      if (error) {
        console.error(
          `[patient account] failed to send for user ${payload.email}`,
          error,
        );
      }
    },
  );
};
