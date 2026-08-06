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

export interface PasswordResetLayoutProps {
  previewText: string;

  children: ReactNode;
}

export const PasswordResetLayout: FC<PasswordResetLayoutProps> = ({
  previewText,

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
        {children}

        {/* ── footer ── */}
        <Text
          style={{
            fontSize: "12px",
            color: "#9CA3AF",
            marginTop: "24px",
            lineHeight: "18px",
          }}
        >
          .If you didn't request a password reset, you can safely ignore this
          email — your password won't change.
        </Text>
      </Container>
    </Body>
  </Html>
);
