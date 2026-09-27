// src/notification/emails/StaffShiftEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface StaffShiftEmailProps {
  staffName: string;
  shiftType: string;
  shiftDate: string;
  startTime: string;
  endTime: string;
  wardOrLocation?: string | undefined;
  departmentName?: string | undefined;
  role?: string | undefined;
  notes?: string | undefined;
  tenantName: string;
  tenantLogoUrl?: string | undefined;
  dashboardUrl?: string | undefined;
}

export const StaffShiftEmail: FC<StaffShiftEmailProps> = ({
  staffName,
  shiftType,
  shiftDate,
  startTime,
  endTime,
  wardOrLocation = "General Clinical Ward",
  departmentName,
  role,
  notes,
  tenantName,
  tenantLogoUrl,
  dashboardUrl = "https://app.yourdomain.com/dashboard",
}) => {
  const shiftTypeLabel =
    shiftType === "MORNING"
      ? "Morning Duty (Day Shift)"
      : shiftType === "AFTERNOON"
      ? "Afternoon Duty"
      : shiftType === "NIGHT"
      ? "Night Duty (Overnight Shift)"
      : "Emergency On-Call Duty";

  return (
    <EmailLayout
      previewText={`Duty Shift Scheduled: ${shiftTypeLabel} on ${shiftDate}`}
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
        Duty Shift Notification
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 24px",
          lineHeight: "22px",
        }}
      >
        Hello <strong style={{ color: "#111827" }}>{staffName}</strong>, a new duty shift has been scheduled and assigned to you at{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong>. Please review your shift details below:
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
                  width: "110px",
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
                    paddingBottom: "4px",
                  }}
                >
                  Clinical Role
                </td>
                <td
                  style={{
                    fontSize: "13px",
                    color: "#374151",
                    paddingBottom: "4px",
                  }}
                >
                  {role}
                </td>
              </tr>
            )}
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
          View Duty Roster & Confirm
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
          📝 Handover / Shift Instructions: {notes}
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
        If you need to request a shift swap or report unavailability, please log in to the VitalCore portal at least 24 hours prior to shift commencement.
      </Text>
    </EmailLayout>
  );
};

export default StaffShiftEmail;
