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
