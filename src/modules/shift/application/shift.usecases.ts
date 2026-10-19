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
import { prisma } from "../../../shared/kernel/prisma";
import { RotaEmailService } from "../../rota/application/rotaEmail.service";
import { resolveStaffClinicalInfo } from "../domain/clinicalRole.helper";

export class ShiftUseCases {
  constructor(
    private readonly shiftRepo: ShiftRepository,
    private readonly rotaEmailService: RotaEmailService = new RotaEmailService(),
  ) {}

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

    // Role validation: staff must be clinical (doctor, nurse, pharmacist, etc.), not pure admin
    if (data.userId) {
      const membership = await prisma.membership.findFirst({
        where: { tenantId, userId: data.userId, status: "ACTIVE" },
        include: {
          roles: { include: { role: true } },
          staffProfile: true,
        },
      });

      if (!membership) {
        throw new Error("Assigned staff member does not have an active membership in this facility.");
      }

      const { isEligibleForShift, clinicalRole } = resolveStaffClinicalInfo(membership);
      if (!isEligibleForShift) {
        throw new Error(
          "Staff member does not have a clinical role (Doctor, Nurse, Pharmacist, Lab Tech, etc.) eligible for duty shift assignment.",
        );
      }

      // If role was not supplied or was generic/admin, attach their verified clinical role
      if (!data.role || /super\s*admin|administrator|admin\b/i.test(data.role)) {
        data = { ...data, role: clinicalRole };
      }
    }

    const created = await this.shiftRepo.createShift({
      ...data,
      tenantId,
      assignedById,
      startsAt,
      endsAt,
    });

    this.notifyShiftAssigned(tenantId, created).catch((err) =>
      console.error("[shift-usecases] notify assigned shift error:", err),
    );

    return created;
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

    if (data.userId && data.userId !== existing.userId) {
      const membership = await prisma.membership.findFirst({
        where: { tenantId, userId: data.userId, status: "ACTIVE" },
        include: {
          roles: { include: { role: true } },
          staffProfile: true,
        },
      });

      if (!membership) {
        throw new Error("Assigned staff member does not have an active membership in this facility.");
      }

      const { isEligibleForShift, clinicalRole } = resolveStaffClinicalInfo(membership);
      if (!isEligibleForShift) {
        throw new Error(
          "Staff member does not have a clinical role (Doctor, Nurse, etc.) eligible for duty shift assignment.",
        );
      }

      if (!data.role || /super\s*admin|administrator|admin\b/i.test(data.role)) {
        data = { ...data, role: clinicalRole };
      }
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

      const updated = await this.shiftRepo.updateShift(tenantId, id, {
        ...data,
        startsAt,
        endsAt,
      });

      if (data.userId && data.userId !== existing.userId && !updated.isOpen) {
        this.notifyShiftAssigned(tenantId, updated).catch((err) =>
          console.error(
            "[shift-usecases] notify updated assigned shift error:",
            err,
          ),
        );
      }

      return updated;
    }

    const updated = await this.shiftRepo.updateShift(tenantId, id, data);
    if (data.userId && data.userId !== existing.userId && !updated.isOpen) {
      this.notifyShiftAssigned(tenantId, updated).catch((err) =>
        console.error(
          "[shift-usecases] notify updated assigned shift error:",
          err,
        ),
      );
    }
    return updated;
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

    // Clinical eligibility validation
    const claimingMembership = await prisma.membership.findFirst({
      where: { tenantId, userId, status: "ACTIVE" },
      include: {
        roles: { include: { role: true } },
        staffProfile: true,
      },
    });

    if (!claimingMembership) {
      throw new Error("Active membership not found for claiming staff");
    }

    const { isEligibleForShift } = resolveStaffClinicalInfo(claimingMembership);
    if (!isEligibleForShift) {
      throw new Error(
        "Only clinical staff (Doctor, Nurse, etc.) are eligible to claim duty shifts.",
      );
    }

    const claimed = await this.shiftRepo.claimShift(tenantId, shiftId, userId);

    this.notifyShiftAssigned(tenantId, claimed).catch((err) =>
      console.error("[shift-usecases] notify claimed shift error:", err),
    );

