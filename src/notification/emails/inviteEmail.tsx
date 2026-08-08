import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { FC } from "react";
import React from "react";
import { InviteEmailLayout, styles } from "./components/InviteEmailLayout";
import { MembershipType } from "../../generated/prisma/enums";
export interface InviteEmailProps {
  firstName: string;
  lastName: string;
  inviterName: string;
  tenantName: string;
  type: MembershipType;
  tenantLogoUrl?: string;
  email: string;
  role: string;
  inviteUrl: string;
  expiresInHours?: number;
}

export const InviteEmail: FC<InviteEmailProps> = ({
  firstName,
  lastName,
  inviterName,
  tenantName,
  tenantLogoUrl,
  role,
  inviteUrl,
  expiresInHours = 72,
  type,
}) => {
  const expiryLabel =
    expiresInHours >= 24
      ? `${Math.floor(expiresInHours / 24)} days`
      : `${expiresInHours} hours`;

  return (
    <InviteEmailLayout
      previewText={`${inviterName} invited you to join ${tenantName}`}
      tenantName={tenantName}
      tenantLogoUrl={tenantLogoUrl!}
    >
      {/* ── greeting ── */}
      <Text style={styles.heading}>
        You're invited{firstName ? `, ${lastName}` : ""} 🎉
      </Text>
      <Text style={styles.subheading}>
        <strong style={{ color: "#374151" }}>{inviterName}</strong> has invited
        you to join <strong style={{ color: "#374151" }}>{tenantName}</strong>{" "}
        as <strong style={{ color: "#374151" }}>{role} role </strong> and{" "}
        <strong style={{ color: "#374151" }}>{type} type</strong>.
      </Text>

      {/* ── detail card ── */}
      <Section style={styles.infoCard}>
        <Row label="Workspace" value={tenantName} />
        <Row label="Your role" value={role} />
        <Row label="Invited by" value={inviterName} />
        <Row label="Link expires in" value={expiryLabel} last />
      </Section>

      {/* ── cta ── */}
      <Button href={inviteUrl} style={styles.button}>
        Accept invitation
      </Button>

      {/* ── expiry note ── */}
      <Text style={styles.expiry}>
        This invitation link expires in {expiryLabel}. After that you'll need to
        ask {inviterName} to send a new one.
      </Text>

      {/* ── manual link fallback ── */}
      <Section style={styles.fallbackBox}>
        <Text style={styles.fallbackLabel}>
          Button not working? Paste this link into your browser:
        </Text>
        <Text style={styles.fallbackLink}>{inviteUrl}</Text>
      </Section>
    </InviteEmailLayout>
  );
};

// ─── detail row ───────────────────────────────────────────────────────────────

const Row: FC<{ label: string; value: string; last?: boolean }> = ({
  label,
  value,
  last,
}) => (
  <Section
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "8px 0",
      borderBottom: last ? "none" : "0.5px solid #E5E7EB",
    }}
  >
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </Section>
);
