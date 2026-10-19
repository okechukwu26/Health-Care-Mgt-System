// src/modules/timesheet/domain/timesheet.repository.ts
import {
  PaginatedTimesheetProps,
  TimesheetProps,
  TimesheetStatus,
} from "./timesheet.entity";

export interface TimesheetFilterInput {
  tenantId: string;
  membershipId?: string | undefined;
  userId?: string | undefined;
  status?: TimesheetStatus | undefined;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  periodStart?: string | undefined;
  periodEnd?: string | undefined;
  search?: string | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface GetOrCreateTimesheetInput {
  tenantId: string;
  membershipId: string;
  periodStart: Date;
  periodEnd: Date;
}

export interface TimesheetRepository {
  findTimesheets(
    filter: TimesheetFilterInput,
  ): Promise<PaginatedTimesheetProps>;
  findTimesheetById(
    tenantId: string,
    id: string,
  ): Promise<TimesheetProps | null>;
  getOrCreateTimesheet(
    data: GetOrCreateTimesheetInput,
  ): Promise<TimesheetProps>;
  submitTimesheet(
    tenantId: string,
    timesheetId: string,
    membershipId: string,
  ): Promise<TimesheetProps>;
  reviewTimesheet(
    tenantId: string,
    timesheetId: string,
    supervisorUserId: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string | undefined,
  ): Promise<TimesheetProps>;

  // Containers & Entries
  getOrCreateCurrentPeriodContainer(
    tenantId: string,
    periodStart: Date,
    periodEnd: Date,
    name?: string | undefined,
  ): Promise<import("./timesheet.entity").TimesheetContainerProps>;

  findContainers(
    tenantId: string,
  ): Promise<import("./timesheet.entity").TimesheetContainerProps[]>;

  findContainerById(
    tenantId: string,
    id: string,
  ): Promise<import("./timesheet.entity").TimesheetContainerProps | null>;

  calculateContainerTotals(
    tenantId: string,
    id: string,
  ): Promise<import("./timesheet.entity").TimesheetContainerProps>;

  findContainerEntries(
    tenantId: string,
    containerId: string,
    membershipId?: string | undefined,
  ): Promise<import("./timesheet.entity").TimesheetEntryProps[]>;

  createManualEntry(
    tenantId: string,
    data: {
      membershipId: string;
      userId: string;
      entryDate: Date;
      workSeconds: number;
      breakSeconds?: number | undefined;
      overtimeSeconds?: number | undefined;
      notes?: string | undefined;
    },
  ): Promise<import("./timesheet.entity").TimesheetEntryProps>;

  reviewEntry(
    tenantId: string,
    entryId: string,
    reviewerUserId: string,
    status: "APPROVED" | "REJECTED",
  ): Promise<import("./timesheet.entity").TimesheetEntryProps>;

  syncSessionToTimesheetEntry(
    tenantId: string,
    attendanceSessionId: string,
  ): Promise<import("./timesheet.entity").TimesheetEntryProps | null>;
}