    return claimed;
  }

  async transferShift(
    tenantId: string,
    shiftId: string,
    targetUserId: string,
    transferNotes?: string,
  ): Promise<ShiftProps> {
    const shift = await this.shiftRepo.findShiftById(tenantId, shiftId);
    if (!shift) {
      throw new Error(`Shift entry ${shiftId} not found`);
    }

    if (shift.userId === targetUserId) {
      throw new Error("Shift is already assigned to this staff member");
    }

    // Overlap validation: ensure target staff has NO conflicting shift on this date & time
    const conflicts = await this.shiftRepo.findConflictingShifts(
      tenantId,
      targetUserId,
      shift.startsAt,
      shift.endsAt,
      shiftId,
    );

    if (conflicts.length > 0) {
      throw new Error(
        `Target staff already has another shift scheduled on this date and time (${shift.startsAt.toISOString()} to ${shift.endsAt.toISOString()}). Shifts cannot overlap.`,
      );
    }

    // Clinical eligibility validation for transfer target
    const targetMembership = await prisma.membership.findFirst({
      where: { tenantId, userId: targetUserId, status: "ACTIVE" },
      include: {
        roles: { include: { role: true } },
        staffProfile: true,
      },
    });

    if (!targetMembership) {
      throw new Error(
        "Target staff member does not have an active membership in this facility",
      );
    }

    const { isEligibleForShift } = resolveStaffClinicalInfo(targetMembership);
    if (!isEligibleForShift) {
      throw new Error(
        "Target staff member does not have a clinical role (Doctor, Nurse, etc.) eligible for duty shift assignment.",
      );
    }

    const transferred = await this.shiftRepo.transferShift(
      tenantId,
      shiftId,
      targetUserId,
      transferNotes,
    );

    this.notifyShiftAssigned(tenantId, transferred).catch((err) =>
      console.error("[shift-usecases] notify transferred shift error:", err),
    );

    return transferred;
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

    const created = await this.shiftRepo.createShift({
      ...data,
      tenantId,
      userId,
      isExtraShift: true,
      status: "CONFIRMED",
      startsAt,
      endsAt,
    });

    this.notifyShiftAssigned(tenantId, created).catch((err) =>
      console.error("[shift-usecases] notify extra shift error:", err),
    );

    return created;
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

    if (targetUserId && targetUserId === userId) {
      throw new Error("You cannot swap a shift with yourself");
    }

    const existingSwaps = await this.shiftRepo.findSwapRequests(tenantId, { shiftId });
    const hasActiveSwap = existingSwaps.some(
      (s) => s.status === "PENDING_PEER" || s.status === "PENDING_APPROVAL",
    );
    if (hasActiveSwap) {
      throw new Error("A swap request is already pending for this shift");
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
    if (swap.requestedById === userId) {
      throw new Error("You cannot accept your own swap request");
    }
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

    const accepted = await this.shiftRepo.acceptSwapRequest(
      tenantId,
      swapId,
      userId,
    );

    if (accepted.status === "APPROVED") {
      this.notifyShiftSwapped(tenantId, accepted).catch((err) =>
        console.error("[shift-usecases] notify swap accepted error:", err),
      );
    }

    return accepted;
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

    const decided = await this.shiftRepo.decideSwapRequest(
      tenantId,
      swapId,
      supervisorUserId,
      normDecision,
      rejectionReason,
    );

    if (decided.status === "APPROVED") {
      this.notifyShiftSwapped(tenantId, decided).catch((err) =>
        console.error("[shift-usecases] notify swap decision error:", err),
      );
    }

    return decided;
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

  // ==========================================
  // NOTIFICATION HELPERS
  // ==========================================
  private async notifyShiftAssigned(
    tenantId: string,
    shift: ShiftProps,
  ): Promise<void> {
    if (!shift.userId || shift.isOpen) return;

    try {
      let staffEmail = shift.staffEmail;
      let staffName = shift.staffName;

      if (!staffEmail || !staffName) {
        const user = await prisma.user.findUnique({
          where: { id: shift.userId },
          select: { firstName: true, lastName: true, email: true },
        });
        if (user) {
          staffEmail = staffEmail || user.email;
          staffName =
            staffName ||
            `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
            user.email;
        }
      }

      if (!staffEmail) return;

      const tenant = await prisma.tenant.findUnique({
        where: { id: tenantId },
        select: { name: true, logoUrl: true },
      });

      const tenantName = tenant?.name || "VitalCore Healthcare Network";
      const tenantLogoUrl = tenant?.logoUrl || undefined;

      await this.rotaEmailService.sendShiftAssignedEmail({
        shift,
        staffEmail,
        staffName: staffName || "Staff Member",
        tenantName,
        tenantLogoUrl,
      });
    } catch (error) {
      console.error("[shift-usecases] notifyShiftAssigned failed:", error);
    }
  }

  private async notifyShiftSwapped(
    tenantId: string,
    swap: ShiftSwapRequestProps,
  ): Promise<void> {
    try {
      let shift = swap.shift;
      if (!shift) {
        const found = await this.shiftRepo.findShiftById(tenantId, swap.shiftId);
        if (found) shift = found;
      }
      if (!shift) {
        console.warn(
          `[shift-usecases] Cannot send swap email: shift ${swap.shiftId} not found`,
        );
        return;
      }

      let requesterEmail = swap.requestedByEmail;
      let requesterName = swap.requestedByName;
      if (!requesterEmail || !requesterName) {
        const reqUser = await prisma.user.findUnique({
          where: { id: swap.requestedById },
          select: { firstName: true, lastName: true, email: true },
        });
        if (reqUser) {
          requesterEmail = requesterEmail || reqUser.email;
          requesterName =
            requesterName ||
            `${reqUser.firstName || ""} ${reqUser.lastName || ""}`.trim() ||
            reqUser.email;
        }
      }

      let targetEmail = swap.targetUserEmail;
      let targetName = swap.targetUserName;
      if (swap.targetUserId && (!targetEmail || !targetName)) {
        const targetUser = await prisma.user.findUnique({
          where: { id: swap.targetUserId },
          select: { firstName: true, lastName: true, email: true },
        });
        if (targetUser) {
          targetEmail = targetEmail || targetUser.email;
          targetName =
            targetName ||
            `${targetUser.firstName || ""} ${targetUser.lastName || ""}`.trim() ||
            targetUser.email;
        }
      }

      if (!requesterEmail && !targetEmail) return;

      const tenant = await prisma.tenant.findUnique({
        where: { id: tenantId },
        select: { name: true, logoUrl: true },
      });

      const tenantName = tenant?.name || "VitalCore Healthcare Network";
      const tenantLogoUrl = tenant?.logoUrl || undefined;

      await this.rotaEmailService.sendShiftSwappedEmails({
        shift,
        requesterName: requesterName || "Colleague",
        requesterEmail: requesterEmail || "",
        targetName: targetName || "Colleague",
        targetEmail: targetEmail || "",
        tenantName,
        tenantLogoUrl,
      });
    } catch (error) {
      console.error("[shift-usecases] notifyShiftSwapped failed:", error);
    }
  }
}
