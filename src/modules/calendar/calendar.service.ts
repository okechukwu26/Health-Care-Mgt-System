import { db } from "../../shared/kernel/prisma";
import { Prisma } from "../../generated/prisma/client";
import { CalendarType, CalendarEventType } from "../../generated/prisma/enums";

export interface CreateAppointmentCalendarEntriesInput {
  tenantId: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  patientMrn?: string;
  clinicianId: string;
  clinicianName: string;
  locationId: string;
  locationName: string;
  departmentId?: string | undefined;
  departmentName?: string | undefined;
  scheduledAt: Date;
  endsAt: Date;
  durationMinutes: number;
  reason?: string | undefined;
  notes?: string | undefined;
}

export class CalendarService {
  /**
   * Find or create the facility-wide calendar for a tenant.
   */
  async ensureTenantCalendar(
    tenantId: string,
    tenantName?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();
    const scopeKey = `tenant:${tenantId}`;

    let calendar = await client.calendar.findUnique({
      where: { scopeKey },
    });

    if (!calendar) {
      calendar = await client.calendar.create({
        data: {
          tenantId,
          type: CalendarType.TENANT,
          scopeKey,
          name: tenantName
            ? `${tenantName} Facility Calendar`
            : "Facility General Calendar",
        },
      });
    }

    return calendar;
  }

  /**
   * Find or create the personal duty calendar for a staff member in a tenant.
   */
  async ensureStaffCalendar(
    tenantId: string,
    userId: string,
    staffName?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();
    const scopeKey = `staff:${tenantId}:${userId}`;

    let calendar = await client.calendar.findUnique({
      where: { scopeKey },
    });

    if (!calendar) {
      calendar = await client.calendar.create({
        data: {
          tenantId,
          userId,
          type: CalendarType.STAFF,
          scopeKey,
          name: staffName
            ? `${staffName} Duty Calendar`
            : "Staff Duty Calendar",
        },
      });
    }

    return calendar;
  }

  /**
   * Find or create the personal appointment calendar for a patient in a tenant.
   */
  async ensurePatientCalendar(
    tenantId: string,
    patientId: string,
    patientName?: string,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();
    const scopeKey = `patient:${tenantId}:${patientId}`;

    let calendar = await client.calendar.findUnique({
      where: { scopeKey },
    });

    if (!calendar) {
      calendar = await client.calendar.create({
        data: {
          tenantId,
          patientId,
          type: CalendarType.PATIENT,
          scopeKey,
          name: patientName
            ? `${patientName} Appointments Calendar`
            : "Patient Appointments Calendar",
        },
      });
    }

    return calendar;
  }

  /**
   * Creates synchronized calendar entries across Patient, Clinician, and Tenant calendars for an appointment.
   */
  async createAppointmentCalendarEntries(
    input: CreateAppointmentCalendarEntriesInput,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();

    // 1. Ensure all 3 calendars exist
    const [tenantCalendar, staffCalendar, patientCalendar] = await Promise.all([
      this.ensureTenantCalendar(input.tenantId, undefined, client),
      this.ensureStaffCalendar(
        input.tenantId,
        input.clinicianId,
        input.clinicianName,
        client,
      ),
      this.ensurePatientCalendar(
        input.tenantId,
        input.patientId,
        input.patientName,
        client,
      ),
    ]);

    const locDeptText = input.departmentName
      ? `${input.locationName} • ${input.departmentName}`
      : input.locationName;

    // 2. Patient Calendar Entry
    const patientEvent = await client.calendarEvent.create({
      data: {
        tenantId: input.tenantId,
        calendarId: patientCalendar.id,
        appointmentId: input.appointmentId,
        patientId: input.patientId,
        userId: input.clinicianId,
        locationId: input.locationId,
        departmentId: input.departmentId || null,
        title: `Consultation with Dr. ${input.clinicianName}`,
        description: `Facility: ${locDeptText}${
          input.reason ? `\nReason: ${input.reason}` : ""
        }${input.notes ? `\nNotes: ${input.notes}` : ""}`,
        eventType: CalendarEventType.APPOINTMENT,
        startsAt: input.scheduledAt,
        endsAt: input.endsAt,
        durationMinutes: input.durationMinutes,
        locationName: input.locationName,
        departmentName: input.departmentName || null,
      },
    });

    // 3. Staff / Doctor Calendar Entry
    const staffEvent = await client.calendarEvent.create({
      data: {
        tenantId: input.tenantId,
        calendarId: staffCalendar.id,
        appointmentId: input.appointmentId,
        patientId: input.patientId,
        userId: input.clinicianId,
        locationId: input.locationId,
        departmentId: input.departmentId || null,
        title: `Appointment: ${input.patientName}${
          input.patientMrn ? ` (${input.patientMrn})` : ""
        }`,
        description: `Location: ${locDeptText}${
          input.reason ? `\nReason: ${input.reason}` : ""
        }${input.notes ? `\nNotes: ${input.notes}` : ""}`,
        eventType: CalendarEventType.APPOINTMENT,
        startsAt: input.scheduledAt,
        endsAt: input.endsAt,
        durationMinutes: input.durationMinutes,
        locationName: input.locationName,
        departmentName: input.departmentName || null,
      },
    });

    // 4. Tenant Facility Calendar Entry
    const tenantEvent = await client.calendarEvent.create({
      data: {
        tenantId: input.tenantId,
        calendarId: tenantCalendar.id,
        appointmentId: input.appointmentId,
        patientId: input.patientId,
        userId: input.clinicianId,
        locationId: input.locationId,
        departmentId: input.departmentId || null,
        title: `Appointment: ${input.patientName} & Dr. ${input.clinicianName}`,
        description: `Location: ${locDeptText}${
          input.reason ? `\nReason: ${input.reason}` : ""
        }`,
        eventType: CalendarEventType.APPOINTMENT,
        startsAt: input.scheduledAt,
        endsAt: input.endsAt,
        durationMinutes: input.durationMinutes,
        locationName: input.locationName,
        departmentName: input.departmentName || null,
      },
    });

    return { patientEvent, staffEvent, tenantEvent };
  }

  /**
   * Calendar events are projections of the appointment record. Replacing the
   * three projections keeps a reschedule from leaving an old time behind.
   */
  async replaceAppointmentCalendarEntries(
    input: CreateAppointmentCalendarEntriesInput,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();
    await client.calendarEvent.deleteMany({
      where: { appointmentId: input.appointmentId },
    });
    return this.createAppointmentCalendarEntries(input, client);
  }

  async removeAppointmentCalendarEntries(
    appointmentId: string,
    tx?: Prisma.TransactionClient,
  ) {
    const client = tx || db();
    await client.calendarEvent.deleteMany({ where: { appointmentId } });
  }
}

export const calendarService = new CalendarService();
