// src/modules/shift/application/shift.usecases.ts
import {
  ActiveStaffDto,
  calculateShiftDatetimes,
  ShiftProps,
  ShiftStatus,
  ShiftSwapRequestProps,
  SwapStatus,
} from "../domain/shift.entity";
import {
  CreateShiftInput,
  CreateSwapRequestInput,
  ShiftFilterInput,
  ShiftRepository,
  UpdateShiftInput,
} from "../domain/shift.repository";

export class ShiftUseCases {
  constructor(private readonly shiftRepo: ShiftRepository) {}

  async getShifts(
    tenantId: string,
    filter: ShiftFilterInput,
  ): Promise<ShiftProps[]> {
    return this.shiftRepo.findShifts({ ...filter, tenantId });
  }

  async getMyShifts(
    tenantId: string,
    userId: string,
    filter?: Omit<ShiftFilterInput, "tenantId" | "userId">,
  ): Promise<ShiftProps[]> {
    return this.shiftRepo.findShifts({
      ...filter,
      tenantId,
      userId,
    });
  }

  async getShiftById(tenantId: string, id: string): Promise<ShiftProps> {
    const shift = await this.shiftRepo.findShiftById(tenantId, id);
    if (!shift) {
      throw new Error(`Shift ${id} not found`);
    }
    return shift;
  }

  async scheduleShift(
    tenantId: string,
    assignedById: string,
    data: Omit<CreateShiftInput, "tenantId" | "assignedById">,
  ): Promise<ShiftProps> {
    if (!data.locationId || !data.departmentId) {
      throw new Error(
        "Location and Department are required to assign a duty shift.",
      );
    }

    const shiftDateStr = data.shiftDate;
    const startTime = data.startTime || "07:00";
    const endTime = data.endTime || "15:00";

    const { startsAt, endsAt } = calculateShiftDatetimes(
      shiftDateStr,
      startTime,
      endTime,
    );

    // Overlap validation
    const conflicts = await this.shiftRepo.findConflictingShifts(
      tenantId,
      data.userId,
      startsAt,
      endsAt,
    );

    if (conflicts.length > 0) {
      throw new Error(
        `Staff member is already scheduled for another shift during this time window (${startsAt.toISOString()} to ${endsAt.toISOString()}). Zero overlap is permitted.`,
      );
    }

    return this.shiftRepo.createShift({
      ...data,
      tenantId,
      assignedById,
      startsAt,
      endsAt,
    });
  }

  async updateShift(
    tenantId: string,
    id: string,
    data: UpdateShiftInput,
  ): Promise<ShiftProps> {
    const existing = await this.shiftRepo.findShiftById(tenantId, id);
    if (!existing) throw new Error(`Shift ${id} not found`);

    if (data.locationId === "" || data.departmentId === "") {
      throw new Error(
        "Location and Department cannot be empty for a duty shift.",
      );
    }

    if (data.startTime || data.endTime || data.shiftDate || data.userId) {
      const shiftDateStr =
        data.shiftDate ||
        (typeof existing.shiftDate === "string"
          ? existing.shiftDate
          : existing.shiftDate.toISOString().slice(0, 10));
      const startTime =
        data.startTime || existing.startsAt.toISOString().slice(11, 16);
      const endTime =
        data.endTime || existing.endsAt.toISOString().slice(11, 16);
      const targetUserId = data.userId || existing.userId;

      const { startsAt, endsAt } = calculateShiftDatetimes(
        shiftDateStr,
        startTime,
        endTime,
      );

      const conflicts = await this.shiftRepo.findConflictingShifts(
        tenantId,
        targetUserId,
        startsAt,
        endsAt,
        id,
      );

      if (conflicts.length > 0) {
        throw new Error(
          `Staff member is already assigned to an overlapping shift during this updated time window.`,
        );
      }

      return this.shiftRepo.updateShift(tenantId, id, {
        ...data,
        startsAt,
        endsAt,
      });
    }

    return this.shiftRepo.updateShift(tenantId, id, data);
  }

  async deleteShift(tenantId: string, id: string): Promise<boolean> {
    return this.shiftRepo.deleteShift(tenantId, id);
  }

  async getOpenShifts(
    tenantId: string,
    filter: ShiftFilterInput,
  ): Promise<ShiftProps[]> {
    return this.shiftRepo.findOpenShifts({ ...filter, tenantId });
  }

  async claimOpenShift(
    tenantId: string,
    userId: string,
    shiftId: string,
  ): Promise<ShiftProps> {
    const shift = await this.shiftRepo.findShiftById(tenantId, shiftId);
    if (!shift || !shift.isOpen) {
      throw new Error("Shift is not available to claim");
    }

    // Check overlap for claiming staff
    const conflicts = await this.shiftRepo.findConflictingShifts(
      tenantId,
      userId,
      shift.startsAt,
      shift.endsAt,
    );

    if (conflicts.length > 0) {
      throw new Error(
        "You already have a shift scheduled that overlaps with this open shift.",
      );
    }

    return this.shiftRepo.claimShift(tenantId, shiftId, userId);
  }

