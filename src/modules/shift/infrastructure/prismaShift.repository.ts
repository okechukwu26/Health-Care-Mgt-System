// src/modules/shift/infrastructure/prismaShift.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  ActiveStaffDto,
  calculateShiftDatetimes,
  checkIntervalOverlap,
  ShiftProps,
  ShiftStatus,
  ShiftSwapRequestProps,
  ShiftType,
  SwapStatus,
} from "../domain/shift.entity";
import { resolveStaffClinicalInfo } from "../domain/clinicalRole.helper";
import {
  CreateShiftInput,
  CreateSwapRequestInput,
  ShiftFilterInput,
  ShiftRepository,
  UpdateShiftInput,
} from "../domain/shift.repository";

export class PrismaShiftRepository implements ShiftRepository {
  private readonly shiftInclude = {
    shiftTemplate: { select: { id: true, name: true, color: true } },
    user: {
      select: { id: true, firstName: true, lastName: true, email: true },
    },
    membership: {
      select: { id: true, status: true },
    },
    department: { select: { id: true, name: true } },
    location: { select: { id: true, name: true } },
    assignedBy: { select: { id: true, firstName: true, lastName: true } },
  } as const;

  async findShifts(filter: ShiftFilterInput): Promise<ShiftProps[]> {
    const where: any = {
      tenantId: filter.tenantId,
      deletedAt: null,
    };

    if (filter.shiftTemplateId) where.shiftTemplateId = filter.shiftTemplateId;
    if (filter.userId) where.userId = filter.userId;
    if (filter.membershipId) where.membershipId = filter.membershipId;
    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.shiftType) where.shiftType = filter.shiftType;
    if (filter.status) where.status = filter.status;
    if (filter.isOpen !== undefined) where.isOpen = filter.isOpen;
    if (filter.isExtraShift !== undefined)
      where.isExtraShift = filter.isExtraShift;

