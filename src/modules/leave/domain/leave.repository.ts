// src/modules/leave/domain/leave.repository.ts
import {
  LeaveRequestProps,
  LeaveStatus,
  LeaveType,
  PaginatedLeaveProps,
} from "./leave.entity";

export interface LeaveFilterInput {
  tenantId: string;
  membershipId?: string | undefined;
  userId?: string | undefined;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  status?: LeaveStatus | undefined;
  leaveType?: LeaveType | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
  search?: string | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface CreateLeaveInput {
  tenantId: string;
  membershipId: string;
  userId: string;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  leaveType: LeaveType;
  startDate: string; // "YYYY-MM-DD"
  endDate: string; // "YYYY-MM-DD"
  daysCount?: number | undefined;
  reason?: string | null | undefined;
}

export interface LeaveRepository {
  findLeaveRequests(filter: LeaveFilterInput): Promise<PaginatedLeaveProps>;
  findLeaveRequestById(
    tenantId: string,
    id: string,
  ): Promise<LeaveRequestProps | null>;
  createLeaveRequest(data: CreateLeaveInput): Promise<LeaveRequestProps>;
  reviewLeaveRequest(
    tenantId: string,
    id: string,
    supervisorUserId: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string | undefined,
    adjustedStartDate?: Date | undefined,
    adjustedEndDate?: Date | undefined,
  ): Promise<LeaveRequestProps>;
  cancelLeaveRequest(
    tenantId: string,
    id: string,
    userId: string,
  ): Promise<boolean>;
}
