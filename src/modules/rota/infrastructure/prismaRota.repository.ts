// src/modules/rota/infrastructure/prismaRota.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  ActiveStaffDto,
  AttendanceClockMethod,
  AttendanceStatus,
  calculateShiftDatetimes,
  CalendarProps,
  DEFAULT_SHIFT_TIMES,
  ShiftProps,
  ShiftAttendanceProps,
  ShiftEodReportProps,
  ShiftStatus,
  ShiftTemplateProps,
  ShiftType,
  IncidentSeverity,
} from "../domain/rota.entity";
import {
  CreateShiftInput,
  CreateAttendanceInput,
  CreateEodReportInput,
  AttendanceFilterInput,
  EodReportFilterInput,
  CreateShiftTemplateInput,
  RotaRepository,
  ShiftFilterInput,
  ShiftTemplateFilterInput,
  UpdateShiftInput,
  UpdateAttendanceInput,
  UpdateEodReportInput,
  UpdateShiftTemplateInput,
} from "../domain/rota.repository";

export class PrismaRotaRepository implements RotaRepository {
  // ==========================================
  // SHIFT TEMPLATES (Time-Specific Shifts)
  // ==========================================
  async findShiftTemplates(
    filter: ShiftTemplateFilterInput,
  ): Promise<ShiftTemplateProps[]> {
    const where: any = {
      tenantId: filter.tenantId,
      deletedAt: null,
    };

    if (filter.departmentId) where.departmentId = filter.departmentId;
    if (filter.locationId) where.locationId = filter.locationId;
    if (filter.shiftType) where.shiftType = filter.shiftType;
    if (filter.isActive !== undefined) where.isActive = filter.isActive;

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { name: { contains: q } },
        { description: { contains: q } },
        { department: { name: { contains: q } } },
      ];
    }

    const records = await prisma.shiftTemplate.findMany({
      where,
      include: {
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
      },
      orderBy: [{ createdAt: "asc" }],
    });

    return records.map((r: any) => ({
      id: r.id,
      tenantId: r.tenantId,
      name: r.name,
      shiftType: r.shiftType as ShiftType,
      startTime: r.startTime,
      endTime: r.endTime,
      color: r.color || undefined,
      departmentId: r.departmentId || undefined,
      departmentName: r.department?.name || undefined,
      locationId: r.locationId || undefined,
      locationName: r.location?.name || undefined,
      description: r.description || undefined,
      isActive: r.isActive,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: r.deletedAt,
    }));
  }

  async findShiftTemplateById(
    tenantId: string,
    id: string,
  ): Promise<ShiftTemplateProps | null> {
    const record = await prisma.shiftTemplate.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: {
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
      },
    });

    if (!record) return null;

    return {
      id: record.id,
      tenantId: record.tenantId,
      name: record.name,
      shiftType: record.shiftType as ShiftType,
      startTime: record.startTime,
      endTime: record.endTime,
      color: record.color || undefined,
      departmentId: record.departmentId || undefined,
      departmentName: record.department?.name || undefined,
      locationId: record.locationId || undefined,
      locationName: record.location?.name || undefined,
      description: record.description || undefined,
      isActive: record.isActive,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      deletedAt: record.deletedAt,
    };
  }

  async createShiftTemplate(
    data: CreateShiftTemplateInput,
  ): Promise<ShiftTemplateProps> {
    const created = await prisma.shiftTemplate.create({
      data: {
        tenantId: data.tenantId,
        name: data.name,
        shiftType: data.shiftType,
        startTime: data.startTime,
        endTime: data.endTime,
        color: data.color || "#3B82F6",
        departmentId: data.departmentId || null,
        locationId: data.locationId || null,
        description: data.description || null,
        isActive: data.isActive !== undefined ? data.isActive : true,
      },
      include: {
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
      },
    });

    return {
      id: created.id,
      tenantId: created.tenantId,
      name: created.name,
      shiftType: created.shiftType as ShiftType,
      startTime: created.startTime,
      endTime: created.endTime,
      color: created.color || undefined,
      departmentId: created.departmentId || undefined,
      departmentName: created.department?.name || undefined,
      locationId: created.locationId || undefined,
      locationName: created.location?.name || undefined,
      description: created.description || undefined,
      isActive: created.isActive,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
      deletedAt: created.deletedAt,
    };
  }

  async updateShiftTemplate(
    tenantId: string,
    id: string,
    data: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps> {
    const updated = await prisma.shiftTemplate.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.shiftType !== undefined ? { shiftType: data.shiftType } : {}),
        ...(data.startTime !== undefined ? { startTime: data.startTime } : {}),
        ...(data.endTime !== undefined ? { endTime: data.endTime } : {}),
        ...(data.color !== undefined ? { color: data.color } : {}),
        ...(data.departmentId !== undefined
          ? { departmentId: data.departmentId }
          : {}),
        ...(data.locationId !== undefined
          ? { locationId: data.locationId }
          : {}),
        ...(data.description !== undefined
          ? { description: data.description }
          : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
      },
      include: {
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
      },
    });

    return {
      id: updated.id,
      tenantId: updated.tenantId,
      name: updated.name,
      shiftType: updated.shiftType as ShiftType,
      startTime: updated.startTime,
      endTime: updated.endTime,
      color: updated.color || undefined,
      departmentId: updated.departmentId || undefined,
      departmentName: updated.department?.name || undefined,
      locationId: updated.locationId || undefined,
      locationName: updated.location?.name || undefined,
      description: updated.description || undefined,
      isActive: updated.isActive,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      deletedAt: updated.deletedAt,
    };
  }

  async deleteShiftTemplate(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftTemplate.updateMany({
      where: { tenantId, id },
      data: {
        deletedAt: new Date(),
        isActive: false,
      },
    });
    return true;
  }

  // ==========================================
  // CALENDARS & OVERLAPS
  // ==========================================
  async getOrCreateTenantCalendar(tenantId: string): Promise<CalendarProps> {
    const scopeKey = `tenant:${tenantId}`;
    const existing = await prisma.calendar.findUnique({
      where: { scopeKey },
    });

    if (existing) {
      return {
        id: existing.id,
        tenantId: existing.tenantId,
        userId: existing.userId,
        patientId: existing.patientId,
        scopeKey: existing.scopeKey,
        type: existing.type as any,
        name: existing.name,
        timezone: existing.timezone,
        createdAt: existing.createdAt,
        updatedAt: existing.updatedAt,
      };
    }

    const created = await prisma.calendar.create({
      data: {
        tenantId,
        scopeKey,
        type: "TENANT",
        name: "Facility Main Rota Calendar",
        timezone: "UTC",
      },
    });

    return {
      id: created.id,
      tenantId: created.tenantId,
      userId: created.userId,
      patientId: created.patientId,
      scopeKey: created.scopeKey,
      type: created.type as any,
      name: created.name,
      timezone: created.timezone,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    };
  }

  async getOrCreateStaffCalendar(
    tenantId: string,
    userId: string,
  ): Promise<CalendarProps> {
    const scopeKey = `staff:${tenantId}:${userId}`;
    const existing = await prisma.calendar.findUnique({
      where: { scopeKey },
    });

    if (existing) {
      return {
        id: existing.id,
        tenantId: existing.tenantId,
        userId: existing.userId,
        patientId: existing.patientId,
        scopeKey: existing.scopeKey,
        type: existing.type as any,
        name: existing.name,
        timezone: existing.timezone,
        createdAt: existing.createdAt,
        updatedAt: existing.updatedAt,
      };
    }

    const created = await prisma.calendar.create({
      data: {
        tenantId,
        userId,
        scopeKey,
        type: "STAFF",
        name: "Staff Duty Calendar",
        timezone: "UTC",
      },
    });

    return {
      id: created.id,
      tenantId: created.tenantId,
      userId: created.userId,
      patientId: created.patientId,
      scopeKey: created.scopeKey,
      type: created.type as any,
      name: created.name,
      timezone: created.timezone,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    };
  }

  async checkStaffOverlap(
    tenantId: string,
    userId: string,
    startsAt: Date,
    endsAt: Date,
    excludeShiftId?: string,
  ): Promise<ShiftProps | null> {
    const overlapping = await prisma.shift.findFirst({
      where: {
        tenantId,
        userId,
        deletedAt: null,
        status: {
          notIn: ["CANCELLED", "SWAPPED"],
        },
        ...(excludeShiftId ? { id: { not: excludeShiftId } } : {}),
        // Overlap condition: existing.startsAt < new.endsAt AND existing.endsAt > new.startsAt
        startsAt: { lt: endsAt },
        endsAt: { gt: startsAt },
      },
      include: {
        shiftTemplate: { select: { id: true, name: true, color: true } },
        user: { select: { firstName: true, lastName: true, email: true } },
        department: { select: { name: true } },
        location: { select: { name: true } },
      },
    });

    if (!overlapping) return null;
    return this.mapPrismaShift(overlapping);
  }

  // ==========================================
  // SHIFT ASSIGNMENTS (Date-Specific Rota)
  // ==========================================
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

    if (filter.startDate || filter.endDate) {
      where.shiftDate = {};
      if (filter.startDate) {
        where.shiftDate.gte = new Date(filter.startDate);
      }
      if (filter.endDate) {
        where.shiftDate.lte = new Date(filter.endDate);
      }
    }

    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { user: { firstName: { contains: q } } },
        { user: { lastName: { contains: q } } },
        { user: { email: { contains: q } } },
        { role: { contains: q } },
        { wardOrLocation: { contains: q } },
        { department: { name: { contains: q } } },
        { shiftTemplate: { name: { contains: q } } },
      ];
    }

    const records = await prisma.shift.findMany({
      where,
      include: {
        shiftTemplate: { select: { id: true, name: true, color: true } },
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
        assignedBy: { select: { id: true, firstName: true, lastName: true } },
      },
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
      include: {
        shiftTemplate: { select: { id: true, name: true, color: true } },
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
        assignedBy: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    if (!record) return null;
    return this.mapPrismaShift(record);
  }

  async createShift(data: CreateShiftInput): Promise<ShiftProps> {
    const tenantCalendar = await this.getOrCreateTenantCalendar(data.tenantId);
    const staffCalendar = await this.getOrCreateStaffCalendar(
      data.tenantId,
      data.userId,
    );

    // If shiftTemplateId is given, load template default hours and type
    let template = null;
    if (data.shiftTemplateId) {
      template = await prisma.shiftTemplate.findFirst({
        where: {
          id: data.shiftTemplateId,
          tenantId: data.tenantId,
          deletedAt: null,
        },
      });
    }

    const shiftType = (data.shiftType ||
      template?.shiftType ||
      "MORNING") as ShiftType;
    const defaultTimes = DEFAULT_SHIFT_TIMES[shiftType];
    const startTime =
      data.startTime || template?.startTime || defaultTimes.startTime;
    const endTime = data.endTime || template?.endTime || defaultTimes.endTime;

    const { startsAt, endsAt } = calculateShiftDatetimes(
      data.shiftDate,
      startTime,
      endTime,
    );

    // If membershipId or staffProfileId not given, look them up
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
      if (membership) {
        membershipId = membership.id;
        staffProfileId = staffProfileId || membership.staffProfile?.id;
      }
    }

    const shiftDateObj = new Date(data.shiftDate);

    const created = await prisma.shift.create({
      data: {
        tenantId: data.tenantId,
        tenantCalendarId: tenantCalendar.id,
        staffCalendarId: staffCalendar.id,
        shiftTemplateId: data.shiftTemplateId || null,
        userId: data.userId,
        membershipId: membershipId || null,
        staffProfileId: staffProfileId || null,
        assignedById: data.assignedById || null,
        departmentId: data.departmentId || template?.departmentId || null,
        locationId: data.locationId || template?.locationId || null,
        shiftType,
        status: data.status || "SCHEDULED",
        shiftDate: shiftDateObj,
        startTime,
        endTime,
        startsAt,
        endsAt,
        role: data.role || null,
        wardOrLocation: data.wardOrLocation || null,
        notes: data.notes || null,
      },
      include: {
        shiftTemplate: { select: { id: true, name: true, color: true } },
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
        assignedBy: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    // Create corresponding CalendarEvent in background
    try {
      const durationMinutes = Math.max(
        15,
        Math.round((endsAt.getTime() - startsAt.getTime()) / (1000 * 60)),
      );

      await prisma.calendarEvent.create({
        data: {
          tenantId: data.tenantId,
          calendarId: staffCalendar.id,
          userId: data.userId,
          departmentId: created.departmentId || null,
          locationId: created.locationId || null,
          title: `Shift: ${created.shiftTemplate?.name || shiftType} (${startTime} - ${endTime})`,
          description:
            data.notes || `Assigned to ${data.wardOrLocation || "Ward"}`,
          eventType: "SHIFT",
          startsAt,
          endsAt,
          durationMinutes,
          locationName: data.wardOrLocation || null,
          departmentName: created.department?.name || null,
          metadata: {
            shiftId: created.id,
            shiftTemplateId: created.shiftTemplateId,
            shiftType,
            status: created.status,
          },
        },
      });
    } catch (e) {
      console.error("[prismaRota] error creating calendar event for shift:", e);
    }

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
    const startTime = data.startTime || current.startTime;
    const endTime = data.endTime || current.endTime;

    const { startsAt, endsAt } = calculateShiftDatetimes(
      shiftDateStr,
      startTime,
      endTime,
    );

    const updated = await prisma.shift.update({
      where: { id },
      data: {
        ...(data.shiftTemplateId !== undefined
          ? { shiftTemplateId: data.shiftTemplateId }
          : {}),
        ...(data.userId ? { userId: data.userId } : {}),
        ...(data.departmentId !== undefined
          ? { departmentId: data.departmentId }
          : {}),
        ...(data.locationId !== undefined
          ? { locationId: data.locationId }
          : {}),
        ...(data.shiftType ? { shiftType: data.shiftType } : {}),
        ...(data.status ? { status: data.status } : {}),
        shiftDate: new Date(shiftDateStr),
        startTime,
        endTime,
        startsAt,
        endsAt,
        ...(data.role !== undefined ? { role: data.role } : {}),
        ...(data.wardOrLocation !== undefined
          ? { wardOrLocation: data.wardOrLocation }
          : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.swappedFromUserId !== undefined
          ? { swappedFromUserId: data.swappedFromUserId }
          : {}),
      },
      include: {
        shiftTemplate: { select: { id: true, name: true, color: true } },
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        department: { select: { id: true, name: true } },
        location: { select: { id: true, name: true } },
        assignedBy: { select: { id: true, firstName: true, lastName: true } },
      },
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

    return memberships.map((m: any) => {
      const primaryRole =
        m.roles?.[0]?.role?.name ||
        m.staffProfile?.jobTitle ||
        "Clinical Staff";
      return {
        userId: m.user.id,
        membershipId: m.id,
        staffProfileId: m.staffProfile?.id || undefined,
        firstName: m.user.firstName,
        lastName: m.user.lastName,
        email: m.user.email,
        phone: m.user.phone || undefined,
        role: primaryRole,
        departmentId:
          m.primaryDepartmentId || m.staffProfile?.departmentId || undefined,
        departmentName: m.primaryDepartment?.name || undefined,
        locationId:
          m.primaryLocationId || m.staffProfile?.locationId || undefined,
        locationName: m.primaryLocation?.name || undefined,
        jobTitle: m.staffProfile?.jobTitle || undefined,
        specialty: m.staffProfile?.specialty || undefined,
      };
    });
  }

  async findOpenShifts(filter: ShiftFilterInput): Promise<ShiftProps[]> {
    return this.findShifts({ ...filter, isOpen: true, status: "SCHEDULED" });
  }

  async claimShift(
    tenantId: string,
    shiftId: string,
    userId: string,
  ): Promise<ShiftProps> {
    const calendar = await this.getOrCreateStaffCalendar(tenantId, userId);
    const membership = await prisma.membership.findFirst({
      where: { tenantId, userId, status: "ACTIVE" },
      include: { staffProfile: true },
    });
    const result = await prisma.shift.updateMany({
      where: { tenantId, id: shiftId, isOpen: true, deletedAt: null },
      data: {
        userId,
        staffCalendarId: calendar.id,
        membershipId: membership?.id ?? null,
        staffProfileId: membership?.staffProfile?.id ?? null,
        isOpen: false,
        isExtraShift: true,
        claimedAt: new Date(),
        status: "CONFIRMED",
      },
    });
    if (!result.count)
      throw new Error("Open shift not found or already claimed");
    return (await this.findShiftById(tenantId, shiftId))!;
  }

  async findAttendances(
    filter: AttendanceFilterInput,
  ): Promise<ShiftAttendanceProps[]> {
    const where: any = { tenantId: filter.tenantId, deletedAt: null };
    for (const key of [
      "shiftId",
      "userId",
      "locationId",
      "departmentId",
      "status",
      "isExtraShift",
    ] as const)
      if (filter[key] !== undefined) where[key] = filter[key];
    if (filter.shiftDate) where.shiftDate = new Date(filter.shiftDate);
    if (filter.startDate || filter.endDate)
      where.shiftDate = {
        ...(filter.startDate ? { gte: new Date(filter.startDate) } : {}),
        ...(filter.endDate ? { lte: new Date(filter.endDate) } : {}),
      };
    const records = await prisma.shiftAttendance.findMany({
      where,
      include: this.attendanceInclude,
      orderBy: { clockInTime: "desc" },
    });
    return records.map((record: any) => this.mapAttendance(record));
  }

  async findAttendanceById(
    tenantId: string,
    id: string,
  ): Promise<ShiftAttendanceProps | null> {
    const record = await prisma.shiftAttendance.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.attendanceInclude,
    });
    return record ? this.mapAttendance(record) : null;
  }

  async findActiveAttendanceByUserId(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null> {
    const record = await prisma.shiftAttendance.findFirst({
      where: { tenantId, userId, status: "CLOCKED_IN", deletedAt: null },
      include: this.attendanceInclude,
      orderBy: { clockInTime: "desc" },
    });
    return record ? this.mapAttendance(record) : null;
  }

  async findExpiredClockedInAttendances(
    tenantId?: string,
  ): Promise<ShiftAttendanceProps[]> {
    const now = new Date();
    const cutoff = new Date(now.getTime() - 14 * 60 * 60 * 1000);
    const records = await prisma.shiftAttendance.findMany({
      where: {
        ...(tenantId ? { tenantId } : {}),
        status: "CLOCKED_IN",
        deletedAt: null,
        OR: [
          { shift: { endsAt: { lt: now } } },
          { clockInTime: { lt: cutoff } },
        ],
      },
      include: this.attendanceInclude,
    });
    return records.map((record: any) => this.mapAttendance(record));
  }

  async createAttendance(
    data: CreateAttendanceInput,
  ): Promise<ShiftAttendanceProps> {
    const membership = data.membershipId
      ? null
      : await prisma.membership.findFirst({
          where: {
            tenantId: data.tenantId,
            userId: data.userId,
            status: "ACTIVE",
          },
          include: { staffProfile: true },
        });
    const record = await prisma.shiftAttendance.create({
      data: {
        ...data,
        shiftId: data.shiftId ?? null,
        membershipId: data.membershipId ?? membership?.id ?? null,
        staffProfileId:
          data.staffProfileId ?? membership?.staffProfile?.id ?? null,
        shiftTemplateId: data.shiftTemplateId ?? null,
        locationId: data.locationId ?? null,
        departmentId: data.departmentId ?? null,
        clockInTime: data.clockInTime ?? new Date(),
        clockInMethod: data.clockInMethod ?? "WEB",
        status: data.status ?? "CLOCKED_IN",
        isExtraShift: data.isExtraShift ?? false,
        shiftDate: new Date(data.shiftDate),
        notes: data.notes ?? null,
        ipAddress: data.ipAddress ?? null,
        deviceInfo: data.deviceInfo ?? null,
      },
      include: this.attendanceInclude,
    });
    return this.mapAttendance(record);
  }

  async updateAttendance(
    tenantId: string,
    id: string,
    data: UpdateAttendanceInput,
  ): Promise<ShiftAttendanceProps> {
    const updateData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined),
    );
    const result = await prisma.shiftAttendance.updateMany({
      where: { tenantId, id, deletedAt: null },
      data: updateData,
    });
    if (!result.count) throw new Error("Attendance record not found");
    return (await this.findAttendanceById(tenantId, id))!;
  }

  async deleteAttendance(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftAttendance.updateMany({
      where: { tenantId, id },
      data: { deletedAt: new Date() },
    });
    return true;
  }

  async startAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
    reason?: string,
  ): Promise<ShiftAttendanceProps> {
    const startedAt = new Date();
    await prisma.$transaction([
      prisma.shiftAttendanceBreak.create({
        data: {
          tenantId,
          attendanceId,
          userId,
          startedAt,
          reason: reason || null,
        },
      }),
      prisma.shiftAttendance.update({
        where: { id: attendanceId },
        data: { breakStartedAt: startedAt },
      }),
    ]);
    return (await this.findAttendanceById(tenantId, attendanceId))!;
  }

  async endAttendanceBreak(
    tenantId: string,
    attendanceId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps> {
    const openBreak = await prisma.shiftAttendanceBreak.findFirst({
      where: { tenantId, attendanceId, userId, endedAt: null },
      orderBy: { startedAt: "desc" },
    });
    if (!openBreak) throw new Error("No active break found");
    const endedAt = new Date();
    const durationMinutes = Math.max(
      1,
      Math.round((endedAt.getTime() - openBreak.startedAt.getTime()) / 60_000),
    );
    await prisma.$transaction([
      prisma.shiftAttendanceBreak.update({
        where: { id: openBreak.id },
        data: { endedAt, durationMinutes },
      }),
      prisma.shiftAttendance.update({
        where: { id: attendanceId },
        data: {
          breakStartedAt: null,
          totalBreakMinutes: { increment: durationMinutes },
        },
      }),
    ]);
    return (await this.findAttendanceById(tenantId, attendanceId))!;
  }

  async findEodReports(
    filter: EodReportFilterInput,
  ): Promise<ShiftEodReportProps[]> {
    const where: any = { tenantId: filter.tenantId, deletedAt: null };
    for (const key of [
      "shiftId",
      "attendanceId",
      "userId",
      "handoverToUserId",
      "locationId",
      "departmentId",
      "incidentsOccurred",
      "incidentSeverity",
      "isReviewed",
    ] as const)
      if (filter[key] !== undefined) where[key] = filter[key];
    if (filter.search) {
      const q = filter.search.trim();
      where.OR = [
        { summary: { contains: q } },
        { dutiesCompleted: { contains: q } },
        { pendingTasks: { contains: q } },
        { handoverNotes: { contains: q } },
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
    if (filter.startDate || filter.endDate)
      where.createdAt = {
        ...(filter.startDate ? { gte: new Date(filter.startDate) } : {}),
        ...(filter.endDate ? { lte: new Date(filter.endDate) } : {}),
      };
    const records = await prisma.shiftEodReport.findMany({
      where,
      include: this.eodInclude,
      orderBy: { createdAt: "desc" },
    });
    return records.map((record: any) => this.mapEod(record));
  }

  async findEodReportById(
    tenantId: string,
    id: string,
  ): Promise<ShiftEodReportProps | null> {
    const record = await prisma.shiftEodReport.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.eodInclude,
    });
    return record ? this.mapEod(record) : null;
  }
  async findEodReportByAttendanceId(
    tenantId: string,
    attendanceId: string,
  ): Promise<ShiftEodReportProps | null> {
    const record = await prisma.shiftEodReport.findFirst({
      where: { tenantId, attendanceId, deletedAt: null },
      include: this.eodInclude,
    });
    return record ? this.mapEod(record) : null;
  }
  async createEodReport(
    data: CreateEodReportInput,
  ): Promise<ShiftEodReportProps> {
    const record = await prisma.shiftEodReport.create({
      data: {
        ...data,
        shiftId: data.shiftId ?? null,
        handoverToUserId: data.handoverToUserId ?? null,
        locationId: data.locationId ?? null,
        departmentId: data.departmentId ?? null,
        dutiesCompleted: data.dutiesCompleted ?? null,
        patientsAttendedCount: data.patientsAttendedCount ?? 0,
        patientHighlights: data.patientHighlights ?? null,
        incidentsOccurred: data.incidentsOccurred ?? false,
        incidentSeverity: data.incidentSeverity ?? "NONE",
        incidentDescription: data.incidentDescription ?? null,
        incidentActionTaken: data.incidentActionTaken ?? null,
        equipmentOrSupplyIssues: data.equipmentOrSupplyIssues ?? null,
        pendingTasks: data.pendingTasks ?? null,
        handoverNotes: data.handoverNotes ?? null,
      },
      include: this.eodInclude,
    });
    return this.mapEod(record);
  }
  async updateEodReport(
    tenantId: string,
    id: string,
    data: UpdateEodReportInput,
  ): Promise<ShiftEodReportProps> {
    const updateData = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined),
    );
    const result = await prisma.shiftEodReport.updateMany({
      where: { tenantId, id, deletedAt: null },
      data: updateData,
    });
    if (!result.count) throw new Error("EOD report not found");
    return (await this.findEodReportById(tenantId, id))!;
  }
  async deleteEodReport(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftEodReport.updateMany({
      where: { tenantId, id },
      data: { deletedAt: new Date() },
    });
    return true;
  }

  private readonly attendanceInclude = {
    user: { select: { firstName: true, lastName: true, email: true } },
    department: { select: { name: true } },
    location: { select: { name: true } },
    shiftTemplate: { select: { name: true } },
    shift: { select: { shiftType: true, startsAt: true, endsAt: true } },
    eodReport: true,
    breaks: { orderBy: { startedAt: "desc" } },
  } as const;
  private readonly eodInclude = {
    user: { select: { firstName: true, lastName: true, email: true } },
    handoverTo: { select: { firstName: true, lastName: true } },
    reviewedBy: { select: { firstName: true, lastName: true } },
    department: { select: { name: true } },
    location: { select: { name: true } },
    attendance: true,
    shift: true,
  } as const;
  private mapAttendance(record: any): ShiftAttendanceProps {
    return {
      ...record,
      clockInMethod: record.clockInMethod as AttendanceClockMethod,
      clockOutMethod: record.clockOutMethod as
        AttendanceClockMethod | undefined,
      status: record.status as AttendanceStatus,
      shiftType: record.shift?.shiftType as ShiftType | undefined,
      staffName: record.user
        ? `${record.user.firstName} ${record.user.lastName}`.trim()
        : undefined,
      staffEmail: record.user?.email,
      departmentName: record.department?.name,
      locationName: record.location?.name,
      shiftTemplateName: record.shiftTemplate?.name,
      shiftStartsAt: record.shift?.startsAt,
      shiftEndsAt: record.shift?.endsAt,
      eodReport: record.eodReport ? this.mapEod(record.eodReport) : undefined,
    };
  }
  private mapEod(record: any): ShiftEodReportProps {
    return {
      ...record,
      incidentSeverity: record.incidentSeverity as IncidentSeverity,
      authorName: record.user
        ? `${record.user.firstName} ${record.user.lastName}`.trim()
        : undefined,
      authorEmail: record.user?.email,
      handoverToName: record.handoverTo
        ? `${record.handoverTo.firstName} ${record.handoverTo.lastName}`.trim()
        : undefined,
      reviewedByName: record.reviewedBy
        ? `${record.reviewedBy.firstName} ${record.reviewedBy.lastName}`.trim()
        : undefined,
      departmentName: record.department?.name,
      locationName: record.location?.name,
      shiftDate: record.shift?.shiftDate,
      shiftType: record.shift?.shiftType as ShiftType | undefined,
      clockInTime: record.attendance?.clockInTime,
      clockOutTime: record.attendance?.clockOutTime,
    };
  }

  private mapPrismaShift(record: any): ShiftProps {
    const staffName = record.user
      ? `${record.user.firstName} ${record.user.lastName}`.trim()
      : "Unknown Staff";
    const assignedByName = record.assignedBy
      ? `${record.assignedBy.firstName} ${record.assignedBy.lastName}`.trim()
      : undefined;

    return {
      id: record.id,
      tenantId: record.tenantId,
      tenantCalendarId: record.tenantCalendarId,
      staffCalendarId: record.staffCalendarId,
      shiftTemplateId: record.shiftTemplateId || undefined,
      shiftTemplateName: record.shiftTemplate?.name || undefined,
      shiftColor: record.shiftTemplate?.color || undefined,
      userId: record.userId,
      membershipId: record.membershipId || undefined,
      staffProfileId: record.staffProfileId || undefined,
      assignedById: record.assignedById || undefined,
      swappedFromUserId: record.swappedFromUserId || undefined,
      departmentId: record.departmentId || undefined,
      locationId: record.locationId || undefined,
      shiftType: record.shiftType as ShiftType,
      status: record.status as ShiftStatus,
      shiftDate: record.shiftDate,
      startTime: record.startTime,
      endTime: record.endTime,
      startsAt: record.startsAt,
      endsAt: record.endsAt,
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
}
