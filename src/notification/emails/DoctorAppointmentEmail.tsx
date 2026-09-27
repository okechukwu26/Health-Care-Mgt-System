// src/notification/emails/DoctorAppointmentEmail.tsx
import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface DoctorAppointmentEmailProps {
  doctorName: string;
  patientName: string;
  patientMrn: string;
  patientPhone?: string;
  scheduledAt: string;
  durationMinutes: number;
  locationName: string;
  departmentName?: string;
  reason?: string;
  notes?: string;
  tenantName: string;
  dashboardUrl?: string;
}

export const DoctorAppointmentEmail: FC<DoctorAppointmentEmailProps> = ({
  doctorName,
  patientName,
  patientMrn,
  patientPhone,
  scheduledAt,
  durationMinutes,
  locationName,
  departmentName,
  reason,
  notes,
  tenantName,
  dashboardUrl = "https://app.yourdomain.com/dashboard",
}) => {
  return (
    <EmailLayout
      previewText={`New Appointment Scheduled with ${patientName} (${patientMrn})`}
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
        New Patient Consultation Assigned
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 24px",
          lineHeight: "22px",
        }}
      >
        Hello Dr. {doctorName}, an outpatient appointment has been scheduled and
        assigned to your clinical schedule at{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong>.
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
          <tr>
            <td
              style={{
                fontSize: "12px",
                color: "#6B7280",
                paddingBottom: "10px",
                width: "110px",
              }}
            >
              Patient
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              {patientName} (MRN: {patientMrn})
            </td>
          </tr>
          {patientPhone && (
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "10px",
                }}
              >
                Phone
              </td>
              <td
                style={{
                  fontSize: "13px",
                  color: "#374151",
                  paddingBottom: "10px",
                }}
              >
                {patientPhone}
              </td>
            </tr>
          )}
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
              Location
            </td>
            <td
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#111827",
                paddingBottom: "10px",
              }}
            >
              {locationName} {departmentName ? `• ${departmentName}` : ""}
            </td>
          </tr>
          {reason && (
            <tr>
              <td
                style={{
                  fontSize: "12px",
                  color: "#6B7280",
                  paddingBottom: "4px",
                }}
              >
                Chief Complaint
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

      {/* CTA to Dashboard */}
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
          Open Clinical Dashboard
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "0 0 16px" }} />

      {notes && (
        <Text
          style={{
            fontSize: "12px",
            color: "#6B7280",
            margin: "0 0 4px",
            lineHeight: "18px",
          }}
        >
          📝 Clinical Notes: {notes}
        </Text>
      )}
    </EmailLayout>
  );
};

export default DoctorAppointmentEmail;
