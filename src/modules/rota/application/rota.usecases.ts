// src/modules/rota/application/rota.usecases.ts
import { BadRequestError, NotFoundError } from "../../../errors";
import {
  ActiveStaffDto,
  AttendanceClockMethod,
  AttendanceStatus,
  calculateShiftDatetimes,
  checkIntervalOverlap,
  DEFAULT_SHIFT_TIMES,
  IncidentSeverity,
  ShiftAttendanceProps,
  ShiftEodReportProps,
  ShiftProps,
  ShiftStatus,
  ShiftTemplateProps,
  ShiftType,
} from "../domain/rota.entity";
import {
  AttendanceFilterInput,
  AutoGenerateRotaInput,
  AutoGenerateRotaResult,
  CreateAttendanceInput,
  CreateEodReportInput,
  CreateShiftInput,
  CreateShiftTemplateInput,
  EodReportFilterInput,
  RotaRepository,
  ShiftFilterInput,
  ShiftTemplateFilterInput,
  UpdateAttendanceInput,
  UpdateEodReportInput,
  UpdateShiftInput,
  UpdateShiftTemplateInput,
} from "../domain/rota.repository";
import { RotaEmailService } from "./rotaEmail.service";

// Attendance may be opened shortly before a scheduled duty begins, but never
// before the assigned shift's clock-in window.
const CLOCK_IN_EARLY_ALLOWANCE_MS = 5 * 60 * 1000;

export class RotaUseCases {
  constructor(
    private readonly repo: RotaRepository,
    private readonly emailService: RotaEmailService = new RotaEmailService(),
  ) {}

  // ==========================================
  // SHIFT TEMPLATES (Time-Specific Shifts)
  // ==========================================
  async getShiftTemplates(
    tenantId: string,
    filter: Omit<ShiftTemplateFilterInput, "tenantId"> = {},
  ): Promise<ShiftTemplateProps[]> {
    return this.repo.findShiftTemplates({ ...filter, tenantId });
  }

  async getShiftTemplateById(
    tenantId: string,
    id: string,
  ): Promise<ShiftTemplateProps> {
    const template = await this.repo.findShiftTemplateById(tenantId, id);
    if (!template) {
      throw new NotFoundError("Shift definition not found.");
    }
    return template;
  }

  async createShiftTemplate(
    tenantId: string,
    input: Omit<CreateShiftTemplateInput, "tenantId">,
  ): Promise<ShiftTemplateProps> {
    if (!input.name || !input.name.trim()) {
      throw new BadRequestError(
        "Shift name is required (e.g. 'Morning Duty', 'ICU Night Shift').",
      );
    }
    if (!input.startTime || !input.endTime) {
      throw new BadRequestError(
        "Shift start time and end time are required in HH:mm format.",
      );
    }
    if (!input.shiftType) {
      throw new BadRequestError(
        "Shift type is required (MORNING, AFTERNOON, NIGHT, ON_CALL).",
      );
    }

    return this.repo.createShiftTemplate({
      ...input,
      tenantId,
      name: input.name.trim(),
    });
  }

