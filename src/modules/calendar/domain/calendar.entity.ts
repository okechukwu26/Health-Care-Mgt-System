// src/modules/calendar/domain/calendar.entity.ts
// Pure domain: types, rules and calculations. No Prisma, no Express.

// ───────────────────────── Core types ─────────────────────────

export type CalendarScope = "TENANT" | "STAFF" | "PATIENT";
export type CalendarEventKind = "APPOINTMENT";

/** Opaque handle for a unit of work. The infrastructure layer knows what it really is. */
export type TxContext = unknown;

export const calendarScopeKey = {
  tenant: (tenantId: string) => `tenant:${tenantId}`,
  staff: (tenantId: string, userId: string) => `staff:${tenantId}:${userId}`,
  patient: (tenantId: string, patientId: string) =>
    `patient:${tenantId}:${patientId}`,
};

export const SHIFT_DEFAULT_COLOR = "#3B82F6";
export const EVENT_COLOR = "#8B5CF6";
export const leaveStatusColor = (status: string) =>
  status === "APPROVED" ? "#10B981" : status === "REJECTED" ? "#EF4444" : "#F59E0B";

export interface EnsureCalendarInput {
  tenantId: string;
  type: CalendarScope;
  scopeKey: string;
  name: string;
  userId?: string | undefined;
  patientId?: string | undefined;
}

export interface NamedRef {
  id: string;
  name: string;
}

export interface PersonRef {
  firstName: string;
  lastName: string;
  email?: string | undefined;
}

export const personName = (p: PersonRef | null | undefined, fallback = "Staff") =>
  p ? `${p.firstName} ${p.lastName}`.trim() : fallback;

// ───────────────────────── Read-model records ─────────────────────────

export interface AttendanceRecord {
  id: string;
  status: string;
  clockInTime: Date | null;
  clockOutTime: Date | null;
  totalSeconds?: number | null;
  totalBreakSeconds?: number | null;
  eodReports?: { id: string; reviewStatus: string }[] | null;
}

export interface ShiftRecord {
  id: string;
  userId: string;
  membershipId: string;
  shiftType: string;
  status: string;
  shiftDate: Date;
  startsAt: Date;
  endsAt: Date;
  role: string | null;
  wardOrLocation: string | null;
  departmentId: string | null;
  locationId: string | null;
  isExtraShift: boolean;
  isOpen: boolean;
  shiftTemplate: { name: string; color: string | null } | null;
  department: NamedRef | null;
  location: NamedRef | null;
  user?: PersonRef | null;
  attendance: AttendanceRecord | null;
}

export interface LeaveRecord {
  id: string;
  userId: string;
  membershipId: string;
  leaveType: string;
  status: string;
  startDate: Date;
  endDate: Date;
  daysCount: number;
  reason: string | null;
  reviewNote: string | null;
  departmentId: string | null;
  locationId: string | null;
  department: NamedRef | null;
  location: NamedRef | null;
  user?: PersonRef | null;
  reviewedBy?: PersonRef | null;
}

export interface CalendarEventRecord {
  id: string;
  title: string;
  eventType: string;
  description: string | null;
  startsAt: Date;
  endsAt: Date;
  durationMinutes: number | null;
  locationName: string | null;
  departmentName: string | null;
  location?: { name: string } | null;
  department?: { name: string } | null;
}

/** A calendar event that has not been persisted yet. */
export interface CalendarEventDraft {
  tenantId: string;
  calendarId: string;
  appointmentId: string;
  patientId: string;
  userId: string;
  locationId: string;
  departmentId: string | null;
  title: string;
  description: string;
  eventType: CalendarEventKind;
  startsAt: Date;
  endsAt: Date;
  durationMinutes: number;
  locationName: string;
  departmentName: string | null;
}

// ───────────────────────── Date range ─────────────────────────

export interface DateRange {
  start: Date;
  end: Date;
}

export class InvalidDateRangeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidDateRangeError"; // map to HTTP 400 in your error handler
  }
}

export const MAX_RANGE_DAYS = 100;
const DAY_MS = 86_400_000;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

function parseEdge(raw: string, edge: "start" | "end"): Date {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) {
    throw new InvalidDateRangeError(`Invalid ${edge}Date: "${raw}"`);
  }
  // "2026-10-31" as an end date means "through the end of Oct 31", not midnight at its start
  if (edge === "end" && DATE_ONLY.test(raw)) d.setUTCHours(23, 59, 59, 999);
  return d;
}

