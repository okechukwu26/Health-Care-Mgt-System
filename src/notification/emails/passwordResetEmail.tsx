import { Section, Text } from "@react-email/components";
import React, { FC } from "react";
import { PasswordResetLayout } from "./components/passwordResetLayout";

export interface PasswordResetEmailProps {
  firstName: string;
  lastName: string;
  otp: string;
  expiresInMinutes: string;
}

export const PasswordResetEmail: FC<PasswordResetEmailProps> = ({
  firstName,
  lastName,
  otp,
  expiresInMinutes,
}) => (
  <PasswordResetLayout previewText={` password reset code`}>
    {/* ── greeting ── */}
    <Text
      style={{
        fontSize: "20px",
        fontWeight: 700,
        color: "#111827",
        margin: "0 0 8px",
        letterSpacing: "-0.02em",
      }}
    >
      Hi, {firstName} {lastName}
    </Text>
    <Text
      style={{
        fontSize: "14px",
        color: "#6B7280",
        margin: "0 0 28px",
        lineHeight: "22px",
      }}
    >
      We received a request to reset your password. Use the code below to
      proceed. Do not share this code with anyone.
    </Text>

    {/* ── OTP block ── */}
    <Section
      style={{
        background: "#F9FAFB",
        border: "0.5px solid #E5E7EB",
        borderRadius: "12px",
        padding: "24px 0",
        marginBottom: "24px",
        textAlign: "center",
      }}
    >
      <Text
        style={{
          fontSize: "11px",
          fontWeight: 600,
          color: "#9CA3AF",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          margin: "0 0 10px",
        }}
      >
        Your reset code
      </Text>

      {/* Spaced digits so the code reads clearly at a glance */}
      <Text
        style={{
          fontSize: "36px",
          fontWeight: 800,
          color: "#111827",
          letterSpacing: "0.25em",
          margin: "0 0 12px",
          fontFamily: "monospace, Courier New, Courier",
        }}
      >
        {otp.split("").join(" ")}
      </Text>

      {/* Expiry pill */}
      <Section
        style={{
          display: "inline-block",
          background: "#FEF3C7",
          border: "0.5px solid #FDE68A",
          borderRadius: "999px",
          padding: "4px 14px",
        }}
      >
        <Text
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "#92400E",
            margin: 0,
          }}
        >
          Expires in {expiresInMinutes}
        </Text>
      </Section>
    </Section>

    {/* ── security note ── */}
    <Section
      style={{
        background: "#FFF7ED",
        border: "0.5px solid #FED7AA",
        borderRadius: "10px",
        padding: "14px 16px",
      }}
    >
      <Text
        style={{
          fontSize: "12px",
          color: "#9A3412",
          margin: 0,
          lineHeight: "18px",
        }}
      >
        🔒 <strong>Never share this code.</strong> If you didn't request this,
        your account may be at risk — change your password immediately.
      </Text>
    </Section>
  </PasswordResetLayout>
);

export default PasswordResetEmail;
