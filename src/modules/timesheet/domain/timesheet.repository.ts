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
}
