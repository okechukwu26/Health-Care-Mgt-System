// src/modules/attendance/domain/attendance.repository.ts
import {
  AttendanceClockMethod,
  AttendanceStatus,
  PaginatedAttendanceProps,
  ShiftAttendanceProps,
} from "./attendance.entity";

export interface AttendanceFilterInput {
  tenantId: string;
  shiftId?: string | undefined;
  userId?: string | undefined;
  membershipId?: string | undefined;
  locationId?: string | undefined;
  departmentId?: string | undefined;
  status?: AttendanceStatus | undefined;
  isExtraShift?: boolean | undefined;
  shiftDate?: string | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
  search?: string | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface CreateAttendanceInput {
  tenantId: string;
  userId: string;
  membershipId?: string | undefined;
  staffProfileId?: string | null | undefined;
  shiftId?: string | null | undefined;
  shiftTemplateId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  clockInTime?: Date | undefined;
  clockInMethod?: AttendanceClockMethod | undefined;
  status?: AttendanceStatus | undefined;
  isExtraShift?: boolean | undefined;
  shiftDate: string; // YYYY-MM-DD
  notes?: string | null | undefined;
  ipAddress?: string | null | undefined;
  deviceInfo?: string | null | undefined;
}

export interface UpdateAttendanceInput {
  clockOutTime?: Date | null | undefined;
  clockOutMethod?: AttendanceClockMethod | null | undefined;
  status?: AttendanceStatus | undefined;
  activeKey?: string | null | undefined;
  totalSeconds?: number | null | undefined;
  totalBreakSeconds?: number | undefined;
  overtimeSeconds?: number | undefined;
  lateSeconds?: number | undefined;
  earlyDepartureSeconds?: number | undefined;
  timesheetId?: string | null | undefined;
  adjustedById?: string | null | undefined;
  adjustmentReason?: string | null | undefined;
  notes?: string | null | undefined;
}

export interface AttendanceRepository {
  findAttendances(
    filter: AttendanceFilterInput,
  ): Promise<PaginatedAttendanceProps>;
  findAttendanceList(
    filter: AttendanceFilterInput,
  ): Promise<ShiftAttendanceProps[]>;
  findAttendanceById(
    tenantId: string,
    id: string,
  ): Promise<ShiftAttendanceProps | null>;
  findActiveAttendanceByUserId(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null>;
  findExpiredClockedInAttendances(
    tenantId?: string | undefined,
  ): Promise<ShiftAttendanceProps[]>;
  createAttendance(data: CreateAttendanceInput): Promise<ShiftAttendanceProps>;
  updateAttendance(
    tenantId: string,
    id: string,
    data: UpdateAttendanceInput,
  ): Promise<ShiftAttendanceProps>;
  deleteAttendance(tenantId: string, id: string): Promise<boolean>;

  startAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
    reason?: string | undefined,
  ): Promise<ShiftAttendanceProps>;

  endAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps>;

  reopenAttendance(
    tenantId: string,
    attendanceId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps>;

  manualAdjustAttendance(
    tenantId: string,
    attendanceId: string,
    supervisorUserId: string,
    data: {
      clockInTime?: Date | undefined;
      clockOutTime?: Date | undefined;
      totalBreakSeconds?: number | undefined;
      adjustmentReason: string;
      notes?: string | undefined;
    },
  ): Promise<ShiftAttendanceProps>;

  findAttendanceEvents(
    tenantId: string,
    attendanceId: string,
  ): Promise<import("./attendance.entity").AttendanceEventProps[]>;
}