    if (filter.startDate || filter.endDate) {
      where.shiftDate = {};
      if (filter.startDate) where.shiftDate.gte = new Date(filter.startDate);
      if (filter.endDate) where.shiftDate.lte = new Date(filter.endDate);
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { role: { contains: q } },
        { wardOrLocation: { contains: q } },
        { notes: { contains: q } },
        {
          user: {
            OR: [
              { firstName: { contains: q } },
              { lastName: { contains: q } },
              { email: { contains: q } },
            ],
          },
        },
        { shiftTemplate: { name: { contains: q } } },
        { department: { name: { contains: q } } },
        { location: { name: { contains: q } } },
      ];
    }

    const records = await prisma.shift.findMany({
      where,
      include: this.shiftInclude,
      orderBy: [{ shiftDate: "asc" }, { startsAt: "asc" }],
    });

    return records.map((r: any) => this.mapPrismaShift(r));
  }

  async findShiftById(
    tenantId: string,
    id: string,
  ): Promise<ShiftProps | null> {
    const record = await prisma.shift.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.shiftInclude,
    });
    return record ? this.mapPrismaShift(record) : null;
  }
  async findShiftsByIds(
    tenantId: string,
    id: string[],
  ): Promise<ShiftProps[] | []> {
    const records = await prisma.shift.findMany({
      where: {
        tenantId,
        id: {
          in: id,
        },
        deletedAt: null,
      },
      include: this.shiftInclude,
    });
    return records.length
      ? records.map((record) => this.mapPrismaShift(record))
      : [];
  }

  async findConflictingShifts(
    tenantId: string,
    userId: string,
    startsAt: Date,
    endsAt: Date,
    excludeShiftId?: string,
  ): Promise<ShiftProps[]> {
    const records = await prisma.shift.findMany({
      where: {
        tenantId,
        userId,
        status: { in: ["SCHEDULED", "CONFIRMED", "SWAP_REQUESTED"] },
        deletedAt: null,
        ...(excludeShiftId ? { id: { not: excludeShiftId } } : {}),
      },
      include: this.shiftInclude,
    });

    return records
      .filter((r: any) =>
        checkIntervalOverlap(startsAt, endsAt, r.startsAt, r.endsAt),
      )
      .map((r: any) => this.mapPrismaShift(r));
  }

  async createShift(data: CreateShiftInput): Promise<ShiftProps> {
    let membershipId = data.membershipId;
    let staffProfileId = data.staffProfileId;

    if (!membershipId) {
      const membership = await prisma.membership.findFirst({
        where: {
          tenantId: data.tenantId,
          userId: data.userId,
          status: "ACTIVE",
        },
        include: { staffProfile: true },
      });
      membershipId = membership?.id || undefined;
      staffProfileId =
        staffProfileId || membership?.staffProfile?.id || undefined;
    }

    if (!membershipId) {
      throw new Error(`Active membership not found for user ${data.userId}`);
    }

    let shiftType = data.shiftType || "MORNING";
    let startTime = data.startTime || "07:00";
    let endTime = data.endTime || "15:00";
    let template: any = null;

    if (data.shiftTemplateId) {
      template = await prisma.shiftTemplate.findFirst({
        where: {
          tenantId: data.tenantId,
          id: data.shiftTemplateId,
          deletedAt: null,
        },
      });
      if (template) {
        shiftType = template.shiftType as ShiftType;
        startTime = template.startTime;
        endTime = template.endTime;
      }
    }

    let startsAt = data.startsAt;
    let endsAt = data.endsAt;

    if (!startsAt || !endsAt) {
      const dt = calculateShiftDatetimes(data.shiftDate, startTime, endTime);
      startsAt = dt.startsAt;
      endsAt = dt.endsAt;
    }

    const departmentId = data.departmentId || template?.departmentId;
    const locationId = data.locationId || template?.locationId;

    if (!locationId || !departmentId) {
      throw new Error(
        "Location and Department are required to assign a duty shift.",
      );
    }

    const created = await prisma.shift.create({
      data: {
        tenantId: data.tenantId,
        shiftTemplateId: data.shiftTemplateId || null,
        userId: data.userId,
        membershipId,
        staffProfileId: staffProfileId || null,
        assignedById: data.assignedById || null,
        departmentId,
        locationId,
        shiftType,
        status: data.status || "SCHEDULED",
        shiftDate: new Date(data.shiftDate),
        timezone: data.timezone || "UTC",
        startsAt,
        endsAt,
        isExtraShift: data.isExtraShift || false,
        isOpen: data.isOpen || false,
        role: data.role || null,
        wardOrLocation: data.wardOrLocation || null,
        notes: data.notes || null,
      },
      include: this.shiftInclude,
    });

    return this.mapPrismaShift(created);
  }

  async createManyShifts(dataList: CreateShiftInput[]): Promise<ShiftProps[]> {
    const results: ShiftProps[] = [];
    for (const item of dataList) {
      const created = await this.createShift(item);
      results.push(created);
    }
    return results;
  }

  async updateShift(
    tenantId: string,
    id: string,
    data: UpdateShiftInput,
  ): Promise<ShiftProps> {
    const current = await prisma.shift.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: { shiftTemplate: true },
    });

    if (!current) {
      throw new Error(`Shift ${id} not found`);
    }

    const shiftDateStr = data.shiftDate
      ? data.shiftDate
      : current.shiftDate.toISOString().slice(0, 10);

    const currentStartTime = current.startsAt.toISOString().slice(11, 16);
    const currentEndTime = current.endsAt.toISOString().slice(11, 16);

    const startTime = data.startTime || currentStartTime;
    const endTime = data.endTime || currentEndTime;

    let startsAt = data.startsAt;
    let endsAt = data.endsAt;

    if (!startsAt || !endsAt) {
      const dt = calculateShiftDatetimes(shiftDateStr, startTime, endTime);
      startsAt = dt.startsAt;
      endsAt = dt.endsAt;
    }

    let membershipId: string | undefined = undefined;
    let staffProfileId: string | undefined = undefined;

    if (data.userId && data.userId !== current.userId) {
      const membership = await prisma.membership.findFirst({
        where: { tenantId, userId: data.userId, status: "ACTIVE" },
        include: { staffProfile: true },
      });
      membershipId = membership?.id;
      staffProfileId = membership?.staffProfile?.id;
    }

    const updated = await prisma.shift.update({
      where: { id },
      data: {
        ...(data.shiftTemplateId !== undefined
          ? { shiftTemplateId: data.shiftTemplateId }
          : {}),
        ...(data.userId ? { userId: data.userId } : {}),
        ...(membershipId ? { membershipId } : {}),
        ...(staffProfileId !== undefined ? { staffProfileId } : {}),
        ...(data.departmentId !== undefined
          ? { departmentId: data.departmentId }
          : {}),
        ...(data.locationId !== undefined
          ? { locationId: data.locationId }
          : {}),
        ...(data.shiftType ? { shiftType: data.shiftType } : {}),
        ...(data.status ? { status: data.status } : {}),
        shiftDate: new Date(shiftDateStr),
        startsAt,
        endsAt,
        ...(data.role !== undefined ? { role: data.role } : {}),
        ...(data.wardOrLocation !== undefined
          ? { wardOrLocation: data.wardOrLocation }
          : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.isOpen !== undefined ? { isOpen: data.isOpen } : {}),
        ...(data.isExtraShift !== undefined
          ? { isExtraShift: data.isExtraShift }
          : {}),
      },
      include: this.shiftInclude,
    });

    return this.mapPrismaShift(updated);
  }

  async deleteShift(tenantId: string, id: string): Promise<boolean> {
    await prisma.shift.updateMany({
      where: { tenantId, id },
      data: {
        status: "CANCELLED",
        deletedAt: new Date(),
      },
    });
    return true;
  }

  async findOpenShifts(filter: ShiftFilterInput): Promise<ShiftProps[]> {
    return this.findShifts({ ...filter, isOpen: true, status: "SCHEDULED" });
  }

  async claimShift(
    tenantId: string,
    shiftId: string,
    userId: string,
  ): Promise<ShiftProps> {
    const membership = await prisma.membership.findFirst({
      where: { tenantId, userId, status: "ACTIVE" },
      include: { staffProfile: true },
    });
    if (!membership) {
      throw new Error("Active membership required to claim a shift");
    }

    const result = await prisma.shift.updateMany({
      where: { tenantId, id: shiftId, isOpen: true, deletedAt: null },
      data: {
        userId,
        membershipId: membership.id,
        staffProfileId: membership.staffProfile?.id ?? null,
        isOpen: false,
        isExtraShift: true,
        claimedAt: new Date(),
        status: "CONFIRMED",
      },
    });

    if (!result.count) {
      throw new Error("Open shift not found or already claimed");
    }

    return (await this.findShiftById(tenantId, shiftId))!;
  }

  async transferShift(
    tenantId: string,
    shiftId: string,
    targetUserId: string,
    transferNotes?: string,
  ): Promise<ShiftProps> {
    const shift = await prisma.shift.findFirst({
      where: { tenantId, id: shiftId, deletedAt: null },
    });

    if (!shift) {
      throw new Error("Shift entry not found");
    }

    const targetMembership = await prisma.membership.findFirst({
      where: { tenantId, userId: targetUserId, status: "ACTIVE" },
      include: { staffProfile: true },
    });

    if (!targetMembership) {
      throw new Error(
        "Target staff member does not have an active membership in this facility",
      );
    }

    const updatedNotes = transferNotes
      ? shift.notes
        ? `${shift.notes}\n[Transferred: ${transferNotes}]`
        : `[Transferred: ${transferNotes}]`
      : shift.notes;

    await prisma.shift.update({
      where: { id: shiftId },
      data: {
        userId: targetUserId,
        membershipId: targetMembership.id,
        staffProfileId: targetMembership.staffProfile?.id ?? null,
        status: "SCHEDULED",
        notes: updatedNotes,
      },
    });

    return (await this.findShiftById(tenantId, shiftId))!;
  }

  // ==========================================
  // SWAP REQUESTS
  // ==========================================
  async createSwapRequest(
    data: CreateSwapRequestInput,
  ): Promise<ShiftSwapRequestProps> {
    const created = await prisma.$transaction(async (tx) => {
      const swap = await tx.shiftSwapRequest.create({
        data: {
          tenantId: data.tenantId,
          shiftId: data.shiftId,
          requestedById: data.requestedById,
          targetUserId: data.targetUserId || null,
          status: "PENDING_PEER",
          reason: data.reason || null,
        },
        include: {
          requestedBy: {
            select: { firstName: true, lastName: true, email: true },
          },
          targetUser: {
            select: { firstName: true, lastName: true, email: true },
          },
          shift: {
            include: this.shiftInclude,
          },
        },
      });

      await tx.shift.update({
        where: { id: data.shiftId },
        data: { status: "SWAP_REQUESTED" },
      });

      return swap;
    });

    return this.mapSwap(created);
  }

  async findSwapRequests(
    tenantId: string,
    filter?: {
      userId?: string;
      targetUserId?: string;
      status?: SwapStatus;
      shiftId?: string;
    },
  ): Promise<ShiftSwapRequestProps[]> {
    const where: any = { tenantId };
    if (filter?.userId) where.requestedById = filter.userId;
    if (filter?.targetUserId) where.targetUserId = filter.targetUserId;
    if (filter?.status) where.status = filter.status;
    if (filter?.shiftId) where.shiftId = filter.shiftId;

    const records = await prisma.shiftSwapRequest.findMany({
      where,
      include: {
        requestedBy: {
          select: { firstName: true, lastName: true, email: true },
        },
        targetUser: {
          select: { firstName: true, lastName: true, email: true },
        },
        approvedBy: {
          select: { firstName: true, lastName: true, email: true },
        },
        shift: {
          include: this.shiftInclude,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return records.map((r) => this.mapSwap(r));
  }

  async findSwapRequestById(
    tenantId: string,
    id: string,
  ): Promise<ShiftSwapRequestProps | null> {
    const record = await prisma.shiftSwapRequest.findFirst({
      where: { tenantId, id },
      include: {
        requestedBy: {
          select: { firstName: true, lastName: true, email: true },
        },
        targetUser: {
          select: { firstName: true, lastName: true, email: true },
        },
        approvedBy: {
          select: { firstName: true, lastName: true, email: true },
        },
        shift: {
          include: this.shiftInclude,
        },
      },
    });

    return record ? this.mapSwap(record) : null;
  }

  async acceptSwapRequest(
    tenantId: string,
    id: string,
    targetUserId: string,
  ): Promise<ShiftSwapRequestProps> {
    const swap = await prisma.shiftSwapRequest.findFirst({
      where: { tenantId, id, status: "PENDING_PEER" },
    });
    if (!swap)
      throw new Error("Swap request not found or not in pending peer status");

    const updated = await prisma.shiftSwapRequest.update({
      where: { id },
      data: {
        targetUserId,
        acceptedAt: new Date(),
        status: "PENDING_APPROVAL",
      },
      include: {
        requestedBy: {
          select: { firstName: true, lastName: true, email: true },
        },
        targetUser: {
          select: { firstName: true, lastName: true, email: true },
        },
        shift: {
          include: this.shiftInclude,
        },
      },
    });

    return this.mapSwap(updated);
  }

  async decideSwapRequest(
    tenantId: string,
    id: string,
    approvedById: string,
    decision: "APPROVED" | "REJECTED",
    rejectionReason?: string,
  ): Promise<ShiftSwapRequestProps> {
    const swap = await prisma.shiftSwapRequest.findFirst({
      where: { tenantId, id, status: "PENDING_APPROVAL" },
      include: { shift: true },
    });

    if (!swap) {
      throw new Error(
        "Swap request not found or not in pending supervisor approval status",
      );
    }

    if (decision === "APPROVED") {
      if (!swap.targetUserId) {
        throw new Error(
          "Cannot approve swap request without a designated target user",
        );
      }

      const targetMembership = await prisma.membership.findFirst({
        where: { tenantId, userId: swap.targetUserId, status: "ACTIVE" },
        include: { staffProfile: true },
      });

      if (!targetMembership) {
        throw new Error("Target user active membership not found");
      }

      const result = await prisma.$transaction(async (tx) => {
        const decided = await tx.shiftSwapRequest.update({
          where: { id },
          data: {
            status: "APPROVED",
            approvedById,
            decidedAt: new Date(),
          },
          include: {
            requestedBy: {
              select: { firstName: true, lastName: true, email: true },
            },
            targetUser: {
              select: { firstName: true, lastName: true, email: true },
            },
            approvedBy: {
              select: { firstName: true, lastName: true, email: true },
            },
            shift: {
              include: this.shiftInclude,
            },
          },
        });

        // Reassign shift
        await tx.shift.update({
          where: { id: swap.shiftId },
          data: {
            userId: swap.targetUserId!,
            membershipId: targetMembership.id,
            staffProfileId: targetMembership.staffProfile?.id || null,
            status: "CONFIRMED",
          },
        });

        return decided;
      });

      return this.mapSwap(result);
    } else {
      const rejected = await prisma.$transaction(async (tx) => {
        const decided = await tx.shiftSwapRequest.update({
          where: { id },
          data: {
            status: "REJECTED",
            approvedById,
            decidedAt: new Date(),
            rejectionReason: rejectionReason || null,
          },
          include: {
            requestedBy: {
              select: { firstName: true, lastName: true, email: true },
            },
            targetUser: {
              select: { firstName: true, lastName: true, email: true },
            },
            approvedBy: {
              select: { firstName: true, lastName: true, email: true },
            },
            shift: {
              include: this.shiftInclude,
            },
          },
        });

        await tx.shift.update({
          where: { id: swap.shiftId },
          data: { status: "SCHEDULED" },
        });

        return decided;
      });

      return this.mapSwap(rejected);
    }
  }

  async cancelSwapRequest(
    tenantId: string,
    id: string,
    userId: string,
  ): Promise<ShiftSwapRequestProps> {
    const swap = await prisma.shiftSwapRequest.findFirst({
      where: { tenantId, id, requestedById: userId },
    });
    if (!swap) throw new Error("Swap request not found");

    const updated = await prisma.$transaction(async (tx) => {
      const res = await tx.shiftSwapRequest.update({
        where: { id },
        data: { status: "CANCELLED" },
        include: {
          requestedBy: {
            select: { firstName: true, lastName: true, email: true },
          },
          targetUser: {
            select: { firstName: true, lastName: true, email: true },
          },
          shift: {
            include: this.shiftInclude,
          },
        },
      });

      await tx.shift.update({
        where: { id: swap.shiftId },
        data: { status: "SCHEDULED" },
      });

      return res;
    });

    return this.mapSwap(updated);
  }

  async declineSwapRequest(
    tenantId: string,
    id: string,
    userId: string,
    reason?: string,
  ): Promise<ShiftSwapRequestProps> {
    const swap = await prisma.shiftSwapRequest.findFirst({
      where: {
        tenantId,
        id,
        status: "PENDING_PEER",
        OR: [{ targetUserId: userId }, { targetUserId: null }],
      },
    });
    if (!swap) {
      throw new Error("Swap request not found or not in pending peer status");
    }

    const updated = await prisma.$transaction(async (tx) => {
      const res = await tx.shiftSwapRequest.update({
        where: { id },
        data: {
          status: "REJECTED",
          rejectionReason: reason || "Declined by colleague",
          decidedAt: new Date(),
        },
        include: {
          requestedBy: {
            select: { firstName: true, lastName: true, email: true },
          },
          targetUser: {
            select: { firstName: true, lastName: true, email: true },
          },
          shift: {
            include: this.shiftInclude,
          },
        },
      });

      await tx.shift.update({
        where: { id: swap.shiftId },
        data: { status: "SCHEDULED" },
      });

      return res;
    });

    return this.mapSwap(updated);
  }

  async getActiveStaffForRota(
    tenantId: string,
    departmentId?: string,
    locationId?: string,
  ): Promise<ActiveStaffDto[]> {
    const where: any = {
      tenantId,
      status: "ACTIVE",
    };

    if (departmentId) {
      where.OR = [
        { primaryDepartmentId: departmentId },
        { staffProfile: { departmentId } },
      ];
    }

    if (locationId) {
      where.OR = [
        { primaryLocationId: locationId },
        { staffProfile: { locationId } },
      ];
    }

    const memberships = await prisma.membership.findMany({
      where,
      include: {
        user: true,
        staffProfile: true,
        primaryDepartment: true,
        primaryLocation: true,
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    const activeStaff: ActiveStaffDto[] = [];

    for (const m of memberships) {
      const { isEligibleForShift, clinicalRole } = resolveStaffClinicalInfo(m);
      if (!isEligibleForShift) {
        continue;
      }

      activeStaff.push({
        userId: m.user.id,
        membershipId: m.id,
        staffProfileId: m.staffProfile?.id || undefined,
        firstName: m.user.firstName,
        lastName: m.user.lastName,
        email: m.user.email,
        phone: m.user.phone || undefined,
        role: clinicalRole,
        departmentId:
          m.primaryDepartmentId || m.staffProfile?.departmentId || undefined,
        departmentName: m.primaryDepartment?.name || undefined,
        locationId:
          m.primaryLocationId || m.staffProfile?.locationId || undefined,
        locationName: m.primaryLocation?.name || undefined,
        jobTitle: m.staffProfile?.jobTitle || undefined,
        specialty: m.staffProfile?.specialty || undefined,
      });
    }

    return activeStaff;
  }

  private mapPrismaShift(record: any): ShiftProps {
    const staffName = record.user
      ? `${record.user.firstName} ${record.user.lastName}`.trim()
      : "Unknown Staff";
    const assignedByName = record.assignedBy
      ? `${record.assignedBy.firstName} ${record.assignedBy.lastName}`.trim()
      : undefined;

    const startsAt = new Date(record.startsAt);
    const endsAt = new Date(record.endsAt);
    const startTime = startsAt.toISOString().slice(11, 16);
    const endTime = endsAt.toISOString().slice(11, 16);

    return {
      id: record.id,
      tenantId: record.tenantId,
      shiftTemplateId: record.shiftTemplateId || undefined,
      shiftTemplateName: record.shiftTemplate?.name || undefined,
      shiftColor: record.shiftTemplate?.color || undefined,
      userId: record.userId,
      membershipId: record.membershipId,
      staffProfileId: record.staffProfileId || undefined,
      assignedById: record.assignedById || undefined,
      departmentId: record.departmentId || undefined,
      locationId: record.locationId || undefined,
      shiftType: record.shiftType as ShiftType,
      status: record.status as ShiftStatus,
      isExtraShift: record.isExtraShift,
      isOpen: record.isOpen,
      claimedAt: record.claimedAt,
      shiftDate: record.shiftDate,
      timezone: record.timezone,
      startsAt,
      endsAt,
      startTime,
      endTime,
      role: record.role || undefined,
      wardOrLocation: record.wardOrLocation || undefined,
      notes: record.notes || undefined,
      staffName,
      staffEmail: record.user?.email || undefined,
      departmentName: record.department?.name || undefined,
      locationName: record.location?.name || undefined,
      assignedByName,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      deletedAt: record.deletedAt,
    };
  }

  private mapSwap(record: any): ShiftSwapRequestProps {
    return {
      id: record.id,
      tenantId: record.tenantId,
      shiftId: record.shiftId,
      requestedById: record.requestedById,
      targetUserId: record.targetUserId || undefined,
      status: record.status as SwapStatus,
      reason: record.reason || undefined,
      acceptedAt: record.acceptedAt || undefined,
      approvedById: record.approvedById || undefined,
      decidedAt: record.decidedAt || undefined,
      rejectionReason: record.rejectionReason || undefined,
      expiresAt: record.expiresAt || undefined,
      requestedByName: record.requestedBy
        ? `${record.requestedBy.firstName} ${record.requestedBy.lastName}`.trim()
        : undefined,
      requestedByEmail: record.requestedBy?.email,
      targetUserName: record.targetUser
        ? `${record.targetUser.firstName} ${record.targetUser.lastName}`.trim()
        : undefined,
      targetUserEmail: record.targetUser?.email,
      approvedByName: record.approvedBy
        ? `${record.approvedBy.firstName} ${record.approvedBy.lastName}`.trim()
        : undefined,
      shift: record.shift ? this.mapPrismaShift(record.shift) : undefined,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
