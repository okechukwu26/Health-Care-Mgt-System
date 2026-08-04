import { Button, Section, Text } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface WelcomeEmailProps {
  firstName: string;
  lastName:string
  tenantName: string;
  tenantLogoUrl?: string;
  role: string;
  loginUrl: string;
}

export const WelcomeEmail: FC<WelcomeEmailProps> = ({
  firstName,
  lastName,
  tenantName,
  tenantLogoUrl,
  role,
  loginUrl,
}) => (
  <EmailLayout
    previewText={`Welcome to ${tenantName} — your account is ready`}
    tenantName={tenantName}
    tenantLogoUrl={tenantLogoUrl}
  >
    <Text style={{ fontSize: "20px", fontWeight: 700, color: "#111827", margin: "0 0 8px", letterSpacing: "-0.02em" }}>
      Welcome, {firstName} {lastName} 👋
    </Text>
    <Text style={{ fontSize: "14px", color: "#6B7280", margin: "0 0 24px", lineHeight: "20px" }}>
      Your account has been created at <strong style={{ color: "#374151" }}>{tenantName}</strong> as{" "}
      {role}. You're all set to get started.
    </Text>

    <Section
      style={{
        background: "#F9FAFB",
        border: "0.5px solid #E5E7EB",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "28px",
      }}
    >
      <Text style={{ fontSize: "13px", fontWeight: 600, color: "#6B7280", margin: "0 0 12px" }}>
        Here's what you can do next
      </Text>
      <Text style={{ fontSize: "13px", color: "#374151", margin: "0 0 6px" }}>
        ✓ Complete your profile
      </Text>
      <Text style={{ fontSize: "13px", color: "#374151", margin: "0 0 6px" }}>
        ✓ Review your first assignments
      </Text>
      <Text style={{ fontSize: "13px", color: "#374151", margin: 0 }}>
        ✓ Explore your dashboard
      </Text>
    </Section>

    <Button
      href={loginUrl}
      style={{
        display: "block",
        background: "#3182CE",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: 600,
        padding: "12px 0",
        borderRadius: "10px",
        textDecoration: "none",
        textAlign: "center",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      Go to your dashboard
    </Button>

    <Text style={{ fontSize: "12px", color: "#9CA3AF", margin: "20px 0 0", textAlign: "center" }}>
      Need help getting started? Just reply to this email.
    </Text>
  </EmailLayout>
);

export default WelcomeEmail;