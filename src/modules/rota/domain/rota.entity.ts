// src/modules/rota/domain/rota.entity.ts

export type ShiftType = "MORNING" | "AFTERNOON" | "NIGHT" | "ON_CALL";

export type ShiftStatus =
  | "SCHEDULED"
  | "CONFIRMED"
  | "SWAP_REQUESTED"
  | "COMPLETED"
  | "ABSENT"
  | "SWAPPED"
  | "CANCELLED";

export type CalendarType = "TENANT" | "STAFF" | "PATIENT";

export interface ShiftTemplateProps {
  id: string;
  tenantId: string;
  name: string;
  shiftType: ShiftType;
  startTime: string; // "08:00" - time specific
  endTime: string; // "16:00" - time specific
  color?: string;
  departmentId?: string | null;
  departmentName?: string;
  locationId?: string | null;
  locationName?: string;
  description?: string | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export interface ShiftTemplatePreset {
  name: string;
  shiftType: ShiftType;
  startTime: string;
  endTime: string;
  color: string;
  description: string;
}

export interface CalendarProps {
  id: string;
  tenantId: string;
  userId?: string | null;
  patientId?: string | null;
  scopeKey: string;
  type: CalendarType;
  name: string;
  timezone: string;
  createdAt?: Date;
  updatedAt?: Date;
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

export const DEFAULT_SHIFT_TIMES: Record<
  ShiftType,
  { startTime: string; endTime: string }
> = {
  MORNING: { startTime: "07:00", endTime: "15:00" },
  AFTERNOON: { startTime: "14:00", endTime: "21:00" },
  NIGHT: { startTime: "20:00", endTime: "08:00" },
  ON_CALL: { startTime: "08:00", endTime: "20:00" },
};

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