  async updateShiftTemplate(
    tenantId: string,
    id: string,
    input: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps> {
    const existing = await this.repo.findShiftTemplateById(tenantId, id);
    if (!existing) {
      throw new NotFoundError("Shift definition not found.");
    }
    return this.repo.updateShiftTemplate(tenantId, id, input);
  }

  async deleteShiftTemplate(tenantId: string, id: string): Promise<boolean> {
    const existing = await this.repo.findShiftTemplateById(tenantId, id);
    if (!existing) {
      throw new NotFoundError("Shift definition not found.");
    }
    return this.repo.deleteShiftTemplate(tenantId, id);
  }

  getPresetShiftTemplates(): Array<{
    name: string;
    shiftType: ShiftType;
    startTime: string;
    endTime: string;
    color: string;
    description: string;
  }> {
    return [
      {
        name: "Morning Clinical Shift",
        shiftType: "MORNING",
        startTime: "07:00",
        endTime: "15:00",
        color: "#3B82F6",
        description:
          "Standard daytime clinical rounds, outpatient clinics, and surgery support.",
      },
      {
        name: "Afternoon / Evening Shift",
        shiftType: "AFTERNOON",
        startTime: "14:00",
        endTime: "21:00",
        color: "#F59E0B",
        description:
          "Afternoon handovers, ward care, patient admissions, and diagnostics.",
      },
      {
        name: "Overnight Emergency Shift",
        shiftType: "NIGHT",
        startTime: "20:00",
        endTime: "08:00",
        color: "#8B5CF6",
        description:
          "Overnight patient monitoring, ER triage, and intensive care management.",
      },
      {
        name: "On-Call Duty Shift",
        shiftType: "ON_CALL",
        startTime: "08:00",
        endTime: "20:00",
        color: "#10B981",
        description:
          "Specialist on-call coverage for urgent consults, trauma, and backup duty.",
      },
    ];
  }

  // ==========================================
  // ROTA ASSIGNMENTS (Date-Specific Rota)
  // ==========================================
  async getShifts(
    tenantId: string,
    filter: ShiftFilterInput,
  ): Promise<ShiftProps[]> {
  
    return this.repo.findShifts({ ...filter, tenantId });
  }

  async getMyShifts(
    tenantId: string,
    userId: string,
    filter: Omit<ShiftFilterInput, "userId" | "tenantId">,
  ): Promise<ShiftProps[]> {
    return this.repo.findShifts({
      ...filter,
      tenantId,
      userId,
    });
  }

  async getActiveStaff(
    tenantId: string,
    departmentId?: string,
    locationId?: string,
  ): Promise<ActiveStaffDto[]> {
    return this.repo.getActiveStaffForRota(tenantId, departmentId, locationId);
  }

  async scheduleShift(
    tenantId: string,
    assignedById: string,
    input: CreateShiftInput,
    tenantName: string,
  ): Promise<ShiftProps> {
    if (!input.userId) {
      throw new BadRequestError(
        "A staff member must be selected for the shift.",
      );
    }
    if (!input.shiftDate) {
      throw new BadRequestError("Shift date is required (YYYY-MM-DD).");
    }

    let template: ShiftTemplateProps | null = null;
    if (input.shiftTemplateId) {
      template = await this.repo.findShiftTemplateById(
        tenantId,
        input.shiftTemplateId,
      );
    }

    const shiftType = (input.shiftType ||
      template?.shiftType ||
      "MORNING") as ShiftType;
    const defaultTimes = DEFAULT_SHIFT_TIMES[shiftType];
    const startTime =
      input.startTime || template?.startTime || defaultTimes.startTime;
    const endTime = input.endTime || template?.endTime || defaultTimes.endTime;

    // Combine date-specific (shiftDate) + time-specific (startTime, endTime) into datetime
    const { startsAt, endsAt } = calculateShiftDatetimes(
      input.shiftDate,
      startTime,
      endTime,
    );

    // CRITICAL: Overlap validation - A staff member cannot have overlapping shifts in a day
    const overlap = await this.repo.checkStaffOverlap(
      tenantId,
      input.userId,
      startsAt,
      endsAt,
    );

    if (overlap) {
      const overlapDate =
        typeof overlap.shiftDate === "string"
          ? overlap.shiftDate
          : overlap.shiftDate.toISOString().slice(0, 10);

      const shiftTitle = overlap.shiftTemplateName || overlap.shiftType;
      throw new BadRequestError(
        `Staff member already has an overlapping shift scheduled: ${shiftTitle} on ${overlapDate} (${overlap.startTime} - ${overlap.endTime}). Double-booking is not permitted.`,
      );
    }

    const createdShift = await this.repo.createShift({
      ...input,
      tenantId,
      assignedById,
      shiftType,
      startTime,
      endTime,
      departmentId: input.departmentId || template?.departmentId || undefined,
      locationId: input.locationId || template?.locationId || undefined,
    });

    // Send email notification to staff member in background
    if (createdShift.staffEmail) {
      this.emailService
        .sendShiftAssignedEmail({
          shift: createdShift,
          staffEmail: createdShift.staffEmail,
          staffName: createdShift.staffName || "Staff Member",
          tenantName,
        })
        .catch((err) =>
          console.error("[rotaUseCases] failed to send shift email:", err),
        );
    }

    return createdShift;
  }

  async autoGenerateRota(
    tenantId: string,
    assignedById: string,
    input: AutoGenerateRotaInput,
    tenantName: string,
  ): Promise<AutoGenerateRotaResult> {
    const { startDate, endDate } = input;
    if (!startDate || !endDate) {
      throw new BadRequestError(
        "Start date and end date are required for rota generation.",
      );
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new BadRequestError(
        "Invalid start or end date format. Use YYYY-MM-DD.",
      );
    }

    if (start.getTime() > end.getTime()) {
      throw new BadRequestError(
        "Start date must be before or equal to end date.",
      );
    }

    // Limit generation range to max 90 days per batch
    const diffDays =
      Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (diffDays > 90) {
      throw new BadRequestError(
        "Rota generation cannot exceed 90 days in a single run.",
      );
    }

    // 1. Fetch eligible staff
    let availableStaff = await this.repo.getActiveStaffForRota(
      tenantId,
      input.departmentId || undefined,
      input.locationId || undefined,
    );

    if (input.staffUserIds && input.staffUserIds.length > 0) {
      availableStaff = availableStaff.filter((s) =>
        input.staffUserIds!.includes(s.userId),
      );
    }

    if (availableStaff.length === 0) {
      throw new BadRequestError(
        "No active clinical staff found for the selected criteria to generate a rota.",
      );
    }

    // 2. Load available ShiftTemplates to use customized hours and link to templates
    const allTemplates = await this.repo.findShiftTemplates({
      tenantId,
      departmentId: input.departmentId || undefined,
      locationId: input.locationId || undefined,
      isActive: true,
    });

    const shiftTypesToSchedule: ShiftType[] =
      input.shiftTypes && input.shiftTypes.length > 0
        ? input.shiftTypes
        : ["MORNING", "AFTERNOON", "NIGHT", "ON_CALL"];

    const defaultSlots: Record<ShiftType, number> = {
      MORNING: input.slotsPerShift?.MORNING ?? 2,
      AFTERNOON: input.slotsPerShift?.AFTERNOON ?? 2,
      NIGHT: input.slotsPerShift?.NIGHT ?? 1,
      ON_CALL: input.slotsPerShift?.ON_CALL ?? 1,
    };

    // 3. Pre-fetch existing shifts in this period to avoid collisions
    const existingShifts = await this.repo.findShifts({
      tenantId,
      startDate: start,
      endDate: end,
      departmentId: input.departmentId || undefined,
      locationId: input.locationId || undefined,
    });

    // Tracking workload for fair rotation: userId -> count of shifts assigned
    const staffShiftCountMap = new Map<string, number>();
    // Tracking active night shift per day to prevent next-morning fatigue: userId -> lastNightDate
    const staffLastNightDuty = new Map<string, string>();
    // List of planned shift creations
    const plannedShifts: CreateShiftInput[] = [];
    const shiftTypeBreakdown: Record<ShiftType, number> = {
      MORNING: 0,
      AFTERNOON: 0,
      NIGHT: 0,
      ON_CALL: 0,
    };
    let unassignedSlots = 0;

    availableStaff.forEach((s) => staffShiftCountMap.set(s.userId, 0));

    // Iterate day-by-day
    const curDate = new Date(start);
    while (curDate.getTime() <= end.getTime()) {
      const dateStr = curDate.toISOString().slice(0, 10);
      const prevDate = new Date(curDate);
      prevDate.setUTCDate(prevDate.getUTCDate() - 1);
      const prevDateStr = prevDate.toISOString().slice(0, 10);

      // Track staff assigned on this specific date to guarantee NO OVERLAP in a day
      const staffAssignedOnThisDay = new Set<string>();

      // Also register anyone who already has a shift in the database on this day
      for (const ex of existingShifts) {
        const exDateStr =
          typeof ex.shiftDate === "string"
            ? ex.shiftDate
            : ex.shiftDate.toISOString().slice(0, 10);
        if (exDateStr === dateStr && ex.status !== "CANCELLED") {
          staffAssignedOnThisDay.add(ex.userId);
        }
      }

      for (const shiftType of shiftTypesToSchedule) {
        const quota = defaultSlots[shiftType] || 0;
        const matchingTemplate = allTemplates.find(
          (t) => t.shiftType === shiftType,
        );
        const defaultTimes = DEFAULT_SHIFT_TIMES[shiftType];
        const startTime = matchingTemplate?.startTime || defaultTimes.startTime;
        const endTime = matchingTemplate?.endTime || defaultTimes.endTime;

        for (let slot = 0; slot < quota; slot++) {
          const { startsAt, endsAt } = calculateShiftDatetimes(
            dateStr,
            startTime,
            endTime,
          );

          // Find candidate staff:
          // 1. Not already assigned a shift on this day
          // 2. Did not work a NIGHT shift the previous night if this is a MORNING shift
          // 3. Lowest shift count so far (fairest workload)
          const eligibleStaff = availableStaff.filter((staff) => {
            if (staffAssignedOnThisDay.has(staff.userId)) return false;

            // Rest period rule: no Morning shift immediately following a Night shift
            if (
              shiftType === "MORNING" &&
              staffLastNightDuty.get(staff.userId) === prevDateStr
            ) {
              return false;
            }

            // Check if existing shifts in DB for this staff overlap
            const hasExistingDbOverlap = existingShifts.some((ex) => {
              if (ex.userId !== staff.userId || ex.status === "CANCELLED")
                return false;
              const exStart = new Date(ex.startsAt);
              const exEnd = new Date(ex.endsAt);
              return checkIntervalOverlap(startsAt, endsAt, exStart, exEnd);
            });

            if (hasExistingDbOverlap) return false;

            return true;
          });

          if (eligibleStaff.length === 0) {
            unassignedSlots++;
            continue;
          }

          // Sort by lowest assigned shift count
          eligibleStaff.sort((a, b) => {
            const countA = staffShiftCountMap.get(a.userId) || 0;
            const countB = staffShiftCountMap.get(b.userId) || 0;
            return countA - countB;
          });

          const selectedStaff = eligibleStaff[0];
          if (!selectedStaff) {
            unassignedSlots++;
            continue;
          }

          // Record assignment
          staffAssignedOnThisDay.add(selectedStaff.userId);
          staffShiftCountMap.set(
            selectedStaff.userId,
            (staffShiftCountMap.get(selectedStaff.userId) || 0) + 1,
          );

          if (shiftType === "NIGHT") {
            staffLastNightDuty.set(selectedStaff.userId, dateStr);
          }

          plannedShifts.push({
            tenantId,
            userId: selectedStaff.userId,
            membershipId: selectedStaff.membershipId || undefined,
            staffProfileId: selectedStaff.staffProfileId || undefined,
            assignedById,
            departmentId:
              input.departmentId || selectedStaff.departmentId || undefined,
            locationId:
              input.locationId || selectedStaff.locationId || undefined,
            shiftTemplateId: matchingTemplate?.id || undefined,
            shiftType,
            status: "SCHEDULED",
            shiftDate: dateStr,
            startTime,
            endTime,
            role:
              selectedStaff.role || selectedStaff.jobTitle || "Clinical Staff",
            wardOrLocation:
              input.wardOrLocation ||
              selectedStaff.departmentName ||
              "Operational Ward",
            notes: `Auto-generated duty rota (${matchingTemplate?.name || shiftType})`,
          });

          shiftTypeBreakdown[shiftType]++;
        }
      }

      curDate.setUTCDate(curDate.getUTCDate() + 1);
    }

    if (plannedShifts.length === 0) {
      throw new BadRequestError(
        "Could not generate any new shifts due to existing schedules or staffing constraints.",
      );
    }

    // 4. Batch create the shifts in database
    const createdShifts = await this.repo.createManyShifts(plannedShifts);

    // 5. Send summary notification emails if requested
    if (input.notifyStaff !== false) {
      const periodLabel = `${startDate} to ${endDate}`;
      const staffEmailMap = new Map<
        string,
        { staff: ActiveStaffDto; shifts: ShiftProps[] }
      >();

      for (const s of createdShifts) {
        const staffObj = availableStaff.find((st) => st.userId === s.userId);
        if (!staffObj || !staffObj.email) continue;

        if (!staffEmailMap.has(staffObj.email)) {
          staffEmailMap.set(staffObj.email, { staff: staffObj, shifts: [] });
        }
        staffEmailMap.get(staffObj.email)!.shifts.push(s);
      }

      // Send summary email to each staff member in background
      for (const [email, { staff, shifts }] of staffEmailMap.entries()) {
        const staffName = `${staff.firstName} ${staff.lastName}`.trim();
        this.emailService
          .sendRotaSummaryEmail({
            staffEmail: email,
            staffName,
            periodLabel,
            shifts,
            tenantName,
          })
          .catch((err) =>
            console.error(
              `[autoGenerateRota] error sending summary to ${email}:`,
              err,
            ),
          );
      }
    }

    return {
      totalShiftsCreated: createdShifts.length,
      dateRange: { start: startDate, end: endDate },
      shifts: createdShifts,
      staffCount: availableStaff.length,
      shiftTypeBreakdown,
      unassignedSlots,
    };
  }

  async updateShift(
    tenantId: string,
    id: string,
    input: UpdateShiftInput,
    tenantName: string,
  ): Promise<ShiftProps> {
    const existing = await this.repo.findShiftById(tenantId, id);
    if (!existing) {
      throw new NotFoundError(`Shift ${id} not found.`);
    }

    // If date, times, or userId are modified, perform overlap validation
    const targetUserId = input.userId || existing.userId;
    const targetDate =
      input.shiftDate ||
      (typeof existing.shiftDate === "string"
        ? existing.shiftDate
        : existing.shiftDate.toISOString().slice(0, 10));
    const targetStartTime = input.startTime || existing.startTime;
    const targetEndTime = input.endTime || existing.endTime;

    const { startsAt, endsAt } = calculateShiftDatetimes(
      targetDate,
      targetStartTime,
      targetEndTime,
    );

    const overlap = await this.repo.checkStaffOverlap(
      tenantId,
      targetUserId,
      startsAt,
      endsAt,
      id, // exclude this shift from self-overlap
    );

    if (overlap) {
      const overlapDate =
        typeof overlap.shiftDate === "string"
          ? overlap.shiftDate
          : overlap.shiftDate.toISOString().slice(0, 10);

      throw new BadRequestError(
        `Staff member already has an overlapping shift scheduled: ${overlap.shiftType} on ${overlapDate} from ${overlap.startTime} to ${overlap.endTime}.`,
      );
    }

    const updated = await this.repo.updateShift(tenantId, id, input);

    // If reassigned to a different staff member or updated times, send email notification
    if (input.userId || input.shiftDate || input.startTime || input.endTime) {
      if (updated.staffEmail) {
        this.emailService
          .sendShiftAssignedEmail({
            shift: updated,
            staffEmail: updated.staffEmail,
            staffName: updated.staffName || "Staff Member",
            tenantName,
          })
          .catch((err) =>
            console.error(
              "[updateShift] failed to send email notification:",
              err,
            ),
          );
      }
    }

    return updated;
  }

  async deleteShift(tenantId: string, id: string): Promise<boolean> {
    const existing = await this.repo.findShiftById(tenantId, id);
    if (!existing) {
      throw new NotFoundError(`Shift ${id} not found.`);
    }
    return this.repo.deleteShift(tenantId, id);
  }

  async sendRotaNotifications(
    tenantId: string,
    filter: {
      startDate?: string | undefined;
      endDate?: string | undefined;
      departmentId?: string | undefined;
      shiftIds?: string[] | undefined;
    },
    tenantName: string,
  ): Promise<{ sentCount: number }> {
    let shifts: ShiftProps[] = [];

    if (filter.shiftIds && filter.shiftIds.length > 0) {
      for (const sid of filter.shiftIds) {
        const s = await this.repo.findShiftById(tenantId, sid);
        if (s) shifts.push(s);
      }
    } else {
      shifts = await this.repo.findShifts({
        tenantId,
        startDate: filter.startDate || undefined,
        endDate: filter.endDate || undefined,
        departmentId: filter.departmentId || undefined,
        status: "SCHEDULED",
      });
    }

    const staffGroupMap = new Map<
      string,
      { staffName: string; email: string; shifts: ShiftProps[] }
    >();

    for (const s of shifts) {
      if (!s.staffEmail) continue;
      if (!staffGroupMap.has(s.staffEmail)) {
        staffGroupMap.set(s.staffEmail, {
          staffName: s.staffName || "Staff Member",
          email: s.staffEmail,
          shifts: [],
        });
      }
      staffGroupMap.get(s.staffEmail)!.shifts.push(s);
    }

    let sentCount = 0;
    const periodLabel =
      filter.startDate && filter.endDate
        ? `${filter.startDate} to ${filter.endDate}`
        : "Upcoming Schedule";

    for (const [
      email,
      { staffName, shifts: staffShifts },
    ] of staffGroupMap.entries()) {
      await this.emailService.sendRotaSummaryEmail({
        staffEmail: email,
        staffName,
        periodLabel,
        shifts: staffShifts,
        tenantName,
      });
      sentCount++;
    }

    return { sentCount };
  }

  // ==========================================
  // OPEN SHIFTS & EXTRA SHIFTS
  // ==========================================
  async getOpenShifts(
    tenantId: string,
    filter: Omit<ShiftFilterInput, "tenantId"> = {},
  ): Promise<ShiftProps[]> {
    return this.repo.findOpenShifts({ ...filter, tenantId });
  }

  async claimOpenShift(
    tenantId: string,
    userId: string,
    shiftId: string,
  ): Promise<ShiftProps> {
    const shift = await this.repo.findShiftById(tenantId, shiftId);
    if (!shift) {
      throw new NotFoundError("Shift not found.");
    }
    if (!shift.isOpen && shift.userId !== userId) {
      throw new BadRequestError("This shift is not open for claiming.");
    }

    // Overlap validation for claiming staff member
    const overlap = await this.repo.checkStaffOverlap(
      tenantId,
      userId,
      new Date(shift.startsAt),
      new Date(shift.endsAt),
      shift.id,
    );

    if (overlap) {
      throw new BadRequestError(
        `You already have an active shift scheduled during this time window (${overlap.startTime} - ${overlap.endTime}). Double-booking is not permitted.`,
      );
    }

    return this.repo.claimShift(tenantId, shiftId, userId);
  }

  async requestExtraShift(
    tenantId: string,
    userId: string,
    input: {
      shiftTemplateId?: string | null;
      shiftDate: string; // YYYY-MM-DD
      startTime?: string;
      endTime?: string;
      shiftType?: ShiftType;
      locationId?: string | null;
      departmentId?: string | null;
      wardOrLocation?: string | null;
      notes?: string | null;
      role?: string | null;
    },
    tenantName?: string,
  ): Promise<ShiftProps> {
    if (!input.shiftDate) {
      throw new BadRequestError("Shift date is required (YYYY-MM-DD).");
    }

    let template: ShiftTemplateProps | null = null;
    if (input.shiftTemplateId) {
      template = await this.repo.findShiftTemplateById(
        tenantId,
        input.shiftTemplateId,
      );
    }

    const shiftType = (input.shiftType ||
      template?.shiftType ||
      "MORNING") as ShiftType;
    const defaultTimes = DEFAULT_SHIFT_TIMES[shiftType];
    const startTime =
      input.startTime || template?.startTime || defaultTimes.startTime;
    const endTime = input.endTime || template?.endTime || defaultTimes.endTime;

    const { startsAt, endsAt } = calculateShiftDatetimes(
      input.shiftDate,
      startTime,
      endTime,
    );

    // Overlap validation
    const overlap = await this.repo.checkStaffOverlap(
      tenantId,
      userId,
      startsAt,
      endsAt,
    );

    if (overlap) {
      throw new BadRequestError(
        `You already have a shift scheduled at this time (${overlap.startTime} - ${overlap.endTime}). Extra shift cannot overlap with existing duty.`,
      );
    }

    const createdShift = await this.repo.createShift({
      tenantId,
      userId,
      shiftTemplateId: input.shiftTemplateId,
      shiftType,
      shiftDate: input.shiftDate,
      startTime,
      endTime,
      isExtraShift: true,
      isOpen: false,
      status: "CONFIRMED",
      departmentId: input.departmentId || template?.departmentId || undefined,
      locationId: input.locationId || template?.locationId || undefined,
      wardOrLocation: input.wardOrLocation || undefined,
      role: input.role || "Clinical Staff",
      notes: input.notes
        ? `[Extra Shift Claimed] ${input.notes}`
        : "[Extra Shift Claimed]",
    });

    if (createdShift.staffEmail && tenantName) {
      this.emailService
        .sendShiftAssignedEmail({
          shift: createdShift,
          staffEmail: createdShift.staffEmail,
          staffName: createdShift.staffName || "Staff Member",
          tenantName,
        })
        .catch((err) =>
          console.error("[rotaUseCases] failed to send extra shift email:", err),
        );
    }

    return createdShift;
  }

  // ==========================================
  // ATTENDANCE: CLOCK IN & CLOCK OUT
  // ==========================================
  async clockIn(
    tenantId: string,
    userId: string,
    input: {
      shiftId?: string | null;
      shiftTemplateId?: string | null;
      locationId?: string | null;
      departmentId?: string | null;
      isExtraShift?: boolean;
      notes?: string | null;
      ipAddress?: string | null;
      deviceInfo?: string | null;
      clockInMethod?: AttendanceClockMethod;
    },
  ): Promise<ShiftAttendanceProps> {
    // Proactively clean up expired shifts first
    await this.autoClockOutExpiredShifts(tenantId).catch(() => {});

    // Check if staff member already has an active CLOCKED_IN session
    const active = await this.repo.findActiveAttendanceByUserId(
      tenantId,
      userId,
    );
    if (active) {
      throw new BadRequestError(
        "You are already clocked in to an active shift. Please clock out of your current shift before clocking into a new one.",
      );
    }

    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);

    let linkedShift: ShiftProps | null = null;
    let shiftTemplateId = input.shiftTemplateId || null;
    let locationId = input.locationId || null;
    let departmentId = input.departmentId || null;
    let isExtraShift = !!input.isExtraShift;

    if (input.shiftId) {
      linkedShift = await this.repo.findShiftById(tenantId, input.shiftId);
      if (!linkedShift) {
        throw new NotFoundError("Selected shift not found.");
      }
      if (linkedShift.isOpen && linkedShift.userId !== userId) {
        // Claim the open shift automatically on clock-in
        linkedShift = await this.repo.claimShift(
          tenantId,
          input.shiftId,
          userId,
        );
        isExtraShift = true;
      }
      if (linkedShift.userId !== userId) {
        throw new BadRequestError(
          "You can only clock in to your own assigned shift or an open shift you claim.",
        );
      }

      const clockInOpensAt = new Date(
        linkedShift.startsAt.getTime() - CLOCK_IN_EARLY_ALLOWANCE_MS,
      );
      if (now < clockInOpensAt) {
        throw new BadRequestError(
          `Clock-in opens five minutes before your shift begins at ${linkedShift.startTime}.`,
        );
      }
      if (now > linkedShift.endsAt) {
        throw new BadRequestError(
          "This shift has already ended and can no longer be clocked into.",
        );
      }

      shiftTemplateId = linkedShift.shiftTemplateId || shiftTemplateId;
      locationId = linkedShift.locationId || locationId;
      departmentId = linkedShift.departmentId || departmentId;
      if (linkedShift.isExtraShift) {
        isExtraShift = true;
      }

      // Mark shift status as CONFIRMED if scheduled
      if (linkedShift.status === "SCHEDULED") {
        await this.repo.updateShift(tenantId, linkedShift.id, {
          status: "CONFIRMED",
        });
      }
    } else if (!isExtraShift) {
      // Look for a scheduled shift for today if no shiftId explicitly provided
      const todayShifts = await this.repo.findShifts({
        tenantId,
        userId,
        startDate: todayStr,
        endDate: todayStr,
        status: "SCHEDULED",
      });

      const firstShift = todayShifts[0];
      if (firstShift) {
        linkedShift = firstShift;
        shiftTemplateId = firstShift.shiftTemplateId || shiftTemplateId;
        locationId = firstShift.locationId || locationId;
        departmentId = firstShift.departmentId || departmentId;
        await this.repo.updateShift(tenantId, firstShift.id, {
          status: "CONFIRMED",
        });
      }
    }

    const attendance = await this.repo.createAttendance({
      tenantId,
      userId,
      shiftId: linkedShift?.id || input.shiftId || null,
      shiftTemplateId,
      locationId,
      departmentId,
      clockInTime: now,
      clockInMethod: input.clockInMethod || "WEB",
      status: "CLOCKED_IN",
      isExtraShift,
      shiftDate: linkedShift?.shiftDate
        ? typeof linkedShift.shiftDate === "string"
          ? linkedShift.shiftDate
          : linkedShift.shiftDate.toISOString().slice(0, 10)
        : todayStr,
      notes: input.notes || (isExtraShift ? "Extra Shift Duty" : null),
      ipAddress: input.ipAddress || null,
      deviceInfo: input.deviceInfo || null,
    });

    return attendance;
  }

