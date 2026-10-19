// src/modules/attendance/domain/attendance.entity.ts

export type AttendanceStatus =
  | "CLOCKED_IN"
  | "ON_BREAK"
  | "CLOCKED_OUT"
  | "AUTO_CLOCKED_OUT";

export type AttendanceClockMethod =
  | "WEB"
  | "MOBILE"
  | "SYSTEM_AUTO"
  | "MANUAL"
  | "QR_CODE";

export type AttendanceEventType =
  | "CLOCK_IN"
  | "BREAK_START"
  | "BREAK_END"
  | "CLOCK_OUT"
  | "AUTO_CLOCK_OUT"
  | "ADJUSTMENT";

export interface AttendanceEventProps {
  id: string;
  tenantId: string;
  attendanceId: string;
  userId: string;
  eventType: AttendanceEventType;
  timestamp: Date;
  reason?: string | null | undefined;
  ipAddress?: string | null | undefined;
  deviceInfo?: string | null | undefined;
  metadata?: any;
  createdAt?: Date | undefined;
}

export interface AttendanceBreakProps {
  id: string;
  tenantId: string;
  attendanceId: string;
  userId: string;
  startedAt: Date;
  endedAt?: Date | null | undefined;
  durationSeconds?: number | null | undefined;
  openKey?: string | null | undefined;
  reason?: string | null | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface ShiftAttendanceProps {
  id: string;
  tenantId: string;
  shiftId?: string | null | undefined;
  userId: string;
  membershipId: string;
  staffProfileId?: string | null | undefined;
  shiftTemplateId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  timesheetId?: string | null | undefined;

  clockInTime: Date;
  clockOutTime?: Date | null | undefined;
  clockInMethod: AttendanceClockMethod;
  clockOutMethod?: AttendanceClockMethod | null | undefined;
  status: AttendanceStatus;
  activeKey?: string | null | undefined;

  isExtraShift: boolean;
  shiftDate: Date | string;

  totalSeconds?: number | null | undefined;
  totalBreakSeconds: number;
  overtimeSeconds: number;
  lateSeconds: number;
  earlyDepartureSeconds: number;

  adjustedById?: string | null | undefined;
  adjustmentReason?: string | null | undefined;

  notes?: string | null | undefined;
  ipAddress?: string | null | undefined;
  deviceInfo?: string | null | undefined;

  // Joined display properties
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  shiftTemplateName?: string | undefined;
  shiftType?: string | undefined;
  shiftStartsAt?: Date | undefined;
  shiftEndsAt?: Date | undefined;
  breakStartedAt?: Date | string | undefined;
  breaks: AttendanceBreakProps[];
  events?: AttendanceEventProps[] | undefined;
  eodReport?: any;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface PaginatedAttendanceProps {
  items: ShiftAttendanceProps[];
  total: number;
  page: number;
  pageSize: number;
}
