import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import React, { FC } from "react";

export const InviteEmailLayout: FC<{
  previewText: string;
  tenantName: string;
  tenantLogoUrl?: string;
  children: React.ReactNode;
}> = ({ previewText, tenantName, tenantLogoUrl, children }) => (
  <Html>
    <Head />
    <Preview>{previewText}</Preview>
    <Body style={styles.body}>
      <Container style={styles.container}>
        {/* ── header ── */}
        <Section style={styles.header}>
          {tenantLogoUrl ? (
            <Img
              src={tenantLogoUrl}
              alt={tenantName}
              height={36}
              style={styles.logo}
            />
          ) : (
            <Text style={styles.logoFallback}>{tenantName}</Text>
          )}
        </Section>

        {/* ── body ── */}
        <Section style={styles.card}>{children}</Section>

        {/* ── footer ── */}
        <Hr style={styles.divider} />
        <Text style={styles.footer}>
          © {new Date().getFullYear()} {tenantName}. All rights reserved.
        </Text>
        <Text style={styles.footerSub}>
          You received this email because someone invited you to join{" "}
          {tenantName}. If you weren't expecting this, you can safely ignore it.
        </Text>
      </Container>
    </Body>
  </Html>
);
export const styles = {
  body: {
    backgroundColor: "#F3F4F6",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    margin: 0,
    padding: "32px 0",
  },
  container: {
    maxWidth: "520px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "24px",
  },
  logo: {
    objectFit: "contain" as const,
    margin: "0 auto",
  },
  logoFallback: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#111827",
    margin: 0,
    textAlign: "center" as const,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "32px",
    border: "0.5px solid #E5E7EB",
  },
  heading: {
    fontSize: "20px",
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 8px",
    letterSpacing: "-0.02em",
  },
  subheading: {
    fontSize: "14px",
    color: "#6B7280",
    margin: "0 0 24px",
    lineHeight: "22px",
  },
  infoCard: {
    background: "#F9FAFB",
    border: "0.5px solid #E5E7EB",
    borderRadius: "12px",
    padding: "4px 16px",
    marginBottom: "24px",
  },
  rowLabel: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#9CA3AF",
    margin: 0,
    textTransform: "uppercase" as const,
    letterSpacing: "0.04em",
  },
  rowValue: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
    margin: 0,
    textAlign: "right" as const,
  },
  button: {
    display: "block",
    background: "#3182CE",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    padding: "12px 0",
    borderRadius: "10px",
    textDecoration: "none",
    textAlign: "center" as const,
    width: "100%",
    boxSizing: "border-box" as const,
    marginBottom: "16px",
  },
  expiry: {
    fontSize: "12px",
    color: "#9CA3AF",
    margin: "0 0 20px",
    textAlign: "center" as const,
    lineHeight: "18px",
  },
  fallbackBox: {
    background: "#F9FAFB",
    border: "0.5px solid #E5E7EB",
    borderRadius: "8px",
    padding: "12px 16px",
  },
  fallbackLabel: {
    fontSize: "11px",
    color: "#9CA3AF",
    margin: "0 0 4px",
  },
  fallbackLink: {
    fontSize: "11px",
    color: "#3182CE",
    margin: 0,
    wordBreak: "break-all" as const,
  },
  divider: {
    borderColor: "#E5E7EB",
    margin: "24px 0 16px",
  },
  footer: {
    fontSize: "12px",
    color: "#9CA3AF",
    textAlign: "center" as const,
    margin: "0 0 4px",
  },
  footerSub: {
    fontSize: "11px",
    color: "#D1D5DB",
    textAlign: "center" as const,
    margin: 0,
    lineHeight: "16px",
  },
} as const;