  async clockOut(
    tenantId: string,
    userId: string,
    input: {
      attendanceId?: string | null;
      notes?: string | null;
      clockOutMethod?: AttendanceClockMethod;
    } = {},
  ): Promise<ShiftAttendanceProps> {
    let attendance: ShiftAttendanceProps | null = null;
    if (input.attendanceId) {
      attendance = await this.repo.findAttendanceById(
        tenantId,
        input.attendanceId,
      );
    } else {
      attendance = await this.repo.findActiveAttendanceByUserId(
        tenantId,
        userId,
      );
    }

    if (!attendance) {
      throw new NotFoundError(
        "No active clocked-in session found to clock out from.",
      );
    }
    if (attendance.userId !== userId) {
      throw new BadRequestError("You can only clock out of your own attendance session.");
    }
    if (attendance.status !== "CLOCKED_IN") {
      throw new BadRequestError(
        `This attendance record is already marked as ${attendance.status}.`,
      );
    }
    if (attendance.breakStartedAt) {
      throw new BadRequestError("Resume your shift before clocking out.");
    }

    const now = new Date();
    const clockInTime = new Date(attendance.clockInTime);
    const totalMinutes = Math.max(
      1,
      Math.round((now.getTime() - clockInTime.getTime()) / (1000 * 60)),
    );

    let overtimeMinutes = 0;
    if (attendance.shiftEndsAt) {
      const scheduledEnd = new Date(attendance.shiftEndsAt);
      if (now.getTime() > scheduledEnd.getTime()) {
        overtimeMinutes = Math.round(
          (now.getTime() - scheduledEnd.getTime()) / (1000 * 60),
        );
      }
    }

    const updated = await this.repo.updateAttendance(tenantId, attendance.id, {
      clockOutTime: now,
      clockOutMethod: input.clockOutMethod || "WEB",
      status: "CLOCKED_OUT",
      totalMinutes,
      overtimeMinutes: overtimeMinutes > 0 ? overtimeMinutes : 0,
      notes: input.notes
        ? attendance.notes
          ? `${attendance.notes} | ${input.notes}`
          : input.notes
        : attendance.notes || undefined,
    });

    // If shift linked, update shift status to COMPLETED
    if (attendance.shiftId) {
      await this.repo
        .updateShift(tenantId, attendance.shiftId, { status: "COMPLETED" })
        .catch(() => {});
    }

    return updated;
  }