export function parseDateRange(
  startRaw: string | undefined,
  endRaw: string | undefined,
  defaults: DateRange,
): DateRange {
  const start = startRaw ? parseEdge(startRaw, "start") : defaults.start;
  const end = endRaw ? parseEdge(endRaw, "end") : defaults.end;

  if (end < start) {
    throw new InvalidDateRangeError("endDate must be on or after startDate");
  }
  if ((end.getTime() - start.getTime()) / DAY_MS > MAX_RANGE_DAYS) {
    throw new InvalidDateRangeError(`Date range cannot exceed ${MAX_RANGE_DAYS} days`);
  }
  return { start, end };
}

/** Previous month through next month. */
export const defaultMemberRange = (now = new Date()): DateRange => ({
  start: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)),
  end: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 2, 0, 23, 59, 59, 999)),
});

/** Current month. */
export const defaultFacilityRange = (now = new Date()): DateRange => ({
  start: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)),
  end: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999)),
});

// ───────────────────────── Appointment projection ─────────────────────────
// An appointment is projected onto three calendars (patient, clinician, facility).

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

export interface ProjectionCalendarIds {
  tenant: string;
  staff: string;
  patient: string;
}

// avoids "Dr. Dr. Kelechi Okafor" when the stored name already carries the title
const doctorLabel = (name: string) =>
  /^dr\.?\s/i.test(name.trim()) ? name.trim() : `Dr. ${name.trim()}`;

const describe = (
  label: string,
  where: string,
  extras: { reason?: string | undefined; notes?: string | undefined },
) =>
  [
    `${label}: ${where}`,
    extras.reason && `Reason: ${extras.reason}`,
    extras.notes && `Notes: ${extras.notes}`,
  ]
    .filter(Boolean)
    .join("\n");

export function buildAppointmentEventDrafts(
  input: CreateAppointmentCalendarEntriesInput,
  calendarIds: ProjectionCalendarIds,
): { patient: CalendarEventDraft; staff: CalendarEventDraft; tenant: CalendarEventDraft } {
  const where = input.departmentName
    ? `${input.locationName} • ${input.departmentName}`
    : input.locationName;
  const doctor = doctorLabel(input.clinicianName);

  const base = {
    tenantId: input.tenantId,
    appointmentId: input.appointmentId,
    patientId: input.patientId,
    userId: input.clinicianId,
    locationId: input.locationId,
    departmentId: input.departmentId ?? null,
    eventType: "APPOINTMENT" as const,
    startsAt: input.scheduledAt,
    endsAt: input.endsAt,
    durationMinutes: input.durationMinutes,
    locationName: input.locationName,
    departmentName: input.departmentName ?? null,
  };

  return {
    patient: {
      ...base,
      calendarId: calendarIds.patient,
      title: `Consultation with ${doctor}`,
      description: describe("Facility", where, input),
    },
    staff: {
      ...base,
      calendarId: calendarIds.staff,
      title: `Appointment: ${input.patientName}${input.patientMrn ? ` (${input.patientMrn})` : ""}`,
      description: describe("Location", where, input),
    },
    tenant: {
      ...base,
      calendarId: calendarIds.tenant,
      title: `Appointment: ${input.patientName} & ${doctor}`,
      // facility-wide view: no clinical notes
      description: describe("Location", where, { reason: input.reason }),
    },
  };
}

// ───────────────────────── Summaries ─────────────────────────

export function summarizeMemberCalendar(
  shifts: Pick<ShiftRecord, "status">[],
  leaves: Pick<LeaveRecord, "status" | "daysCount">[],
) {
  const daysWith = (status: string) =>
    leaves.filter((l) => l.status === status).reduce((sum, l) => sum + l.daysCount, 0);

  return {
    totalShifts: shifts.length,
    scheduledShifts: shifts.filter((s) => s.status === "SCHEDULED").length,
    completedShifts: shifts.filter((s) => s.status === "COMPLETED").length,
    leaveRequestsCount: leaves.length,
    approvedLeaveDays: daysWith("APPROVED"),
    pendingLeaveDays: daysWith("PENDING"),
  };
}

export function summarizeFacilityCalendar(
  shifts: unknown[],
  leaves: Pick<LeaveRecord, "status" | "startDate" | "endDate">[],
  events: Pick<CalendarEventRecord, "id">[],
  now: Date,
) {
  return {
    totalShifts: shifts.length,
    totalLeaves: leaves.length,
    // genuinely "now": approved leave whose window includes the current moment
    activeLeavesNow: leaves.filter(
      (l) => l.status === "APPROVED" && l.startDate <= now && l.endDate >= now,
    ).length,
    totalEvents: events.length,
  };
}