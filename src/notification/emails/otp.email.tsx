import { Section, Text } from "@react-email/components";
import type { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export type OtpPurpose = "EMAIL_VERIFICATION" | "LOGIN_2FA" | "PASSWORD_RESET";

export interface OtpEmailProps {
  firstName: string;
  lastName:string
  code: string;
  purpose: OtpPurpose;
  expiryMinutes: number;
  tenantName: string;
  tenantLogoUrl?: string;
}

const PURPOSE_COPY: Record<OtpPurpose, { heading: string; body: string }> = {
  EMAIL_VERIFICATION: {
    heading: "Verify your email",
    body: "Use the code below to confirm your email address.",
  },
  LOGIN_2FA: {
    heading: "Confirm it's you",
    body: "Enter this code to finish signing in.",
  },
  PASSWORD_RESET: {
    heading: "Reset your password",
    body: "Use the code below to reset your password.",
  },
};

export const OtpEmail: FC<OtpEmailProps> = ({
  firstName,
  lastName,
  code,
  purpose,
  expiryMinutes,
  tenantName,
  tenantLogoUrl,
}) => {
  const copy = PURPOSE_COPY[purpose];
  const codeDigits = code.split("");

  return (
    <EmailLayout
      previewText={`Your verification code is ${code}`}
      tenantName={tenantName}
      tenantLogoUrl={tenantLogoUrl}
    >
      <Text style={{ fontSize: "20px", fontWeight: 700, color: "#111827", margin: "0 0 8px", letterSpacing: "-0.02em" }}>
        {copy.heading}
      </Text>
      <Text style={{ fontSize: "14px", color: "#6B7280", margin: "0 0 28px", lineHeight: "20px" }}>
        Hi {firstName} {lastName}, {copy.body.charAt(0).toLowerCase() + copy.body.slice(1)}
      </Text>

      <Section
        style={{
          background: "#F9FAFB",
          border: "0.5px solid #E5E7EB",
          borderRadius: "12px",
          padding: "24px",
          textAlign: "center",
          marginBottom: "24px",
        }}
      >
        <table role="presentation" align="center" cellPadding={0} cellSpacing={0}>
          <tr>
            {codeDigits.map((digit, i) => (
              <td key={i} style={{ padding: "0 4px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "48px",
                    background: "#ffffff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#111827",
                    lineHeight: "48px",
                    textAlign: "center",
                  }}
                >
                  {digit}
                </div>
              </td>
            ))}
          </tr>
        </table>
      </Section>

      <Text style={{ fontSize: "13px", color: "#9CA3AF", margin: "0 0 4px", textAlign: "center" }}>
        This code expires in {expiryMinutes} minutes.
      </Text>
      <Text style={{ fontSize: "13px", color: "#9CA3AF", margin: 0, textAlign: "center" }}>
        Didn't request this? You can safely ignore this email.
      </Text>
    </EmailLayout>
  );
};

export default OtpEmail;