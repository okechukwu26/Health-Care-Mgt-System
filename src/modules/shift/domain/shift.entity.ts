// src/modules/shift/domain/shift.entity.ts

export type ShiftType = "MORNING" | "AFTERNOON" | "NIGHT" | "ON_CALL";

export type ShiftStatus =
  | "SCHEDULED"
  | "CONFIRMED"
  | "SWAP_REQUESTED"
  | "COMPLETED"
  | "ABSENT"
  | "SWAPPED"
  | "CANCELLED";

export type SwapStatus =
  | "PENDING_PEER"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED"
  | "EXPIRED";

export interface ShiftProps {
  id: string;
  tenantId: string;
  shiftTemplateId?: string | null | undefined;
  shiftTemplateName?: string | undefined;
  shiftColor?: string | undefined;
  userId: string;
  membershipId: string;
  staffProfileId?: string | null | undefined;
  assignedById?: string | null | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;

  shiftType: ShiftType;
  status: ShiftStatus;

  isExtraShift: boolean;
  isOpen: boolean;
  claimedAt?: Date | null | undefined;

  shiftDate: Date | string;
  timezone: string;
  startsAt: Date;
  endsAt: Date;
  startTime?: string | undefined;
  endTime?: string | undefined;

  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;

  // Joined display properties
  staffName?: string | undefined;
  staffEmail?: string | undefined;
  departmentName?: string | undefined;
  locationName?: string | undefined;
  assignedByName?: string | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
  deletedAt?: Date | null | undefined;
}

export interface ShiftSwapRequestProps {
  id: string;
  tenantId: string;
  shiftId: string;
  requestedById: string;
  targetUserId?: string | null | undefined;
  status: SwapStatus;
  reason?: string | null | undefined;
  acceptedAt?: Date | null | undefined;
  approvedById?: string | null | undefined;
  decidedAt?: Date | null | undefined;
  rejectionReason?: string | null | undefined;
  expiresAt?: Date | null | undefined;

  // Joined display properties
  requestedByName?: string | undefined;
  requestedByEmail?: string | undefined;
  targetUserName?: string | undefined;
  targetUserEmail?: string | undefined;
  approvedByName?: string | undefined;
  shift?: ShiftProps | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export interface ActiveStaffDto {
  userId: string;
  membershipId: string;
  staffProfileId?: string | null | undefined;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null | undefined;
  role: string;
  departmentId?: string | null | undefined;
  departmentName?: string | null | undefined;
  locationId?: string | null | undefined;
  locationName?: string | null | undefined;
  jobTitle?: string | null | undefined;
  specialty?: string | null | undefined;
}

export function calculateShiftDatetimes(
  shiftDateStr: string,
  startTime: string,
  endTime: string,
): { startsAt: Date; endsAt: Date } {
  const dateParts = shiftDateStr.split("-");
  const year = parseInt(dateParts[0] || "2026", 10);
  const month = parseInt(dateParts[1] || "1", 10);
  const day = parseInt(dateParts[2] || "1", 10);

  const startParts = startTime.split(":");
  const startH = parseInt(startParts[0] || "0", 10);
  const startM = parseInt(startParts[1] || "0", 10);

  const endParts = endTime.split(":");
  const endH = parseInt(endParts[0] || "0", 10);
  const endM = parseInt(endParts[1] || "0", 10);

  const startsAt = new Date(Date.UTC(year, month - 1, day, startH, startM, 0));
  const endsAt = new Date(Date.UTC(year, month - 1, day, endH, endM, 0));

  if (endsAt.getTime() <= startsAt.getTime()) {
    endsAt.setUTCDate(endsAt.getUTCDate() + 1);
  }

  return { startsAt, endsAt };
}

export function checkIntervalOverlap(
  startA: Date,
  endA: Date,
  startB: Date,
  endB: Date,
): boolean {
  return startA.getTime() < endB.getTime() && endA.getTime() > startB.getTime();
}
