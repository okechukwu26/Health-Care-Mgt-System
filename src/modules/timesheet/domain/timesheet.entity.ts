// src/modules/timesheet/domain/timesheet.entity.ts

export type TimesheetStatus = "OPEN" | "SUBMITTED" | "APPROVED" | "REJECTED";

export interface TimesheetProps {
  id: string;
  tenantId: string;
  membershipId: string;
  userId?: string | undefined;

  periodStart: Date | string;
  periodEnd: Date | string;
  status: TimesheetStatus;

  shiftsWorked: number;
  absentShifts: number;
  workedSeconds: number;
  breakSeconds: number;
  overtimeSeconds: number;
  lateSeconds: number;
  earlyDepartureSeconds: number;
  exceptionCount: number;

  submittedAt?: Date | null | undefined;
  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;
  reviewNote?: string | null | undefined;

  // Joined display attributes
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  reviewedByName?: string | undefined;
  attendances?: any[] | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface PaginatedTimesheetProps {
  items: TimesheetProps[];
  total: number;
  page: number;
  pageSize: number;
}

export type TimesheetContainerStatus =
  | "OPEN"
  | "SUBMITTED"
  | "APPROVED"
  | "LOCKED";

export type TimesheetEntryStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface TimesheetEntryProps {
  id: string;
  tenantId: string;
  containerId: string;
  membershipId: string;
  userId: string;
  attendanceId?: string | null | undefined;
  shiftId?: string | null | undefined;
  entryDate: Date | string;
  workSeconds: number;
  breakSeconds: number;
  overtimeSeconds: number;
  status: TimesheetEntryStatus;
  isManual: boolean;
  notes?: string | null | undefined;
  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;

  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  reviewedByName?: string | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface StaffContainerSummary {
  membershipId: string;
  userId: string;
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  totalWorkedSeconds: number;
  totalWorkedHours: number;
  totalBreakSeconds: number;
  totalOvertimeSeconds: number;
  entriesCount: number;
}

export interface TimesheetContainerProps {
  id: string;
  tenantId: string;
  name: string;
  periodStart: Date | string;
  periodEnd: Date | string;
  status: TimesheetContainerStatus;
  isLocked: boolean;

  totalWorkedSeconds: number;
  totalWorkedHours: number;
  totalBreakSeconds: number;
  totalOvertimeSeconds: number;
  totalEntriesCount: number;
  calculatedAt?: Date | null | undefined;

  entries?: TimesheetEntryProps[] | undefined;
  staffSummaries?: StaffContainerSummary[] | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}
