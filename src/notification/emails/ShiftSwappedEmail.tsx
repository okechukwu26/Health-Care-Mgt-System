// src/notification/emails/ShiftSwappedEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface ShiftSwappedEmailProps {
  recipientName: string;
  roleType: "REQUESTER" | "TARGET";
  otherPartyName: string;
  shiftType: string;
  shiftDate: string;
  startTime: string;
  endTime: string;
  wardOrLocation?: string | undefined;
  departmentName?: string | undefined;
  role?: string | undefined;
  tenantName: string;
  tenantLogoUrl?: string | undefined;
  dashboardUrl?: string | undefined;
  notes?: string | undefined;
}

export const ShiftSwappedEmail: FC<ShiftSwappedEmailProps> = ({
  recipientName,
  roleType,
  otherPartyName,
  shiftType,
  shiftDate,
  startTime,
  endTime,
  wardOrLocation = "General Clinical Ward",
  departmentName,
  role,
  tenantName,
  tenantLogoUrl,
  dashboardUrl = "https://app.vitalcore.io/dashboard",
  notes,
}) => {
  const isRequester = roleType === "REQUESTER";

  const shiftTypeLabel =
    shiftType === "MORNING"
      ? "Morning Duty (Day Shift)"
      : shiftType === "AFTERNOON"
      ? "Afternoon Duty"
      : shiftType === "NIGHT"
      ? "Night Duty (Overnight Shift)"
      : "Emergency On-Call Duty";

  const title = isRequester
    ? "Shift Swapped Successfully"
    : "New Shift Swapped to You";

  const description = isRequester ? (
    <>
      Hello <strong style={{ color: "#111827" }}>{recipientName}</strong>, your scheduled duty shift at{" "}
      <strong style={{ color: "#111827" }}>{tenantName}</strong> on{" "}
      <strong style={{ color: "#111827" }}>{shiftDate}</strong> has been successfully swapped to{" "}
      <strong style={{ color: "#111827" }}>{otherPartyName}</strong> and confirmed. You are no longer scheduled for this shift.
    </>
  ) : (
    <>
      Hello <strong style={{ color: "#111827" }}>{recipientName}</strong>, a duty shift at{" "}
      <strong style={{ color: "#111827" }}>{tenantName}</strong> has been swapped to you by{" "}
      <strong style={{ color: "#111827" }}>{otherPartyName}</strong> and confirmed. This shift has now been added to your active duty roster.
    </>
  );

  return (
    <EmailLayout
      previewText={`${title}: ${shiftTypeLabel} on ${shiftDate}`}
      tenantName={tenantName}
      tenantLogoUrl={tenantLogoUrl}
    >
      <Text
        style={{
          fontSize: "20px",
          fontWeight: 700,
          color: "#111827",
          margin: "0 0 8px",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 24px",
          lineHeight: "22px",
        }}
      >
        {description}
      </Text>

      {/* Details Box */}
      <Section
        style={{
          background: "#F9FAFB",
          border: "1px solid #E5E7EB",
          borderRadius: "12px",
          padding: "20px 24px",
          marginBottom: "24px",
        }}
      >
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
          <tbody>
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                  width: "120px",
                }}
              >
                Shift Type
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#0F766E",
                  paddingBottom: "10px",
                }}
              >
                {shiftTypeLabel}
              </td>
            </tr>
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                }}
              >
                Date
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  paddingBottom: "10px",
                }}
              >
                {shiftDate}
              </td>
            </tr>
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                }}
              >
                Hours
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  paddingBottom: "10px",
                }}
              >
                {startTime} — {endTime}
              </td>
            </tr>
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                }}
              >
                Location / Ward
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  paddingBottom: "10px",
                }}
              >
                {wardOrLocation} {departmentName ? `• ${departmentName}` : ""}
              </td>
            </tr>
            {role && (
              <tr>
                <td
                  style={{
                    fontSize: "12px",
                    color: "#6B7280",
                    paddingBottom: "10px",
                  }}
                >
                  Clinical Role
                </td>
                <td
                  style={{
                    fontSize: "13px",
                    color: "#374151",
                    paddingBottom: "10px",
                  }}
                >
                  {role}
                </td>
              </tr>
            )}
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "4px",
                }}
              >
                Swapped {isRequester ? "With" : "From"}
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  paddingBottom: "4px",
                }}
              >
                {otherPartyName}
              </td>
            </tr>
          </tbody>
        </table>
      </Section>

      {/* CTA Button */}
      <Section style={{ textAlign: "center", marginBottom: "24px" }}>
        <Button
          href={dashboardUrl}
          style={{
            background: "#0D9488",
            color: "#ffffff",
            padding: "12px 28px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          View Updated Schedule
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "0 0 16px" }} />

      {notes && (
        <Text
          style={{
            fontSize: "12px",
            color: "#6B7280",
            margin: "0 0 8px",
            lineHeight: "18px",
          }}
        >
          📝 Notes: {notes}
        </Text>
      )}

      <Text
        style={{
          fontSize: "11px",
          color: "#9CA3AF",
          lineHeight: "16px",
          margin: "8px 0 0",
        }}
      >
        This swap has been verified and confirmed on the VitalCore hospital management system.
      </Text>
    </EmailLayout>
  );
};

export default ShiftSwappedEmail;