  async requestExtraShift(
    tenantId: string,
    userId: string,
    data: Omit<CreateShiftInput, "tenantId" | "userId">,
  ): Promise<ShiftProps> {
    if (!data.locationId || !data.departmentId) {
      throw new Error(
        "Location and Department are required to request an extra shift.",
      );
    }

    const shiftDateStr = data.shiftDate;
    const startTime = data.startTime || "07:00";
    const endTime = data.endTime || "15:00";

    const { startsAt, endsAt } = calculateShiftDatetimes(
      shiftDateStr,
      startTime,
      endTime,
    );

    const conflicts = await this.shiftRepo.findConflictingShifts(
      tenantId,
      userId,
      startsAt,
      endsAt,
    );

    if (conflicts.length > 0) {
      throw new Error(
        "You have an existing shift that overlaps with this requested extra duty window.",
      );
    }

    return this.shiftRepo.createShift({
      ...data,
      tenantId,
      userId,
      isExtraShift: true,
      status: "CONFIRMED",
      startsAt,
      endsAt,
    });
  }

  // ==========================================
  // SWAP REQUESTS USE CASES
  // ==========================================
  async requestShiftSwap(
    tenantId: string,
    userId: string,
    shiftId: string,
    targetUserId?: string,
    reason?: string,
  ): Promise<ShiftSwapRequestProps> {
    const shift = await this.shiftRepo.findShiftById(tenantId, shiftId);
    if (!shift) throw new Error("Shift not found");
    if (shift.userId !== userId) {
      throw new Error("You can only request a swap for your own assigned shift");
    }
    if (shift.status !== "SCHEDULED" && shift.status !== "CONFIRMED") {
      throw new Error("Only scheduled or confirmed shifts can be swapped");
    }

    return this.shiftRepo.createSwapRequest({
      tenantId,
      shiftId,
      requestedById: userId,
      targetUserId: targetUserId || null,
      reason: reason || null,
    });
  }

  async getSwapRequests(
    tenantId: string,
    filter?: {
      userId?: string;
      targetUserId?: string;
      status?: SwapStatus;
      shiftId?: string;
    },
  ): Promise<ShiftSwapRequestProps[]> {
    return this.shiftRepo.findSwapRequests(tenantId, filter);
  }

  async acceptSwapRequest(
    tenantId: string,
    userId: string,
    swapId: string,
  ): Promise<ShiftSwapRequestProps> {
    const swap = await this.shiftRepo.findSwapRequestById(tenantId, swapId);
    if (!swap) throw new Error("Swap request not found");
    if (swap.targetUserId && swap.targetUserId !== userId) {
      throw new Error("This swap request was targeted at another staff member");
    }

    if (swap.shift) {
      const conflicts = await this.shiftRepo.findConflictingShifts(
        tenantId,
        userId,
        swap.shift.startsAt,
        swap.shift.endsAt,
      );
      if (conflicts.length > 0) {
        throw new Error(
          "You cannot accept this swap because you have an overlapping shift.",
        );
      }
    }

    return this.shiftRepo.acceptSwapRequest(tenantId, swapId, userId);
  }

  async decideSwapRequest(
    tenantId: string,
    supervisorUserId: string,
    swapId: string,
    decision: "APPROVED" | "REJECTED" | "APPROVE" | "REJECT" | string,
    rejectionReason?: string,
  ): Promise<ShiftSwapRequestProps> {
    const normDecision: "APPROVED" | "REJECTED" =
      String(decision).toUpperCase().startsWith("APPROV")
        ? "APPROVED"
        : "REJECTED";

    return this.shiftRepo.decideSwapRequest(
      tenantId,
      swapId,
      supervisorUserId,
      normDecision,
      rejectionReason,
    );
  }

  async cancelSwapRequest(
    tenantId: string,
    userId: string,
    swapId: string,
  ): Promise<ShiftSwapRequestProps> {
    return this.shiftRepo.cancelSwapRequest(tenantId, swapId, userId);
  }

  async declineSwapRequest(
    tenantId: string,
    userId: string,
    swapId: string,
    reason?: string,
  ): Promise<ShiftSwapRequestProps> {
    return this.shiftRepo.declineSwapRequest(tenantId, swapId, userId, reason);
  }

  async getActiveStaff(
    tenantId: string,
    departmentId?: string,
    locationId?: string,
  ): Promise<ActiveStaffDto[]> {
    return this.shiftRepo.getActiveStaffForRota(
      tenantId,
      departmentId,
      locationId,
    );
  }
}
