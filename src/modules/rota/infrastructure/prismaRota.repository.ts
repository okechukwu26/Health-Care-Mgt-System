// src/modules/rota/infrastructure/prismaRota.repository.ts
import { prisma } from "../../../shared/kernel/prisma";
import {
  ActiveStaffDto,
  ShiftTemplateProps,
  ShiftType,
} from "../domain/rota.entity";
import {
  CreateShiftTemplateInput,
  RotaRepository,
  ShiftTemplateFilterInput,
  UpdateShiftTemplateInput,
} from "../domain/rota.repository";
import { resolveStaffClinicalInfo } from "../../shift/domain/clinicalRole.helper";

export class PrismaRotaRepository implements RotaRepository {
  private readonly templateInclude = {
    department: { select: { id: true, name: true } },
    location: { select: { id: true, name: true } },
  } as const;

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
        { name: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { department: { name: { contains: q, mode: "insensitive" } } },
        { location: { name: { contains: q, mode: "insensitive" } } },
      ];
    }

    const records = await prisma.shiftTemplate.findMany({
      where,
      include: this.templateInclude,
      orderBy: [{ createdAt: "asc" }],
    });

    return records.map((r: any) => this.mapTemplate(r));
  }

  async findShiftTemplateById(
    tenantId: string,
    id: string,
  ): Promise<ShiftTemplateProps | null> {
    const record = await prisma.shiftTemplate.findFirst({
      where: { tenantId, id, deletedAt: null },
      include: this.templateInclude,
    });

    return record ? this.mapTemplate(record) : null;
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
      include: this.templateInclude,
    });

    return this.mapTemplate(created);
  }

  async updateShiftTemplate(
    tenantId: string,
    id: string,
    data: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps> {
    const updated = await prisma.shiftTemplate.update({
      where: { id },
      data: {
        ...(data.name ? { name: data.name } : {}),
        ...(data.shiftType ? { shiftType: data.shiftType } : {}),
        ...(data.startTime ? { startTime: data.startTime } : {}),
        ...(data.endTime ? { endTime: data.endTime } : {}),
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
      include: this.templateInclude,
    });

    return this.mapTemplate(updated);
  }

  async deleteShiftTemplate(tenantId: string, id: string): Promise<boolean> {
    await prisma.shiftTemplate.updateMany({
      where: { tenantId, id },
      data: {
        isActive: false,
        deletedAt: new Date(),
      },
    });
    return true;
  }

  async seedStandardShiftTemplates(
    tenantId: string,
    locationId: string,
    departmentId: string,
  ): Promise<ShiftTemplateProps[]> {
    if (!locationId || !departmentId) {
      throw new Error(
        "Location and Department are required to seed standard shift templates.",
      );
    }

    const existing = await prisma.shiftTemplate.findMany({
      where: {
        tenantId,
        locationId,
        departmentId,
        deletedAt: null,
      },
    });

    if (existing.length > 0) {
      throw new Error(
        "Standard shift templates have already been seeded for this Location and Department.",
      );
    }

    const standards = [
      {
        name: "Morning Duty",
        shiftType: "MORNING" as ShiftType,
        startTime: "07:00",
        endTime: "15:00",
        color: "#10B981",
        description:
          "Standard morning duty shift covering early clinical care and rounds.",
      },
      {
        name: "Afternoon Duty",
        shiftType: "AFTERNOON" as ShiftType,
        startTime: "14:00",
        endTime: "21:00",
        color: "#F59E0B",
        description:
          "Midday to evening shift ensuring smooth care continuation and clinical handover.",
      },
      {
        name: "Night Duty (Overnight)",
        shiftType: "NIGHT" as ShiftType,
        startTime: "20:00",
        endTime: "08:00",
        color: "#6366F1",
        description:
          "Overnight monitoring and emergency response shift spanning into following morning.",
      },
      {
        name: "On-Call Emergency Duty",
        shiftType: "ON_CALL" as ShiftType,
        startTime: "08:00",
        endTime: "20:00",
        color: "#EC4899",
        description:
          "On-call availability for urgent specialist escalations and acute care.",
      },
    ];

    const createdTemplates: ShiftTemplateProps[] = [];
    for (const item of standards) {
      const created = await prisma.shiftTemplate.create({
        data: {
          tenantId,
          locationId,
          departmentId,
          name: item.name,
          shiftType: item.shiftType,
          startTime: item.startTime,
          endTime: item.endTime,
          color: item.color,
          description: item.description,
          isActive: true,
        },
        include: this.templateInclude,
      });
      createdTemplates.push(this.mapTemplate(created));
    }

    return createdTemplates;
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

  private mapTemplate(record: any): ShiftTemplateProps {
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
}
