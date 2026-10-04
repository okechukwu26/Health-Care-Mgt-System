// src/modules/leave/domain/leave.entity.ts

export type LeaveType =
  | "ANNUAL"
  | "SICK"
  | "MATERNITY"
  | "PATERNITY"
  | "UNPAID"
  | "COMPASSIONATE"
  | "STUDY"
  | "OTHER";

export type LeaveStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

export interface LeaveRequestProps {
  id: string;
  tenantId: string;
  membershipId: string;
  userId: string;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;

  leaveType: LeaveType;
  status: LeaveStatus;
  startDate: Date | string;
  endDate: Date | string;
  daysCount: number;
  reason?: string | null | undefined;

  reviewedById?: string | null | undefined;
  reviewedAt?: Date | null | undefined;
  reviewNote?: string | null | undefined;

  // Joined display attributes
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  reviewedByName?: string | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface PaginatedLeaveProps {
  items: LeaveRequestProps[];
  total: number;
  page: number;
  pageSize: number;
}
