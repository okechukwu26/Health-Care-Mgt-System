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
import { ShiftRepository } from "../../shift/domain/shift.repository";
import { ShiftProps } from "../../shift/domain/shift.entity";
import { BadRequestError, NotFoundError } from "../../../errors";

// Move these next to your notifications service if it already exports equivalents.
export interface NotificationRecipient {
  userId: string;
  email: string;
  name: string;
  shiftIds: string[];
}

export interface RotaNotificationService {
  enqueueBatch(input: {
    tenantId: string;
    createdById?: string | undefined;
    periodLabel: string;
    tenantName: string;
    recipients: NotificationRecipient[];
  }): Promise<{ batchId: string | null; queuedCount: number }>;
}

export class RotaUseCases {
  constructor(
    private readonly rotaRepo: RotaRepository,
    private readonly shiftRepo: ShiftRepository,
    private readonly notifications: RotaNotificationService,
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
      throw new NotFoundError(`Shift template ${id} not found`);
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
  ): Promise<AutoGenerateRotaResult & { notificationBatchId: string | null }> {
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
      throw new BadRequestError(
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
      throw new BadRequestError(
        "End date must be greater than or equal to start date.",
      );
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
    let notificationBatchId: string | null = null;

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

            // Check overlap (created shifts are persisted, so they're included)
            const conflicts = await this.shiftRepo.findConflictingShifts(
              tenantId,
              candidate.userId,
              startsAt,
              endsAt,
            );

            if (conflicts.length === 0) {
              assignedStaff = candidate;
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

      // UTC to match the toISOString() above (local setDate can skip/repeat days around DST)
      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
    }

    if (input.notifyStaff && createdShifts.length > 0) {
      const staffById = new Map(staffList.map((s) => [s.userId, s]));
      const shiftIdsByUser = new Map<string, string[]>();
      for (const s of createdShifts) {
        const ids = shiftIdsByUser.get(s.userId) ?? [];
        ids.push(s.id);
        shiftIdsByUser.set(s.userId, ids);
      }

      const recipients: NotificationRecipient[] = [];
      for (const [userId, shiftIds] of shiftIdsByUser) {
        const st = staffById.get(userId);
        if (!st?.email) continue; // nothing to send to
        recipients.push({
          userId,
          email: st.email,
          name: `${st.firstName} ${st.lastName}`.trim() || "Staff Member",
          shiftIds,
        });
      }

      // The shifts already exist; a notification failure must not fail the whole generation.
      if (recipients.length > 0) {
        try {
          const batch = await this.notifications.enqueueBatch({
            tenantId,
            createdById: assignedById,
            periodLabel: `${input.startDate} to ${input.endDate}`,
            tenantName,
            recipients,
          });
          notificationBatchId = batch.batchId;
        } catch (err) {
          console.error("[rota] failed to enqueue notifications:", err);
        }
      }
    }

    return {
      totalShiftsCreated: createdShifts.length,
      dateRange: { start: input.startDate, end: input.endDate },
      shifts: createdShifts,
      staffCount: staffList.length,
      shiftTypeBreakdown,
      unassignedSlots,
      notificationBatchId,
    };
  }

  async sendRotaNotifications(
    tenantId: string,
    filter: SendRotaNotificationInput,
    tenantName = "Healthcare Facility",
    createdById?: string,
  ): Promise<{ batchId: string | null; queuedCount: number }> {
    const shifts = filter.shiftIds?.length
      ? await this.shiftRepo.findShiftsByIds(tenantId, filter.shiftIds)
      : await this.shiftRepo.findShifts({
          tenantId,
          startDate: filter.startDate || undefined,
          endDate: filter.endDate || undefined,
          departmentId: filter.departmentId || undefined,
        });

    const byUser = new Map<string, NotificationRecipient>();
    for (const shift of shifts) {
      if (!shift.staffEmail) continue;
      const r = byUser.get(shift.userId) ?? {
        userId: shift.userId,
        email: shift.staffEmail,
        name: shift.staffName || "Staff Member",
        shiftIds: [],
      };
      r.shiftIds.push(shift.id);
      byUser.set(shift.userId, r);
    }

    return this.notifications.enqueueBatch({
      tenantId,
      createdById,
      periodLabel:
        filter.startDate && filter.endDate
          ? `${filter.startDate} to ${filter.endDate}`
          : "Upcoming Schedule",
      tenantName,
      recipients: [...byUser.values()],
    });
  }
}