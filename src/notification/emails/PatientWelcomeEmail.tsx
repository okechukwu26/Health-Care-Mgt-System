// src/emails/PatientWelcomeEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface PatientWelcomeEmailProps {
  firstName: string;
  lastName: string;
  email: string;
  temporaryPassword: string;
  tenantName: string;
  loginUrl?: string;
}

export const PatientWelcomeEmail: FC<PatientWelcomeEmailProps> = ({
  firstName,
  lastName,
  email,
  temporaryPassword,
  tenantName,

  loginUrl = "https://app.yourdomain.com/login",
}) => {
  return (
    <EmailLayout
      previewText={`Your ${tenantName} patient account has been created`}
      tenantName={tenantName}
    >
      {/* Greeting */}
      <Text
        style={{
          fontSize: "20px",
          fontWeight: 700,
          color: "#111827",
          margin: "0 0 8px",
          letterSpacing: "-0.02em",
        }}
      >
        Welcome, {firstName}!
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#6B7280",
          margin: "0 0 28px",
          lineHeight: "22px",
        }}
      >
        Hi {firstName} {lastName}, your patient account at{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong> has been
        created. Use the credentials below to sign in for the first time.
      </Text>

      {/* Credentials card */}
      <Section
        style={{
          background: "#F9FAFB",
          border: "0.5px solid #E5E7EB",
          borderRadius: "12px",
          padding: "24px 28px",
          marginBottom: "28px",
        }}
      >
        <Text
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 16px",
          }}
        >
          Your login credentials
        </Text>

        {/* Email row */}
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
          <tr>
            <td
              style={{
                fontSize: "13px",
                color: "#6B7280",
                paddingBottom: "12px",
                width: "120px",
              }}
            >
              Email address
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "12px",
              }}
            >
              {email}
            </td>
          </tr>
          <tr>
            <td
              style={{ fontSize: "13px", color: "#6B7280", paddingTop: "4px" }}
            >
              Temp. password
            </td>
            <td>
              <div
                style={{
                  display: "inline-block",
                  background: "#ffffff",
                  border: "1px solid #E5E7EB",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  fontFamily: "monospace",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#111827",
                  letterSpacing: "0.05em",
                }}
              >
                {temporaryPassword}
              </div>
            </td>
          </tr>
        </table>
      </Section>

      {/* CTA */}
      <Section style={{ textAlign: "center", marginBottom: "28px" }}>
        <Button
          href={loginUrl}
          style={{
            background: "#111827",
            color: "#ffffff",
            padding: "12px 28px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Sign in to your account
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "0 0 20px" }} />

      {/* Security notice */}
      <Text
        style={{
          fontSize: "12px",
          color: "#9CA3AF",
          margin: "0 0 4px",
          lineHeight: "18px",
        }}
      >
        🔒 For your security, you will be asked to change your password after
        your first login.
      </Text>
      <Text
        style={{
          fontSize: "12px",
          color: "#9CA3AF",
          margin: 0,
          lineHeight: "18px",
        }}
      >
        If you did not expect this email, please contact {tenantName} support
        immediately.
      </Text>
    </EmailLayout>
  );
};

export default PatientWelcomeEmail;
