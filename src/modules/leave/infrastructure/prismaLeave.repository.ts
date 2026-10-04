// src/modules/leave/infrastructure/prismaLeave.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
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

export class PrismaLeaveRepository implements LeaveRepository {
  private readonly leaveInclude = {
    user: {
      select: { id: true, firstName: true, lastName: true, email: true },
    },
    reviewedBy: {
      select: { firstName: true, lastName: true, email: true },
    },
    department: { select: { name: true } },
    location: { select: { name: true } },
  } as const;

  async findLeaveRequests(
    filter: LeaveFilterInput,
  ): Promise<PaginatedLeaveProps> {
    const page = Math.max(1, filter.page || 1);
    const pageSize = Math.min(100, Math.max(1, filter.pageSize || 20));
    const skip = (page - 1) * pageSize;

    const where: any = {
      tenantId: filter.tenantId,
      deletedAt: null,
    };

    if (filter.membershipId) where.membershipId = filter.membershipId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.status) where.status = filter.status;
    if (filter.leaveType) where.leaveType = filter.leaveType;

    if (filter.startDate || filter.endDate) {
      if (filter.startDate && filter.endDate) {
        where.OR = [
          {
            startDate: {
              gte: new Date(filter.startDate),
              lte: new Date(filter.endDate),
            },
          },
          {
            endDate: {
              gte: new Date(filter.startDate),
              lte: new Date(filter.endDate),
            },
          },
        ];
      } else if (filter.startDate) {
        where.startDate = { gte: new Date(filter.startDate) };
      } else if (filter.endDate) {
        where.endDate = { lte: new Date(filter.endDate) };
      }
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { reason: { contains: q } },
        { reviewNote: { contains: q } },
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const [total, records] = await Promise.all([
      prisma.leaveRequest.count({ where }),
      prisma.leaveRequest.findMany({
        where,
        include: this.leaveInclude,
        orderBy: [{ startDate: "desc" }, { createdAt: "desc" }],
        skip,
        take: pageSize,
      }),
    ]);

    return {
      items: records.map((r) => this.mapLeave(r)),
      total,
      page,
      pageSize,
    };
  }

  async findLeaveRequestById(
    tenantId: string,
    id: string,
  ): Promise<LeaveRequestProps | null> {
    const record = await prisma.leaveRequest.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.leaveInclude,
    });
    return record ? this.mapLeave(record) : null;
  }

  async createLeaveRequest(
    data: CreateLeaveInput,
  ): Promise<LeaveRequestProps> {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);

    if (start > end) {
      throw new Error("Leave start date cannot be after end date.");
    }

    // Default days count calculation if not supplied
    const msPerDay = 1000 * 60 * 60 * 24;
    const computedDays =
      data.daysCount ||
      Math.max(1, Math.round((end.getTime() - start.getTime()) / msPerDay) + 1);

    const created = await prisma.leaveRequest.create({
      data: {
        tenantId: data.tenantId,
        membershipId: data.membershipId,
        userId: data.userId,
        departmentId: data.departmentId || null,
        locationId: data.locationId || null,
        leaveType: data.leaveType,
        status: "PENDING",
        startDate: start,
        endDate: end,
        daysCount: computedDays,
        reason: data.reason ? data.reason.trim() : null,
      },
      include: this.leaveInclude,
    });

    return this.mapLeave(created);
  }

  async reviewLeaveRequest(
    tenantId: string,
    id: string,
    supervisorUserId: string,
    status: "APPROVED" | "REJECTED",
    reviewNote?: string,
    adjustedStartDate?: Date,
    adjustedEndDate?: Date,
  ): Promise<LeaveRequestProps> {
    const existing = await prisma.leaveRequest.findFirst({
      where: { tenantId, id, deletedAt: null },
    });
    if (!existing) throw new Error("Leave request not found");

    if (existing.userId === supervisorUserId) {
      throw new Error("You cannot review your own leave request.");
    }

    const updated = await prisma.leaveRequest.update({
      where: { id },
      data: {
        status,
        reviewedById: supervisorUserId,
        reviewedAt: new Date(),
        reviewNote: reviewNote || null,
        ...(adjustedStartDate ? { startDate: adjustedStartDate } : {}),
        ...(adjustedEndDate ? { endDate: adjustedEndDate } : {}),
      },
      include: this.leaveInclude,
    });

    return this.mapLeave(updated);
  }

  async cancelLeaveRequest(
    tenantId: string,
    id: string,
    userId: string,
  ): Promise<boolean> {
    const existing = await prisma.leaveRequest.findFirst({
      where: { tenantId, id, userId, deletedAt: null },
    });
    if (!existing) throw new Error("Leave request not found");

    if (existing.status !== "PENDING") {
      throw new Error("Only pending leave requests can be cancelled.");
    }

    await prisma.leaveRequest.update({
      where: { id },
      data: { status: "CANCELLED", deletedAt: new Date() },
    });

    return true;
  }

  private mapLeave(record: any): LeaveRequestProps {
    const user = record.user;
    const staffName = user
      ? `${user.firstName} ${user.lastName}`.trim()
      : undefined;
    const reviewedByName = record.reviewedBy
      ? `${record.reviewedBy.firstName} ${record.reviewedBy.lastName}`.trim()
      : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      membershipId: record.membershipId,
      userId: record.userId,
      departmentId: record.departmentId,
      locationId: record.locationId,
      leaveType: record.leaveType as LeaveType,
      status: record.status as LeaveStatus,
      startDate: record.startDate,
      endDate: record.endDate,
      daysCount: record.daysCount,
      reason: record.reason,
      reviewedById: record.reviewedById,
      reviewedAt: record.reviewedAt,
      reviewNote: record.reviewNote,
      staffName,
      staffEmail: user?.email,
      departmentName: record.department?.name,
      locationName: record.location?.name,
      reviewedByName,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