  /**
   * Automatically clocks out any expired shifts that staff forgot to clock out of.
   * Compares shift.endsAt against current time (or >14 hours since clock-in).
   */
  async autoClockOutExpiredShifts(
    tenantId?: string,
  ): Promise<{ autoClockedOutCount: number }> {
    const expiredList =
      await this.repo.findExpiredClockedInAttendances(tenantId);
    let autoClockedOutCount = 0;

    const now = new Date();
    for (const att of expiredList) {
      try {
        const clockInTime = new Date(att.clockInTime);
        let clockOutTime = att.shiftEndsAt
          ? new Date(att.shiftEndsAt)
          : new Date(clockInTime.getTime() + 8 * 60 * 60 * 1000);

        if (clockOutTime.getTime() > now.getTime()) {
          clockOutTime = now;
        }

        const totalMinutes = Math.max(
          1,
          Math.round(
            (clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60),
          ),
        );

        await this.repo.updateAttendance(att.tenantId, att.id, {
          clockOutTime,
          clockOutMethod: "SYSTEM_AUTO",
          status: "AUTO_CLOCKED_OUT",
          totalMinutes,
          notes: att.notes
            ? `${att.notes} [System Auto-Clock-Out: Shift expired without manual clock-out]`
            : "[System Auto-Clock-Out: Shift expired without manual clock-out]",
        });

        if (att.shiftId) {
          await this.repo
            .updateShift(att.tenantId, att.shiftId, { status: "COMPLETED" })
            .catch(() => {});
        }

        autoClockedOutCount++;
      } catch (err) {
        console.error(
          `[autoClockOutExpiredShifts] failed for attendance ${att.id}:`,
          err,
        );
      }
    }

    return { autoClockedOutCount };
  }

