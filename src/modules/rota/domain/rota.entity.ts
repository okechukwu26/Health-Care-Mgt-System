// src/modules/rota/domain/rota.entity.ts

export type ShiftType = "MORNING" | "AFTERNOON" | "NIGHT" | "ON_CALL";

export type ShiftStatus =
  | "SCHEDULED"
  | "CONFIRMED"
  | "SWAP_REQUESTED"
  | "COMPLETED"
  | "ABSENT"
  | "SWAPPED"
  | "CANCELLED";

export type CalendarType = "TENANT" | "STAFF" | "PATIENT";

export type AttendanceStatus =
  | "CLOCKED_IN"
  | "CLOCKED_OUT"
  | "AUTO_CLOCKED_OUT"
  | "LATE"
  | "EARLY_DEPARTURE"
  | "MISSED";

export type AttendanceClockMethod =
  | "WEB"
  | "MOBILE"
  | "SYSTEM_AUTO"
  | "MANUAL"
  | "QR_CODE";

export type IncidentSeverity = "NONE" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface ShiftTemplateProps {
  id: string;
  tenantId: string;
  name: string;
  shiftType: ShiftType;
  startTime: string; // "08:00" - time specific
  endTime: string;   // "16:00" - time specific
  color?: string | undefined;
  departmentId?: string | null | undefined;
  departmentName?: string | undefined;
  locationId?: string | null | undefined;
  locationName?: string | undefined;
  description?: string | null | undefined;
  isActive: boolean;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface ShiftProps {
  id: string;
  tenantId: string;
  tenantCalendarId: string;
  staffCalendarId: string;
  shiftTemplateId?: string | null | undefined;
  shiftTemplateName?: string | undefined;
  shiftColor?: string | undefined;
  userId: string;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  assignedById?: string | null | undefined;
  swappedFromUserId?: string | null | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;

  shiftType: ShiftType;
  status: ShiftStatus;

  isExtraShift?: boolean | undefined;
  isOpen?: boolean | undefined;
  claimedAt?: Date | null | undefined;

  shiftDate: Date | string;
  startTime: string;
  endTime: string;
  startsAt: Date;
  endsAt: Date;

  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;

  // Joined display properties
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  assignedByName?: string | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface ShiftAttendanceProps {
  id: string;
  tenantId: string;
  shiftId?: string | null | undefined;
  userId: string;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  shiftTemplateId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;

  clockInTime: Date;
  clockOutTime?: Date | null | undefined;
  clockInMethod: AttendanceClockMethod;
  clockOutMethod?: AttendanceClockMethod | null | undefined;
  status: AttendanceStatus;

  isExtraShift: boolean;
  shiftDate: Date | string;
  totalMinutes?: number | null | undefined;
  overtimeMinutes?: number | null | undefined;
  breakStartedAt?: Date | null | undefined;
  totalBreakMinutes?: number | undefined;

  notes?: string | null | undefined;
  ipAddress?: string | null | undefined;
  deviceInfo?: string | null | undefined;

  // Joined display properties
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  shiftTemplateName?: string | undefined;
  shiftType?: ShiftType | undefined;
  shiftStartsAt?: Date | undefined;
  shiftEndsAt?: Date | undefined;
  eodReport?: ShiftEodReportProps | null | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface ShiftEodReportProps {
  id: string;
  tenantId: string;
  attendanceId: string;
  shiftId?: string | null | undefined;
  userId: string;
  handoverToUserId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;

  summary: string;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount: number;
  patientHighlights?: string | null | undefined;

  incidentsOccurred: boolean;
  incidentSeverity: IncidentSeverity;
  incidentDescription?: string | null | undefined;
  incidentActionTaken?: string | null | undefined;

  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;

  isReviewed: boolean;
  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;
  supervisorFeedback?: string | null | undefined;

  // Joined display properties
  authorName?: string | undefined;
  authorEmail?: string | undefined;
  handoverToName?: string | undefined;
  reviewedByName?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  shiftDate?: string | Date | undefined;
  shiftType?: ShiftType | undefined;
  clockInTime?: Date | undefined;
  clockOutTime?: Date | null | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface CalendarProps {
  id: string;
  tenantId: string;
  userId?: string | null | undefined;
  patientId?: string | null | undefined;
  scopeKey: string;
  type: CalendarType;
  name: string;
  timezone: string;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface ActiveStaffDto {
  userId: string;
  membershipId: string;
  staffProfileId?: string | null | undefined;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null | undefined;
  role: string;
  departmentId?: string | null | undefined;
  departmentName?: string | null | undefined;
  locationId?: string | null | undefined;
  locationName?: string | null | undefined;
  jobTitle?: string | null | undefined;
  specialty?: string | null | undefined;
}

/**
 * Standard default hours for clinical shifts
 */
export const DEFAULT_SHIFT_TIMES: Record<
  ShiftType,
  { startTime: string; endTime: string }
> = {
  MORNING: { startTime: "07:00", endTime: "15:00" },
  AFTERNOON: { startTime: "14:00", endTime: "21:00" },
  NIGHT: { startTime: "20:00", endTime: "08:00" }, // spans overnight
  ON_CALL: { startTime: "08:00", endTime: "20:00" },
};

/**
 * Calculates accurate UTC startsAt and endsAt DateTime objects given a date string (YYYY-MM-DD)
 * and 24h start/end times ("07:00", "15:00").
 * Handles night shifts where endTime <= startTime by advancing endsAt by 1 day.
 */
export function calculateShiftDatetimes(
  shiftDateStr: string,
  startTime: string,
  endTime: string,
): { startsAt: Date; endsAt: Date } {
  const dateParts = shiftDateStr.split("-");
  const year = parseInt(dateParts[0] || "2026", 10);
  const month = parseInt(dateParts[1] || "1", 10);
  const day = parseInt(dateParts[2] || "1", 10);

  const startParts = startTime.split(":");
  const startH = parseInt(startParts[0] || "0", 10);
  const startM = parseInt(startParts[1] || "0", 10);

  const endParts = endTime.split(":");
  const endH = parseInt(endParts[0] || "0", 10);
  const endM = parseInt(endParts[1] || "0", 10);

  const startsAt = new Date(Date.UTC(year, month - 1, day, startH, startM, 0));
  const endsAt = new Date(Date.UTC(year, month - 1, day, endH, endM, 0));

  // If the end time is numerically less than or equal to start time (e.g. 20:00 to 08:00),
  // it crosses midnight into the following calendar day.
  if (endsAt.getTime() <= startsAt.getTime()) {
    endsAt.setUTCDate(endsAt.getUTCDate() + 1);
  }

  return { startsAt, endsAt };
}

/**
 * Checks if two time intervals [startA, endA) and [startB, endB) overlap.
 */
export function checkIntervalOverlap(
  startA: Date,
  endA: Date,
  startB: Date,
  endB: Date,
): boolean {
  return startA.getTime() < endB.getTime() && endA.getTime() > startB.getTime();
}
