import React from "react";
import { eventBus } from "../shared/kernel/eventBus";
import { sendMail } from "../shared/kernel/mailer";
import { db } from "../shared/kernel/prisma";
import { PatientAppointmentEmail } from "./emails/PatientAppointmentEmail";
import { DoctorAppointmentEmail } from "./emails/DoctorAppointmentEmail";
import { calendarService } from "../modules/calendar/calendar.service";

export function registerAppointmentNotificationListener(): void {
  eventBus.on("appointment.changed", async (payload) => {
    try {
      const prisma = db();

      // Fetch appointment details with related entities
      const appointment = await prisma.appointment.findUnique({
        where: { id: payload.appointmentId },
        include: {
          patient: {
            include: {
              patientAccount: true,
            },
          },
          clinician: true,
          location: true,
          department: true,
          tenant: true,
          changeRequests: {
            where: { status: "PENDING" },
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
      });

      if (!appointment) return;

      const tenantName = appointment.tenant.name || "VitalCore Healthcare";
      const patient = appointment.patient;
      const clinician = appointment.clinician;
      const location = appointment.location;
      const department = appointment.department;

      const patientName = `${patient.firstName} ${patient.lastName}`.trim();
      const doctorName = clinician
        ? `${clinician.firstName} ${clinician.lastName}`.trim()
        : "Attending Specialist";

      const scheduledDate = new Date(appointment.scheduledAt);
      const proposedChange = appointment.changeRequests[0];
      const notificationDate =
        payload.action === "CHANGE_REQUESTED" && proposedChange
          ? proposedChange.proposedAt
          : scheduledDate;
      const notificationDuration =
        payload.action === "CHANGE_REQUESTED" && proposedChange
          ? proposedChange.durationMinutes
          : appointment.durationMinutes;
      const formattedDate = notificationDate.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      const formattedTime = notificationDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const scheduledDateTimeText = `${formattedDate} at ${formattedTime}`;

      if (payload.action === "CANCELLED") {
        await calendarService.removeAppointmentCalendarEntries(appointment.id);
      } else if (appointment.clinician) {
        await calendarService.replaceAppointmentCalendarEntries({
          tenantId: appointment.tenantId,
          appointmentId: appointment.id,
          patientId: patient.id,
          patientName,
          patientMrn: patient.medicalRecordNo,
          clinicianId: appointment.clinician.id,
          clinicianName: doctorName,
          locationId: location.id,
          locationName: location.name,
          departmentId: department?.id,
          departmentName: department?.name,
          scheduledAt: scheduledDate,
          endsAt: new Date(scheduledDate.getTime() + appointment.durationMinutes * 60_000),
          durationMinutes: appointment.durationMinutes,
          reason: appointment.reason ?? undefined,
          notes: appointment.notes ?? undefined,
        });
      }

      const subjectPrefix: Record<typeof payload.action, string> = {
        BOOKED: "Appointment scheduled",
        RESCHEDULED: "Appointment rescheduled",
        CANCELLED: "Appointment cancelled",
        CHANGE_REQUESTED: "Appointment response required",
        CHANGE_ACCEPTED: "Appointment reschedule accepted",
        CHANGE_REJECTED: "Appointment reschedule declined",
      };

      // 1. Send Patient Confirmation Email if email is available
      const patientEmail = patient.email || patient.patientAccount?.email;

      if (patientEmail) {
        const patientResult = await sendMail({
          to: patientEmail,
          subject: `${subjectPrefix[payload.action]} - ${tenantName}`,
          react: (
            <PatientAppointmentEmail
              patientName={patientName}
              doctorName={doctorName}
              scheduledAt={scheduledDateTimeText}
              durationMinutes={notificationDuration}
              locationName={location.name}
              departmentName={department?.name!}
              reason={appointment?.reason!}
              notes={appointment.notes!}
              tenantName={tenantName}
            />
          ),
        });

        if (patientResult.error) {
          console.error(
            `[appointment notification] Failed to send email to patient ${patientEmail}:`,
            patientResult.error,
          );
        } else {
          console.log(
            `[appointment notification] Confirmation email sent to patient: ${patientEmail}`,
          );
        }
      }

      // 2. Send Doctor / Specialist Notification Email
      if (clinician?.email) {
        const doctorResult = await sendMail({
          to: clinician.email,
          subject: `${subjectPrefix[payload.action]}: ${patientName} (${patient.medicalRecordNo})`,
          react: (
            <DoctorAppointmentEmail
              doctorName={doctorName}
              patientName={patientName}
              patientMrn={patient.medicalRecordNo}
              patientPhone={patient?.phone!}
              scheduledAt={scheduledDateTimeText}
              durationMinutes={notificationDuration}
              locationName={location.name!}
              departmentName={department?.name!}
              reason={appointment?.reason!}
              notes={appointment?.notes!}
              tenantName={tenantName}
            />
          ),
        });

        if (doctorResult.error) {
          console.error(
            `[appointment notification] Failed to send email to doctor ${clinician.email}:`,
            doctorResult.error,
          );
        } else {
          console.log(
            `[appointment notification] Alert email sent to doctor: ${clinician.email}`,
          );
        }
      }
    } catch (err) {
      console.error("[appointment notification] Event listener error:", err);
    }
  });
}
