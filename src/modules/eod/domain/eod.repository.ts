// src/modules/eod/domain/eod.repository.ts
import {
  EodReviewStatus,
  IncidentSeverity,
  PaginatedEodProps,
  ShiftEodReportProps,
} from "./eod.entity";

export interface EodReportFilterInput {
  tenantId: string;
  shiftId?: string | undefined;
  attendanceId?: string | undefined;
  userId?: string | undefined;
  handoverToUserId?: string | undefined;
  locationId?: string | undefined;
  departmentId?: string | undefined;
  reviewStatus?: EodReviewStatus | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
  search?: string | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface CreateIncidentInput {
  severity: IncidentSeverity;
  description: string;
  actionTaken?: string | null | undefined;
  occurredAt?: Date | undefined;
}

export interface CreateEodReportInput {
  tenantId: string;
  membershipId?: string | undefined;
  userId: string;
  reportDate?: string | Date | undefined;
  attendanceId?: string | null | undefined;
  shiftId?: string | null | undefined;
  handoverToUserId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;

  summary: string;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount?: number | undefined;
  patientHighlights?: string | null | undefined;

  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;

  incidents?: CreateIncidentInput[] | undefined;
}

export interface UpdateEodReportInput {
  summary?: string | undefined;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount?: number | undefined;
  patientHighlights?: string | null | undefined;
  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;
  handoverToUserId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  incidents?: CreateIncidentInput[] | undefined;
}

export interface EodRepository {
  findEodReports(filter: EodReportFilterInput): Promise<PaginatedEodProps>;
  findEodReportList(
    filter: EodReportFilterInput,
  ): Promise<ShiftEodReportProps[]>;
  findEodReportById(
    tenantId: string,
    id: string,
  ): Promise<ShiftEodReportProps | null>;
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
  reviewEodReport(
    tenantId: string,
    id: string,
    supervisorUserId: string,
    status: "APPROVED" | "CHANGES_REQUESTED",
    supervisorFeedback?: string | undefined,
  ): Promise<ShiftEodReportProps>;
  deleteEodReport(tenantId: string, id: string): Promise<boolean>;

  canSubmitEod(
    tenantId: string,
    userId: string,
    date?: string | Date | undefined,
  ): Promise<{
    canSubmit: boolean;
    reason?: string | undefined;
    hasActiveSession: boolean;
    hasPendingShifts: boolean;
    alreadySubmitted: boolean;
  }>;
}
