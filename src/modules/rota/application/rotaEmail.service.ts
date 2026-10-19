// src/modules/rota/application/rotaEmail.service.ts
import React from "react";
import { configs } from "../../../config/app.config";
import { sendMail } from "../../../shared/kernel/mailer";
import {
  StaffShiftEmail,
  StaffShiftEmailProps,
} from "../../../notification/emails/StaffShiftEmail";
import {
  StaffRotaSummaryEmail,
  ShiftSummaryItem,
  StaffRotaSummaryEmailProps,
} from "../../../notification/emails/StaffRotaSummaryEmail";
import {
  ShiftSwappedEmail,
  ShiftSwappedEmailProps,
} from "../../../notification/emails/ShiftSwappedEmail";
import { ShiftProps } from "../../shift/domain/shift.entity";
import { EmailSendError } from "../domain/emailSendError";

export class RotaEmailService {
  /**
   * Sends an email notification to a staff member for an individually scheduled or updated shift.
   */
  async sendShiftAssignedEmail(input: {
    shift: ShiftProps;
    staffEmail: string;
    staffName: string;
    tenantName: string;
    tenantLogoUrl?: string | undefined;
  }): Promise<void> {
    try {
      const { shift, staffEmail, staffName, tenantName, tenantLogoUrl } = input;
      if (!staffEmail) return;

      const shiftDateFormatted =
        typeof shift.shiftDate === "string"
          ? shift.shiftDate
          : shift.shiftDate.toISOString().slice(0, 10);

      const emailProps: StaffShiftEmailProps = {
        staffName,
        shiftType: shift.shiftType,
        shiftDate: shiftDateFormatted,
        startTime:
          shift.startTime || shift.startsAt.toISOString().slice(11, 16),
        endTime: shift.endTime || shift.endsAt.toISOString().slice(11, 16),
        wardOrLocation: shift.wardOrLocation || "Clinical Facility",
        departmentName: shift.departmentName || undefined,
        role: shift.role || undefined,
        notes: shift.notes || undefined,
        tenantName,
        tenantLogoUrl: tenantLogoUrl || undefined,
        dashboardUrl: `${configs.APP_URL || "https://app.vitalcore.io"}/dashboard`,
      };

      const result = await sendMail({
        from: configs.FROM,
        to: staffEmail,
        subject: `[VitalCore] Duty Shift Scheduled: ${shift.shiftType} on ${shiftDateFormatted}`,
        react: React.createElement(StaffShiftEmail, emailProps),
      });

      if (result.error) {
        console.error(
          `[rota-email] failed to send shift email to ${staffEmail}:`,
          result.error,
        );
      }
    } catch (err) {
      console.error(`[rota-email] error sending shift email:`, err);
    }
  }

  /**
   * Sends a published duty roster summary email to a staff member with all their shifts for the period.
   */
  async sendRotaSummaryEmail(input: {
    staffEmail: string;
    staffName: string;
    periodLabel: string;
    shifts: ShiftProps[];
    tenantName: string;
    tenantLogoUrl?: string | undefined;
  }): Promise<string | undefined> {
    try {
      const {
        staffEmail,
        staffName,
        periodLabel,
        shifts,
        tenantName,
        tenantLogoUrl,
      } = input;
      if (!staffEmail || shifts.length === 0) {
        throw new EmailSendError("Missing recipient or shifts", 400);
      }

      const summaryShifts: ShiftSummaryItem[] = shifts.map((s) => ({
        shiftDate:
          typeof s.shiftDate === "string"
            ? s.shiftDate
            : s.shiftDate.toISOString().slice(0, 10),
        shiftType: s.shiftType,
        startTime: s.startTime || s.startsAt.toISOString().slice(11, 16),
        endTime: s.endTime || s.endsAt.toISOString().slice(11, 16),
        wardOrLocation: s.wardOrLocation || "Clinical Facility",
        departmentName: s.departmentName || undefined,
      }));

      const emailProps: StaffRotaSummaryEmailProps = {
        staffName,
        periodLabel,
        shifts: summaryShifts,
        tenantName,
        tenantLogoUrl: tenantLogoUrl || undefined,
        dashboardUrl: `${configs.APP_URL || "https://app.vitalcore.io"}/dashboard`,
      };

      const result = await sendMail({
        from: configs.FROM,
        to: staffEmail,
        subject: `[VitalCore] Published Duty Roster (${periodLabel}) - ${tenantName}`,
        react: React.createElement(StaffRotaSummaryEmail, emailProps),
      });

      if (result.error) {
        throw new EmailSendError(
          result.error.message ?? "Email provider rejected the message",
          (result.error as { statusCode?: number }).statusCode,
        );
      }
      return result.messageId;
    } catch (err) {
      console.error(`[rota-email] error sending rota summary:`, err);
    }
  }

