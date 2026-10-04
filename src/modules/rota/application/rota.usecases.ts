// src/modules/rota/application/rota.usecases.ts
import {
  ActiveStaffDto,
  calculateShiftDatetimes,
  DEFAULT_SHIFT_TIMES,
  ShiftTemplatePreset,
  ShiftTemplateProps,
  ShiftType,
} from "../domain/rota.entity";
import {
  AutoGenerateRotaInput,
  AutoGenerateRotaResult,
  CreateShiftTemplateInput,
  RotaRepository,
  SendRotaNotificationInput,
  ShiftTemplateFilterInput,
  UpdateShiftTemplateInput,
} from "../domain/rota.repository";
import { RotaEmailService } from "./rotaEmail.service";
import { ShiftRepository } from "../../shift/domain/shift.repository";
import { ShiftProps } from "../../shift/domain/shift.entity";

export class RotaUseCases {
  constructor(
    private readonly rotaRepo: RotaRepository,
    private readonly shiftRepo: ShiftRepository,
    private readonly emailService: RotaEmailService,
  ) {}

  getPresetShiftTemplates(): ShiftTemplatePreset[] {
    return [
      {
        name: "Morning Duty",
        shiftType: "MORNING",
        startTime: "07:00",
        endTime: "15:00",
        color: "#10B981",
        description:
          "Standard early clinical day shift covering morning patient rounds and handover.",
      },
      {
        name: "Afternoon Duty",
        shiftType: "AFTERNOON",
        startTime: "14:00",
        endTime: "21:00",
        color: "#F59E0B",
        description:
          "Midday to evening shift ensuring smooth care continuation and visiting hours.",
      },
      {
        name: "Night Duty (Overnight)",
        shiftType: "NIGHT",
        startTime: "20:00",
        endTime: "08:00",
        color: "#6366F1",
        description:
          "Full overnight clinical monitoring and emergency response shift spanning into next morning.",
      },
      {
        name: "On-Call Emergency Duty",
        shiftType: "ON_CALL",
        startTime: "08:00",
        endTime: "20:00",
        color: "#EC4899",
        description:
          "Specialist standby availability for urgent escalations and surgical emergencies.",
      },
    ];
  }

  async getShiftTemplates(
    tenantId: string,
    filter?: Omit<ShiftTemplateFilterInput, "tenantId">,
  ): Promise<ShiftTemplateProps[]> {
    return this.rotaRepo.findShiftTemplates({
      ...filter,
      tenantId,
    });
  }

  async getShiftTemplateById(
    tenantId: string,
    id: string,
  ): Promise<ShiftTemplateProps> {
    const template = await this.rotaRepo.findShiftTemplateById(tenantId, id);
    if (!template) {
      throw new Error(`Shift template ${id} not found`);
    }
    return template;
  }

  async createShiftTemplate(
    tenantId: string,
    data: Omit<CreateShiftTemplateInput, "tenantId">,
  ): Promise<ShiftTemplateProps> {
    return this.rotaRepo.createShiftTemplate({
      ...data,
      tenantId,
    });
  }

