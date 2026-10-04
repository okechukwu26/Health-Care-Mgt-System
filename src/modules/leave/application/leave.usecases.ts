// src/modules/leave/application/leave.usecases.ts
import {
  LeaveRequestProps,
  LeaveStatus,
  LeaveType,
  PaginatedLeaveProps,
} from "../domain/leave.entity";
import {
  CreateLeaveInput,
  LeaveFilterInput,
  LeaveRepository,
} from "../domain/leave.repository";

export class LeaveUseCases {
  constructor(private readonly leaveRepo: LeaveRepository) {}

  async getLeaveRequests(
    tenantId: string,
    filter: LeaveFilterInput,
  ): Promise<PaginatedLeaveProps> {
    return this.leaveRepo.findLeaveRequests({ ...filter, tenantId });
  }

  async getMyLeaveRequests(
    tenantId: string,
    membershipId: string,
    filter?: Omit<LeaveFilterInput, "tenantId" | "membershipId">,
  ): Promise<PaginatedLeaveProps> {
    return this.leaveRepo.findLeaveRequests({
      ...filter,
      tenantId,
      membershipId,
    });
  }

  async getLeaveRequestById(
    tenantId: string,
    id: string,
  ): Promise<LeaveRequestProps> {
    const leave = await this.leaveRepo.findLeaveRequestById(tenantId, id);
    if (!leave) throw new Error(`Leave request ${id} not found`);
    return leave;
  }

  async requestLeave(
    tenantId: string,
    userId: string,
    membershipId: string,
    data: {
      leaveType: LeaveType;
      startDate: string;
      endDate: string;
      daysCount?: number | undefined;
      reason?: string | undefined;
      departmentId?: string | undefined;
      locationId?: string | undefined;
    },
  ): Promise<LeaveRequestProps> {
    return this.leaveRepo.createLeaveRequest({
      tenantId,
      userId,
      membershipId,
      leaveType: data.leaveType,
      startDate: data.startDate,
      endDate: data.endDate,
      daysCount: data.daysCount,
      reason: data.reason,
      departmentId: data.departmentId,
      locationId: data.locationId,
    });
  }

  async reviewLeave(
    tenantId: string,
    supervisorUserId: string,
    id: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string,
    adjustedStartDate?: Date,
    adjustedEndDate?: Date,
  ): Promise<LeaveRequestProps> {
    return this.leaveRepo.reviewLeaveRequest(
      tenantId,
      id,
      supervisorUserId,
      status,
      reviewNote,
      adjustedStartDate,
      adjustedEndDate,
    );
  }

  async cancelLeave(
    tenantId: string,
    userId: string,
    id: string,
  ): Promise<boolean> {
    return this.leaveRepo.cancelLeaveRequest(tenantId, id, userId);
  }
}
