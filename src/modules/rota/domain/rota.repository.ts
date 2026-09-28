// src/modules/rota/domain/rota.repository.ts
import {
  ActiveStaffDto,
  AttendanceClockMethod,
  AttendanceStatus,
  CalendarProps,
  IncidentSeverity,
  ShiftAttendanceProps,
  ShiftEodReportProps,
  ShiftProps,
  ShiftStatus,
  ShiftTemplateProps,
  ShiftType,
} from "./rota.entity";

export interface ShiftTemplateFilterInput {
  tenantId: string;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  shiftType?: ShiftType | undefined;
  isActive?: boolean | undefined;
  search?: string | undefined;
}

export interface CreateShiftTemplateInput {
  tenantId: string;
  name: string;
  shiftType: ShiftType;
  startTime: string; // "08:00" - time specific
  endTime: string;   // "16:00" - time specific
  color?: string | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  description?: string | null | undefined;
  isActive?: boolean | undefined;
}

export interface UpdateShiftTemplateInput {
  name?: string | undefined;
  shiftType?: ShiftType | undefined;
  startTime?: string | undefined;
  endTime?: string | undefined;
  color?: string | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  description?: string | null | undefined;
  isActive?: boolean | undefined;
}

export interface ShiftFilterInput {
  tenantId: string;
  shiftTemplateId?: string | undefined;
  userId?: string | undefined;
  membershipId?: string | undefined;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  shiftType?: ShiftType | undefined;
  status?: ShiftStatus | undefined;
  isOpen?: boolean | undefined;
  isExtraShift?: boolean | undefined;
  startDate?: string | Date | undefined;
  endDate?: string | Date | undefined;
  search?: string | undefined;
}

export interface CreateShiftInput {
  tenantId: string;
  shiftTemplateId?: string | null | undefined;
  userId: string;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  assignedById?: string | null | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  shiftType: ShiftType;
  status?: ShiftStatus | undefined;
  isExtraShift?: boolean | undefined;
  isOpen?: boolean | undefined;
  shiftDate: string; // YYYY-MM-DD (date-specific)
  startTime: string; // HH:mm (time-specific)
  endTime: string; // HH:mm (time-specific)
  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;
}

export interface UpdateShiftInput {
  shiftTemplateId?: string | null | undefined;
  userId?: string | undefined;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  shiftType?: ShiftType | undefined;
  status?: ShiftStatus | undefined;
  isExtraShift?: boolean | undefined;
  isOpen?: boolean | undefined;
  claimedAt?: Date | null | undefined;
  shiftDate?: string | undefined;
  startTime?: string | undefined;
  endTime?: string | undefined;
  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;
  swappedFromUserId?: string | null | undefined;
}

export interface AutoGenerateRotaInput {
  tenantId: string;
  assignedById: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  shiftTemplateIds?: string[] | undefined;
  shiftTypes?: ShiftType[] | undefined;
  slotsPerShift?:
    | {
        MORNING?: number | undefined;
        AFTERNOON?: number | undefined;
        NIGHT?: number | undefined;
        ON_CALL?: number | undefined;
      }
    | undefined;
  staffUserIds?: string[] | undefined;
  notifyStaff?: boolean | undefined;
}

export interface AutoGenerateRotaResult {
  totalShiftsCreated: number;
  dateRange: { start: string; end: string };
  shifts: ShiftProps[];
  staffCount: number;
  shiftTypeBreakdown: Record<ShiftType, number>;
  unassignedSlots: number;
}

export interface AttendanceFilterInput {
  tenantId: string;
  shiftId?: string | undefined;
  userId?: string | undefined;
  locationId?: string | undefined;
  departmentId?: string | undefined;
  status?: AttendanceStatus | undefined;
  isExtraShift?: boolean | undefined;
  shiftDate?: string | Date | undefined;
  startDate?: string | Date | undefined;
  endDate?: string | Date | undefined;
  search?: string | undefined;
}

export interface CreateAttendanceInput {
  tenantId: string;
  shiftId?: string | null | undefined;
  userId: string;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  shiftTemplateId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  clockInTime?: Date | undefined;
  clockInMethod?: AttendanceClockMethod | undefined;
  status?: AttendanceStatus | undefined;
  isExtraShift?: boolean | undefined;
  shiftDate: string | Date;
  notes?: string | null | undefined;
  ipAddress?: string | null | undefined;
  deviceInfo?: string | null | undefined;
}

export interface UpdateAttendanceInput {
  clockOutTime?: Date | null | undefined;
  clockOutMethod?: AttendanceClockMethod | null | undefined;
  status?: AttendanceStatus | undefined;
  totalMinutes?: number | null | undefined;
  overtimeMinutes?: number | null | undefined;
  breakStartedAt?: Date | null | undefined;
  totalBreakMinutes?: number | undefined;
  notes?: string | null | undefined;
}

