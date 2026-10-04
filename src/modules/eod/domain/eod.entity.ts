// src/modules/eod/domain/eod.entity.ts

export type EodReviewStatus = "PENDING" | "APPROVED" | "CHANGES_REQUESTED";
export type IncidentSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type IncidentStatus = "OPEN" | "INVESTIGATING" | "RESOLVED" | "CLOSED";

export interface IncidentProps {
  id: string;
  tenantId: string;
  shiftId?: string | null | undefined;
  attendanceId?: string | null | undefined;
  eodReportId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;
  reportedById: string;
  assigneeId?: string | null | undefined;
  severity: IncidentSeverity;
  status: IncidentStatus;
  occurredAt: Date;
  description: string;
  actionTaken?: string | null | undefined;
  resolution?: string | null | undefined;
  resolvedAt?: Date | null | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface ShiftEodReportProps {
  id: string;
  tenantId: string;
  attendanceId: string;
  shiftId?: string | null | undefined;
  userId: string;
  handoverToUserId?: string | null | undefined;
  locationId?: string | null | undefined;
  departmentId?: string | null | undefined;

  summary: string;
  dutiesCompleted?: string | null | undefined;
  patientsAttendedCount: number;
  patientHighlights?: string | null | undefined;

  equipmentOrSupplyIssues?: string | null | undefined;
  pendingTasks?: string | null | undefined;
  handoverNotes?: string | null | undefined;

  reviewStatus: EodReviewStatus;
  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;
  supervisorFeedback?: string | null | undefined;

  // Joined display properties
  authorName?: string | undefined;
  authorEmail?: string | undefined;
  handoverToName?: string | undefined;
  reviewedByName?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  shiftDate?: string | Date | undefined;
  shiftType?: string | undefined;
  clockInTime?: Date | undefined;
  clockOutTime?: Date | null | undefined;

  incidents: IncidentProps[];
  attendance?: any;
  shift?: any;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface PaginatedEodProps {
  items: ShiftEodReportProps[];
  total: number;
  page: number;
  pageSize: number;
}
