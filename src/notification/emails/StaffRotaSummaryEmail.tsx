// src/notification/emails/StaffRotaSummaryEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface ShiftSummaryItem {
  shiftDate: string;
  shiftType: string;
  startTime: string;
  endTime: string;
  wardOrLocation: string;
  departmentName?: string | undefined;
}

export interface StaffRotaSummaryEmailProps {
  staffName: string;
  periodLabel: string; // e.g. "Week of Sep 28 – Oct 4, 2026"
  shifts: ShiftSummaryItem[];
  tenantName: string;
  tenantLogoUrl?: string | undefined;
  dashboardUrl?: string | undefined;
}

export const StaffRotaSummaryEmail: FC<StaffRotaSummaryEmailProps> = ({
  staffName,
  periodLabel,
  shifts = [],
  tenantName,
  tenantLogoUrl,
  dashboardUrl = "https://app.yourdomain.com/dashboard",
}) => {
  return (
    <EmailLayout
      previewText={`Your Published Duty Roster — ${periodLabel}`}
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
        Published Duty Roster
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 20px",
          lineHeight: "22px",
        }}
      >
        Hello <strong style={{ color: "#111827" }}>{staffName}</strong>, your clinical duty roster for{" "}
        <strong style={{ color: "#111827" }}>{periodLabel}</strong> has been published by the administration at{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong>.
      </Text>

      {/* Shifts Table */}
      <Section
        style={{
          background: "#F9FAFB",
          border: "1px solid #E5E7EB",
          borderRadius: "12px",
          padding: "16px 20px",
          marginBottom: "24px",
        }}
      >
        <Text
          style={{
            fontSize: "12px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#6B7280",
            margin: "0 0 12px",
          }}
        >
          Your Scheduled Shifts ({shifts.length})
        </Text>

        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
          <thead>
            <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
              <th
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#9CA3AF",
                  textAlign: "left",
                  paddingBottom: "8px",
                }}
              >
                Date
              </th>
              <th
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#9CA3AF",
                  textAlign: "left",
                  paddingBottom: "8px",
                }}
              >
                Shift
              </th>
              <th
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#9CA3AF",
                  textAlign: "left",
                  paddingBottom: "8px",
                }}
              >
                Hours
              </th>
              <th
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#9CA3AF",
                  textAlign: "left",
                  paddingBottom: "8px",
                }}
              >
                Ward / Location
              </th>
            </tr>
          </thead>
          <tbody>
            {shifts.map((s, idx) => (
              <tr
                key={idx}
                style={{
                  borderTop: idx > 0 ? "1px solid #F3F4F6" : "none",
                }}
              >
                <td
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#111827",
                    padding: "8px 0",
                  }}
                >
                  {s.shiftDate}
                </td>
                <td
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color:
                      s.shiftType === "MORNING"
                        ? "#D97706"
                        : s.shiftType === "AFTERNOON"
                        ? "#2563EB"
                        : s.shiftType === "NIGHT"
                        ? "#7C3AED"
                        : "#059669",
                    padding: "8px 0",
                  }}
                >
                  {s.shiftType}
                </td>
                <td
                  style={{
                    fontSize: "12px",
                    color: "#4B5563",
                    padding: "8px 0",
                  }}
                >
                  {s.startTime} - {s.endTime}
                </td>
                <td
                  style={{
                    fontSize: "12px",
                    color: "#374151",
                    padding: "8px 0",
                  }}
                >
                  {s.wardOrLocation}
                </td>
              </tr>
            ))}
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
          View Full Rota on Dashboard
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "0 0 16px" }} />

      <Text
        style={{
          fontSize: "11px",
          color: "#9CA3AF",
          lineHeight: "16px",
          margin: 0,
        }}
      >
        Please check your roster regularly for any administrative updates or shift swap confirmations.
      </Text>
    </EmailLayout>
  );
};

export default StaffRotaSummaryEmail;
