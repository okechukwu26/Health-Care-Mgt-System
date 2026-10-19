// src/modules/shift/domain/shift.repository.ts
import {
  ActiveStaffDto,
  ShiftProps,
  ShiftStatus,
  ShiftSwapRequestProps,
  ShiftType,
  SwapStatus,
} from "./shift.entity";

export interface ShiftFilterInput {
  tenantId: string;
  shiftTemplateId?: string | undefined;
  userId?: string | undefined;
  membershipId?: string | undefined;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  shiftType?: ShiftType | undefined;
  status?: ShiftStatus | undefined;
  startDate?: string | undefined;
  endDate?: string | undefined;
  search?: string | undefined;
  isOpen?: boolean | undefined;
  isExtraShift?: boolean | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface CreateShiftInput {
  tenantId: string;
  shiftTemplateId?: string | null | undefined;
  userId: string;
  membershipId?: string | null | undefined;
  staffProfileId?: string | null | undefined;
  assignedById?: string | null | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  shiftType?: ShiftType | undefined;
  status?: ShiftStatus | undefined;
  shiftDate: string; // "YYYY-MM-DD"
  startTime?: string | undefined; // "HH:mm"
  endTime?: string | undefined; // "HH:mm"
  startsAt?: Date | undefined;
  endsAt?: Date | undefined;
  timezone?: string | undefined;
  isExtraShift?: boolean | undefined;
  isOpen?: boolean | undefined;
  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;
}

export interface UpdateShiftInput {
  shiftTemplateId?: string | null | undefined;
  userId?: string | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  shiftType?: ShiftType | undefined;
  status?: ShiftStatus | undefined;
  shiftDate?: string | undefined;
  startTime?: string | undefined;
  endTime?: string | undefined;
  startsAt?: Date | undefined;
  endsAt?: Date | undefined;
  role?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  notes?: string | null | undefined;
  isOpen?: boolean | undefined;
  isExtraShift?: boolean | undefined;
}

export interface CreateSwapRequestInput {
  tenantId: string;
  shiftId: string;
  requestedById: string;
  targetUserId?: string | null | undefined;
  reason?: string | null | undefined;
}

export interface ShiftRepository {
  findShifts(filter: ShiftFilterInput): Promise<ShiftProps[]>;
  findShiftById(tenantId: string, id: string): Promise<ShiftProps | null>;
  findShiftsByIds(tenantId: string, id: string[]): Promise<ShiftProps[] | []>;
  findConflictingShifts(
    tenantId: string,
    userId: string,
    startsAt: Date,
    endsAt: Date,
    excludeShiftId?: string,
  ): Promise<ShiftProps[]>;
  createShift(data: CreateShiftInput): Promise<ShiftProps>;
  createManyShifts(dataList: CreateShiftInput[]): Promise<ShiftProps[]>;
  updateShift(
    tenantId: string,
    id: string,
    data: UpdateShiftInput,
  ): Promise<ShiftProps>;
  deleteShift(tenantId: string, id: string): Promise<boolean>;
  findOpenShifts(filter: ShiftFilterInput): Promise<ShiftProps[]>;
  claimShift(
    tenantId: string,
    shiftId: string,
    userId: string,
  ): Promise<ShiftProps>;
  transferShift(
    tenantId: string,
    shiftId: string,
    targetUserId: string,
    transferNotes?: string,
  ): Promise<ShiftProps>;

  // Swaps
  createSwapRequest(data: CreateSwapRequestInput): Promise<ShiftSwapRequestProps>;
  findSwapRequests(
    tenantId: string,
    filter?: {
      userId?: string | undefined;
      targetUserId?: string | undefined;
      status?: SwapStatus | undefined;
      shiftId?: string | undefined;
    },
  ): Promise<ShiftSwapRequestProps[]>;
  findSwapRequestById(
    tenantId: string,
    id: string,
  ): Promise<ShiftSwapRequestProps | null>;
  acceptSwapRequest(
    tenantId: string,
    id: string,
    targetUserId: string,
  ): Promise<ShiftSwapRequestProps>;
  decideSwapRequest(
    tenantId: string,
    id: string,
    approvedById: string,
    decision: "APPROVED" | "REJECTED",
    rejectionReason?: string,
  ): Promise<ShiftSwapRequestProps>;
  cancelSwapRequest(
    tenantId: string,
    id: string,
    userId: string,
  ): Promise<ShiftSwapRequestProps>;
  declineSwapRequest(
    tenantId: string,
    id: string,
    userId: string,
    reason?: string,
  ): Promise<ShiftSwapRequestProps>;

  getActiveStaffForRota(
    tenantId: string,
    departmentId?: string | undefined,
    locationId?: string | undefined,
  ): Promise<ActiveStaffDto[]>;
}