  /**
   * Sends notifications to both parties when a shift swap is accepted and confirmed.
   */
  async sendShiftSwappedEmails(input: {
    shift: ShiftProps;
    requesterName: string;
    requesterEmail: string;
    targetName: string;
    targetEmail: string;
    tenantName: string;
    tenantLogoUrl?: string | undefined;
  }): Promise<void> {
    try {
      const {
        shift,
        requesterName,
        requesterEmail,
        targetName,
        targetEmail,
        tenantName,
        tenantLogoUrl,
      } = input;

      const shiftDateFormatted =
        typeof shift.shiftDate === "string"
          ? shift.shiftDate
          : shift.shiftDate.toISOString().slice(0, 10);

      const startTime =
        shift.startTime || shift.startsAt.toISOString().slice(11, 16);
      const endTime =
        shift.endTime || shift.endsAt.toISOString().slice(11, 16);

      const dashboardUrl = `${configs.APP_URL || "https://app.vitalcore.io"}/dashboard`;

      // 1. Send to Requester (telling them their shift was swapped to colleague)
      if (requesterEmail) {
        const requesterProps: ShiftSwappedEmailProps = {
          recipientName: requesterName,
          roleType: "REQUESTER",
          otherPartyName: targetName,
          shiftType: shift.shiftType,
          shiftDate: shiftDateFormatted,
          startTime,
          endTime,
          wardOrLocation: shift.wardOrLocation || "Clinical Facility",
          departmentName: shift.departmentName || undefined,
          role: shift.role || undefined,
          notes: shift.notes || undefined,
          tenantName,
          tenantLogoUrl: tenantLogoUrl || undefined,
          dashboardUrl,
        };

        const res1 = await sendMail({
          from: configs.FROM,
          to: requesterEmail,
          subject: `[VitalCore] Shift Swapped Successfully: ${shift.shiftType} on ${shiftDateFormatted}`,
          react: React.createElement(ShiftSwappedEmail, requesterProps),
        });

        if (res1.error) {
          console.error(
            `[rota-email] failed to send swap email to requester ${requesterEmail}:`,
            res1.error,
          );
        }
      }

      // 2. Send to Target colleague (telling them a shift was swapped to them)
      if (targetEmail) {
        const targetProps: ShiftSwappedEmailProps = {
          recipientName: targetName,
          roleType: "TARGET",
          otherPartyName: requesterName,
          shiftType: shift.shiftType,
          shiftDate: shiftDateFormatted,
          startTime,
          endTime,
          wardOrLocation: shift.wardOrLocation || "Clinical Facility",
          departmentName: shift.departmentName || undefined,
          role: shift.role || undefined,
          notes: shift.notes || undefined,
          tenantName,
          tenantLogoUrl: tenantLogoUrl || undefined,
          dashboardUrl,
        };

        const res2 = await sendMail({
          from: configs.FROM,
          to: targetEmail,
          subject: `[VitalCore] Shift Swapped to You: ${shift.shiftType} on ${shiftDateFormatted}`,
          react: React.createElement(ShiftSwappedEmail, targetProps),
        });

        if (res2.error) {
          console.error(
            `[rota-email] failed to send swap email to target ${targetEmail}:`,
            res2.error,
          );
        }
      }
    } catch (err) {
      console.error(`[rota-email] error sending shift swap emails:`, err);
    }
  }
}
