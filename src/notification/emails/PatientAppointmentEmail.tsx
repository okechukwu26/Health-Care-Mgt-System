// src/notification/emails/PatientAppointmentEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface PatientAppointmentEmailProps {
  patientName: string;
  doctorName: string;
  scheduledAt: string;
  durationMinutes: number;
  locationName: string;
  departmentName?: string;
  reason?: string;
  notes?: string;
  tenantName: string;
  portalUrl?: string;
}

export const PatientAppointmentEmail: FC<PatientAppointmentEmailProps> = ({
  patientName,
  doctorName,
  scheduledAt,
  durationMinutes,
  locationName,
  departmentName,
  reason,
  notes,
  tenantName,
  portalUrl = "https://app.yourdomain.com/login?tab=patient",
}) => {
  return (
    <EmailLayout
      previewText={`Your appointment with Dr. ${doctorName} is confirmed`}
      tenantName={tenantName}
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
        Appointment Confirmed
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 24px",
          lineHeight: "22px",
        }}
      >
        Dear {patientName}, your appointment at{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong> has been
        successfully booked. Here are your consultation details:
      </Text>

      {/* Appointment Summary Box */}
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
          <tr>
            <td
              style={{
                fontSize: "12px",
                color: "#6B7280",
                paddingBottom: "10px",
                width: "110px",
              }}
            >
              Physician
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              Dr. {doctorName}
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
              Date & Time
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              {scheduledAt} ({durationMinutes} mins)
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
              Facility Location
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              {locationName}
            </td>
          </tr>
          {departmentName && (
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                }}
              >
                Department
              </td>
              <td
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  paddingBottom: "10px",
                }}
              >
                {departmentName}
              </td>
            </tr>
          )}
          {reason && (
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "4px",
                }}
              >
                Reason for Visit
              </td>
              <td
                style={{
                  fontSize: "13px",
                  color: "#374151",
                  paddingBottom: "4px",
                }}
              >
                {reason}
              </td>
            </tr>
          )}
        </table>
      </Section>

      {/* CTA to Portal */}
      <Section style={{ textAlign: "center", marginBottom: "24px" }}>
        <Button
          href={portalUrl}
          style={{
            background: "#0284C7",
            color: "#ffffff",
            padding: "12px 28px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          View in Patient Portal
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "0 0 16px" }} />

      <Text
        style={{
          fontSize: "12px",
          color: "#9CA3AF",
          margin: "0 0 4px",
          lineHeight: "18px",
        }}
      >
        💡 Please arrive 10-15 minutes prior to your scheduled consultation time for vital signs check-in.
      </Text>
      {notes && (
        <Text
          style={{
            fontSize: "12px",
            color: "#9CA3AF",
            margin: "0 0 4px",
            lineHeight: "18px",
          }}
        >
          📝 Notes: {notes}
        </Text>
      )}
    </EmailLayout>
  );
};

export default PatientAppointmentEmail;
