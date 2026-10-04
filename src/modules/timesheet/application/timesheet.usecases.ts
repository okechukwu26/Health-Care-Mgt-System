// src/modules/timesheet/application/timesheet.usecases.ts
import {
  PaginatedTimesheetProps,
  TimesheetProps,
} from "../domain/timesheet.entity";
import {
  TimesheetFilterInput,
  TimesheetRepository,
} from "../domain/timesheet.repository";

export class TimesheetUseCases {
  constructor(private readonly timesheetRepo: TimesheetRepository) {}

  async getTimesheets(
    tenantId: string,
    filter: TimesheetFilterInput,
  ): Promise<PaginatedTimesheetProps> {
    return this.timesheetRepo.findTimesheets({ ...filter, tenantId });
  }

  async getMyTimesheets(
    tenantId: string,
    userId: string,
    filter?: Omit<TimesheetFilterInput, "tenantId" | "userId">,
  ): Promise<PaginatedTimesheetProps> {
    return this.timesheetRepo.findTimesheets({
      ...filter,
      tenantId,
      userId,
    });
  }

  async getTimesheetById(
    tenantId: string,
    id: string,
  ): Promise<TimesheetProps> {
    const timesheet = await this.timesheetRepo.findTimesheetById(tenantId, id);
    if (!timesheet) {
      throw new Error(`Timesheet ${id} not found`);
    }
    return timesheet;
  }

  async getOrCreateCurrentPeriodTimesheet(
    tenantId: string,
    membershipId: string,
    periodStartStr?: string,
    periodEndStr?: string,
  ): Promise<TimesheetProps> {
    let start: Date;
    let end: Date;

    if (periodStartStr && periodEndStr) {
      start = new Date(periodStartStr);
      end = new Date(periodEndStr);
    } else {
      // Default to current calendar month
      const now = new Date();
      start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0));
    }

    return this.timesheetRepo.getOrCreateTimesheet({
      tenantId,
      membershipId,
      periodStart: start,
      periodEnd: end,
    });
  }

  async submitTimesheet(
    tenantId: string,
    membershipId: string,
    timesheetId: string,
  ): Promise<TimesheetProps> {
    return this.timesheetRepo.submitTimesheet(
      tenantId,
      timesheetId,
      membershipId,
    );
  }

  async reviewTimesheet(
    tenantId: string,
    supervisorUserId: string,
    timesheetId: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string,
  ): Promise<TimesheetProps> {
    return this.timesheetRepo.reviewTimesheet(
      tenantId,
      timesheetId,
      supervisorUserId,
      status,
      reviewNote,
    );
  }
}
