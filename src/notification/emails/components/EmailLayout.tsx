import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import React, { FC, ReactNode } from "react";

export interface EmailLayoutProps {
  previewText: string;
  tenantName: string;
  tenantLogoUrl?: string | undefined;
  children: ReactNode;
}

export const EmailLayout: FC<EmailLayoutProps> = ({
  previewText,
  tenantName,
  tenantLogoUrl,
  children,
}) => (
  <Html>
    <Head />
    <Preview>{previewText}</Preview>
    <Body
      style={{
        backgroundColor: "#F9FAFB",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
      }}
    >
      <Container
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          border: "0.5px solid #E5E7EB",
          padding: "32px",
          maxWidth: "480px",
          margin: "32px auto",
        }}
      >
        <Section style={{ marginBottom: "24px" }}>
          {tenantLogoUrl ? (
            <Img src={tenantLogoUrl} height="32" alt={tenantName} />
          ) : (
            <Text
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#111827",
                margin: 0,
              }}
            >
              {tenantName}
            </Text>
          )}
        </Section>
        {children}
        <Text style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "24px" }}>
          This email was sent by {tenantName}
        </Text>
      </Container>
    </Body>
  </Html>
);
