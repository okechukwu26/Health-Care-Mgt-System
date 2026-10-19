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

  // ==========================================
  // CONTAINER & ENTRY USE CASES (OPTION A)
  // ==========================================
  async getContainers(
    tenantId: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetContainerProps[]> {
    return this.timesheetRepo.findContainers(tenantId);
  }

  async getContainerById(
    tenantId: string,
    id: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetContainerProps | null> {
    return this.timesheetRepo.findContainerById(tenantId, id);
  }

  async getOrCreateCurrentPeriodContainer(
    tenantId: string,
    periodStartStr?: string,
    periodEndStr?: string,
    name?: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetContainerProps> {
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

    return this.timesheetRepo.getOrCreateCurrentPeriodContainer(
      tenantId,
      start,
      end,
      name,
    );
  }

  async calculateContainerTotals(
    tenantId: string,
    id: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetContainerProps> {
    return this.timesheetRepo.calculateContainerTotals(tenantId, id);
  }

  async getContainerEntries(
    tenantId: string,
    containerId: string,
    membershipId?: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetEntryProps[]> {
    return this.timesheetRepo.findContainerEntries(
      tenantId,
      containerId,
      membershipId,
    );
  }

  async createManualEntry(
    tenantId: string,
    userId: string,
    membershipId: string,
    data: {
      entryDate: string | Date;
      workSeconds: number;
      breakSeconds?: number;
      overtimeSeconds?: number;
      notes?: string;
    },
  ): Promise<import("../domain/timesheet.entity").TimesheetEntryProps> {
    const entryDate =
      typeof data.entryDate === "string"
        ? new Date(data.entryDate)
        : data.entryDate;

    return this.timesheetRepo.createManualEntry(tenantId, {
      membershipId,
      userId,
      entryDate,
      workSeconds: data.workSeconds,
      breakSeconds: data.breakSeconds,
      overtimeSeconds: data.overtimeSeconds,
      notes: data.notes,
    });
  }

  async reviewEntry(
    tenantId: string,
    reviewerUserId: string,
    entryId: string,
    status: "APPROVED" | "REJECTED",
  ): Promise<import("../domain/timesheet.entity").TimesheetEntryProps> {
    return this.timesheetRepo.reviewEntry(
      tenantId,
      entryId,
      reviewerUserId,
      status,
    );
  }

  async syncSessionToTimesheetEntry(
    tenantId: string,
    attendanceSessionId: string,
  ): Promise<import("../domain/timesheet.entity").TimesheetEntryProps | null> {
    return this.timesheetRepo.syncSessionToTimesheetEntry(
      tenantId,
      attendanceSessionId,
    );
  }
}