export interface EodReportFilterInput {
  tenantId: string;
  shiftId?: string | undefined;
  attendanceId?: string | undefined;
  userId?: string | undefined;
  handoverToUserId?: string | undefined;
  locationId?: string | undefined;
  departmentId?: string | undefined;
  incidentsOccurred?: boolean | undefined;
  incidentSeverity?: IncidentSeverity | undefined;
  isReviewed?: boolean | undefined;
  startDate?: string | Date | undefined;
  endDate?: string | Date | undefined;
  search?: string | undefined;
}

export interface CreateEodReportInput {
  tenantId: string;
  attendanceId: string;
  shiftId?: string | null | undefined;
  userId: string;
  handoverToUserId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  summary: string;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount?: number | undefined;
  patientHighlights?: string | null | undefined;
  incidentsOccurred?: boolean | undefined;
  incidentSeverity?: IncidentSeverity | undefined;
  incidentDescription?: string | null | undefined;
  incidentActionTaken?: string | null | undefined;
  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;
}

export interface UpdateEodReportInput {
  summary?: string | undefined;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount?: number | undefined;
  patientHighlights?: string | null | undefined;
  incidentsOccurred?: boolean | undefined;
  incidentSeverity?: IncidentSeverity | undefined;
  incidentDescription?: string | null | undefined;
  incidentActionTaken?: string | null | undefined;
  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;
  isReviewed?: boolean | undefined;
  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;
  supervisorFeedback?: string | null | undefined;
}

export interface RotaRepository {
  // Shift Templates (Time-Specific Shifts)
  findShiftTemplates(filter: ShiftTemplateFilterInput): Promise<ShiftTemplateProps[]>;
  findShiftTemplateById(tenantId: string, id: string): Promise<ShiftTemplateProps | null>;
  createShiftTemplate(data: CreateShiftTemplateInput): Promise<ShiftTemplateProps>;
  updateShiftTemplate(
    tenantId: string,
    id: string,
    data: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps>;
  deleteShiftTemplate(tenantId: string, id: string): Promise<boolean>;

  // Rota Assignments (Date-Specific Staff Shifts)
  findShifts(filter: ShiftFilterInput): Promise<ShiftProps[]>;
  findShiftById(tenantId: string, id: string): Promise<ShiftProps | null>;
  createShift(data: CreateShiftInput): Promise<ShiftProps>;
  createManyShifts(data: CreateShiftInput[]): Promise<ShiftProps[]>;
  updateShift(
    tenantId: string,
    id: string,
    data: UpdateShiftInput,
  ): Promise<ShiftProps>;
  deleteShift(tenantId: string, id: string): Promise<boolean>;

  findOpenShifts(filter: ShiftFilterInput): Promise<ShiftProps[]>;
  claimShift(tenantId: string, shiftId: string, userId: string): Promise<ShiftProps>;

  checkStaffOverlap(
    tenantId: string,
    userId: string,
    startsAt: Date,
    endsAt: Date,
    excludeShiftId?: string,
  ): Promise<ShiftProps | null>;

  getOrCreateTenantCalendar(tenantId: string): Promise<CalendarProps>;
  getOrCreateStaffCalendar(
    tenantId: string,
    userId: string,
  ): Promise<CalendarProps>;

  getActiveStaffForRota(
    tenantId: string,
    departmentId?: string,
    locationId?: string,
  ): Promise<ActiveStaffDto[]>;

  // Attendance (Clock In & Clock Out)
  findAttendances(filter: AttendanceFilterInput): Promise<ShiftAttendanceProps[]>;
  findAttendanceById(tenantId: string, id: string): Promise<ShiftAttendanceProps | null>;
  findActiveAttendanceByUserId(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null>;
  findExpiredClockedInAttendances(tenantId?: string): Promise<ShiftAttendanceProps[]>;
  createAttendance(data: CreateAttendanceInput): Promise<ShiftAttendanceProps>;
  updateAttendance(
    tenantId: string,
    id: string,
    data: UpdateAttendanceInput,
  ): Promise<ShiftAttendanceProps>;
  deleteAttendance(tenantId: string, id: string): Promise<boolean>;
  startAttendanceBreak(tenantId: string, attendanceId: string, userId: string, reason?: string): Promise<ShiftAttendanceProps>;
  endAttendanceBreak(tenantId: string, attendanceId: string, userId: string): Promise<ShiftAttendanceProps>;

  // EOD Handover & Incident Reports
  findEodReports(filter: EodReportFilterInput): Promise<ShiftEodReportProps[]>;
  findEodReportById(tenantId: string, id: string): Promise<ShiftEodReportProps | null>;
  findEodReportByAttendanceId(
    tenantId: string,
    attendanceId: string,
  ): Promise<ShiftEodReportProps | null>;
  createEodReport(data: CreateEodReportInput): Promise<ShiftEodReportProps>;
  updateEodReport(
    tenantId: string,
    id: string,
    data: UpdateEodReportInput,
  ): Promise<ShiftEodReportProps>;
  deleteEodReport(tenantId: string, id: string): Promise<boolean>;
}