  async getAttendances(
    tenantId: string,
    filter: Omit<AttendanceFilterInput, "tenantId"> = {},
  ): Promise<ShiftAttendanceProps[]> {
    // Proactively clean up expired records
    await this.autoClockOutExpiredShifts(tenantId).catch(() => {});
    return this.repo.findAttendances({ ...filter, tenantId });
  }

  async getMyActiveAttendance(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null> {
    await this.autoClockOutExpiredShifts(tenantId).catch(() => {});
    return this.repo.findActiveAttendanceByUserId(tenantId, userId);
  }

  async getAttendanceById(
    tenantId: string,
    id: string,
  ): Promise<ShiftAttendanceProps> {
    const record = await this.repo.findAttendanceById(tenantId, id);
    if (!record) {
      throw new NotFoundError("Attendance record not found.");
    }
    return record;
  }

  async startAttendanceBreak(tenantId: string, userId: string, attendanceId: string, reason?: string): Promise<ShiftAttendanceProps> {
    const attendance = await this.repo.findAttendanceById(tenantId, attendanceId);
    if (!attendance || attendance.userId !== userId) throw new NotFoundError("Active attendance session not found.");
    if (attendance.status !== "CLOCKED_IN") throw new BadRequestError("Only an active shift can be put on break.");
    if (attendance.breakStartedAt) throw new BadRequestError("You are already on a break. Resume your shift first.");
    return this.repo.startAttendanceBreak(tenantId, attendanceId, userId, reason);
  }

  async endAttendanceBreak(tenantId: string, userId: string, attendanceId: string): Promise<ShiftAttendanceProps> {
    const attendance = await this.repo.findAttendanceById(tenantId, attendanceId);
    if (!attendance || attendance.userId !== userId) throw new NotFoundError("Active attendance session not found.");
    if (!attendance.breakStartedAt) throw new BadRequestError("There is no active break to resume from.");
    return this.repo.endAttendanceBreak(tenantId, attendanceId, userId);
  }

  // ==========================================
  // EOD (END OF DAY / DUTY) HANDOVER & INCIDENTS
  // ==========================================
  async createEodReport(
    tenantId: string,
    userId: string,
    input: Omit<CreateEodReportInput, "tenantId" | "userId">,
  ): Promise<ShiftEodReportProps> {
    if (!input.attendanceId) {
      throw new BadRequestError(
        "An attendance session ID is required to file an EOD report.",
      );
    }
    if (!input.summary || !input.summary.trim()) {
      throw new BadRequestError(
        "A duty summary is required for the End of Day report.",
      );
    }

    const attendance = await this.repo.findAttendanceById(
      tenantId,
      input.attendanceId,
    );
    if (!attendance) {
      throw new NotFoundError("Linked attendance session not found.");
    }
    if (attendance.userId !== userId) {
      throw new BadRequestError("You can only submit an EOD report for your own attendance session.");
    }
    // Check if an EOD report already exists for this attendance
    const existing = await this.repo.findEodReportByAttendanceId(
      tenantId,
      input.attendanceId,
    );
    if (existing) {
      if (existing.userId !== userId) {
        throw new BadRequestError("You can only update your own EOD report.");
      }
      // Update existing report
      return this.repo.updateEodReport(tenantId, existing.id, {
        summary: input.summary.trim(),
        dutiesCompleted: input.dutiesCompleted,
        patientsAttendedCount: input.patientsAttendedCount,
        patientHighlights: input.patientHighlights,
        incidentsOccurred: input.incidentsOccurred,
        incidentSeverity: input.incidentSeverity || "NONE",
        incidentDescription: input.incidentDescription,
        incidentActionTaken: input.incidentActionTaken,
        equipmentOrSupplyIssues: input.equipmentOrSupplyIssues,
        pendingTasks: input.pendingTasks,
        handoverNotes: input.handoverNotes,
      });
    }

    return this.repo.createEodReport({
      ...input,
      summary: input.summary.trim(),
      tenantId,
      userId,
      shiftId: input.shiftId || attendance.shiftId || null,
      locationId: input.locationId || attendance.locationId || null,
      departmentId: input.departmentId || attendance.departmentId || null,
      incidentSeverity: input.incidentSeverity || "NONE",
    });
  }

  async getEodReports(
    tenantId: string,
    filter: Omit<EodReportFilterInput, "tenantId"> = {},
  ): Promise<ShiftEodReportProps[]> {
    return this.repo.findEodReports({ ...filter, tenantId });
  }

  async getEodReportById(
    tenantId: string,
    id: string,
  ): Promise<ShiftEodReportProps> {
    const report = await this.repo.findEodReportById(tenantId, id);
    if (!report) {
      throw new NotFoundError("EOD report not found.");
    }
    return report;
  }

  async reviewEodReport(
    tenantId: string,
    reviewerUserId: string,
    id: string,
    supervisorFeedback?: string,
  ): Promise<ShiftEodReportProps> {
    const report = await this.repo.findEodReportById(tenantId, id);
    if (!report) {
      throw new NotFoundError("EOD report not found.");
    }

    return this.repo.updateEodReport(tenantId, id, {
      isReviewed: true,
      reviewedById: reviewerUserId,
      reviewedAt: new Date(),
      supervisorFeedback: supervisorFeedback || undefined,
    });
  }
}