  async updateShiftTemplate(
    tenantId: string,
    id: string,
    data: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps> {
    return this.rotaRepo.updateShiftTemplate(tenantId, id, data);
  }

  async deleteShiftTemplate(tenantId: string, id: string): Promise<boolean> {
    return this.rotaRepo.deleteShiftTemplate(tenantId, id);
  }

  async seedStandardShiftTemplates(
    tenantId: string,
    locationId: string,
    departmentId: string,
  ): Promise<ShiftTemplateProps[]> {
    return this.rotaRepo.seedStandardShiftTemplates(
      tenantId,
      locationId,
      departmentId,
    );
  }

  async getActiveStaff(
    tenantId: string,
    departmentId?: string,
    locationId?: string,
  ): Promise<ActiveStaffDto[]> {
    return this.rotaRepo.getActiveStaffForRota(
      tenantId,
      departmentId,
      locationId,
    );
  }

  async autoGenerateRota(
    tenantId: string,
    assignedById: string,
    input: Omit<AutoGenerateRotaInput, "tenantId">,
    tenantName = "Healthcare Network",
  ): Promise<AutoGenerateRotaResult> {
    let staffList = await this.rotaRepo.getActiveStaffForRota(
      tenantId,
      input.departmentId || undefined,
      input.locationId || undefined,
    );

    if (input.staffUserIds && input.staffUserIds.length > 0) {
      staffList = staffList.filter((s) =>
        input.staffUserIds!.includes(s.userId),
      );
    }

    if (staffList.length === 0) {
      throw new Error(
        "No active clinical staff found matching the selected criteria to generate rota.",
      );
    }

    const availableTemplates = await this.rotaRepo.findShiftTemplates({
      tenantId,
      isActive: true,
      departmentId: input.departmentId || undefined,
      locationId: input.locationId || undefined,
    });

    const shiftTypesToSchedule: ShiftType[] = input.shiftTypes?.length
      ? input.shiftTypes
      : (["MORNING", "AFTERNOON", "NIGHT"] as ShiftType[]);

    const startDate = new Date(input.startDate);
    const endDate = new Date(input.endDate);

    if (endDate < startDate) {
      throw new Error("End date must be greater than or equal to start date.");
    }

    const createdShifts: ShiftProps[] = [];
    const shiftTypeBreakdown: Record<ShiftType, number> = {
      MORNING: 0,
      AFTERNOON: 0,
      NIGHT: 0,
      ON_CALL: 0,
    };
    let unassignedSlots = 0;
    let staffIndex = 0;

    const staffShiftsCount: Record<string, number> = {};
    staffList.forEach((s) => {
      staffShiftsCount[s.userId] = 0;
    });

    const currentDate = new Date(startDate);
    while (currentDate <= endDate) {
      const shiftDateStr = currentDate.toISOString().slice(0, 10);

      for (const shiftType of shiftTypesToSchedule) {
        const slotsNeeded = input.slotsPerShift?.[shiftType] ?? 1;
        const matchingTemplate = availableTemplates.find(
          (t) => t.shiftType === shiftType,
        );

        const startTime =
          matchingTemplate?.startTime ||
          DEFAULT_SHIFT_TIMES[shiftType].startTime;
        const endTime =
          matchingTemplate?.endTime || DEFAULT_SHIFT_TIMES[shiftType].endTime;

        const { startsAt, endsAt } = calculateShiftDatetimes(
          shiftDateStr,
          startTime,
          endTime,
        );

        for (let slot = 0; slot < slotsNeeded; slot++) {
          let assignedStaff: ActiveStaffDto | null = null;
          let attempts = 0;

          while (attempts < staffList.length) {
            const candidate = staffList[staffIndex % staffList.length];
            staffIndex++;
            attempts++;

            if (!candidate) continue;

            // Check overlap
            const conflicts = await this.shiftRepo.findConflictingShifts(
              tenantId,
              candidate.userId,
              startsAt,
              endsAt,
            );

            if (conflicts.length === 0) {
              assignedStaff = candidate;
              staffShiftsCount[candidate.userId] =
                (staffShiftsCount[candidate.userId] || 0) + 1;
              break;
            }
          }

          if (assignedStaff) {
            const shift = await this.shiftRepo.createShift({
              tenantId,
              shiftTemplateId: matchingTemplate?.id || null,
              userId: assignedStaff.userId,
              membershipId: assignedStaff.membershipId,
              staffProfileId: assignedStaff.staffProfileId || null,
              assignedById,
              departmentId:
                input.departmentId || matchingTemplate?.departmentId || null,
              locationId:
                input.locationId || matchingTemplate?.locationId || null,
              shiftType,
              status: "SCHEDULED",
              shiftDate: shiftDateStr,
              startTime,
              endTime,
              startsAt,
              endsAt,
              wardOrLocation: input.wardOrLocation || null,
              notes: `Auto-generated rota assignment (${shiftType})`,
            });

            createdShifts.push(shift);
            shiftTypeBreakdown[shiftType] =
              (shiftTypeBreakdown[shiftType] || 0) + 1;
          } else {
            unassignedSlots++;
          }
        }
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    if (input.notifyStaff && createdShifts.length > 0) {
      await this.sendRotaNotifications(
        tenantId,
        {
          tenantId,
          startDate: input.startDate,
          endDate: input.endDate,
          departmentId: input.departmentId || undefined,
        },
        tenantName,
      );
    }

    return {
      totalShiftsCreated: createdShifts.length,
      dateRange: { start: input.startDate, end: input.endDate },
      shifts: createdShifts,
      staffCount: staffList.length,
      shiftTypeBreakdown,
      unassignedSlots,
    };
  }

  async sendRotaNotifications(
    tenantId: string,
    filter: SendRotaNotificationInput,
    tenantName = "Healthcare Facility",
  ): Promise<{ sentCount: number }> {
    const shifts = await this.shiftRepo.findShifts({
      tenantId,
      startDate: filter.startDate || undefined,
      endDate: filter.endDate || undefined,
      departmentId: filter.departmentId || undefined,
    });

    if (shifts.length === 0) {
      return { sentCount: 0 };
    }

    const staffMap = new Map<
      string,
      {
        email: string;
        name: string;
        shifts: ShiftProps[];
      }
    >();

    for (const shift of shifts) {
      if (!shift.staffEmail) continue;

      const existing = staffMap.get(shift.userId) || {
        email: shift.staffEmail,
        name: shift.staffName || "Staff Member",
        shifts: [],
      };

      existing.shifts.push(shift);
      staffMap.set(shift.userId, existing);
    }

    let sentCount = 0;
    const periodLabel = filter.startDate && filter.endDate ? `${filter.startDate} to ${filter.endDate}` : "Upcoming Schedule";

    for (const [, recipient] of staffMap.entries()) {
      try {
        await this.emailService.sendRotaSummaryEmail({
          staffEmail: recipient.email,
          staffName: recipient.name,
          periodLabel,
          shifts: recipient.shifts,
          tenantName,
        });
        sentCount++;
      } catch (err) {
        console.error(
          `[Rota] Failed to send email to ${recipient.email}:`,
          err,
        );
      }
    }

    return { sentCount };
  }
}
