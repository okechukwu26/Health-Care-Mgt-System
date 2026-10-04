// src/modules/rota/domain/rota.repository.ts
import {
  ActiveStaffDto,
  ShiftTemplatePreset,
  ShiftTemplateProps,
  ShiftType,
} from "./rota.entity";
import { ShiftProps } from "../../shift/domain/shift.entity";

export interface ShiftTemplateFilterInput {
  tenantId: string;
  departmentId?: string | undefined;
  locationId?: string | undefined;
  shiftType?: ShiftType | undefined;
  isActive?: boolean | undefined;
  search?: string | undefined;
}

export interface CreateShiftTemplateInput {
  tenantId: string;
  name: string;
  shiftType: ShiftType;
  startTime: string; // "08:00"
  endTime: string; // "16:00"
  color?: string | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  description?: string | null | undefined;
  isActive?: boolean | undefined;
}

export interface UpdateShiftTemplateInput {
  name?: string | undefined;
  shiftType?: ShiftType | undefined;
  startTime?: string | undefined;
  endTime?: string | undefined;
  color?: string | undefined;
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  description?: string | null | undefined;
  isActive?: boolean | undefined;
}

export interface AutoGenerateRotaInput {
  tenantId: string;
  startDate: string; // "YYYY-MM-DD"
  endDate: string; // "YYYY-MM-DD"
  departmentId?: string | null | undefined;
  locationId?: string | null | undefined;
  wardOrLocation?: string | null | undefined;
  shiftTemplateIds?: string[] | undefined;
  shiftTypes?: ShiftType[] | undefined;
  slotsPerShift?: Partial<Record<ShiftType, number>> | undefined;
  staffUserIds?: string[] | undefined;
  notifyStaff?: boolean | undefined;
}

export interface AutoGenerateRotaResult {
  totalShiftsCreated: number;
  dateRange: { start: string; end: string };
  shifts: ShiftProps[];
  staffCount: number;
  shiftTypeBreakdown: Record<ShiftType, number>;
  unassignedSlots: number;
}

export interface SendRotaNotificationInput {
  tenantId: string;
  startDate?: string | undefined;
  endDate?: string | undefined;
  departmentId?: string | undefined;
  shiftIds?: string[] | undefined;
}

export interface RotaRepository {
  findShiftTemplates(
    filter: ShiftTemplateFilterInput,
  ): Promise<ShiftTemplateProps[]>;
  findShiftTemplateById(
    tenantId: string,
    id: string,
  ): Promise<ShiftTemplateProps | null>;
  createShiftTemplate(
    data: CreateShiftTemplateInput,
  ): Promise<ShiftTemplateProps>;
  updateShiftTemplate(
    tenantId: string,
    id: string,
    data: UpdateShiftTemplateInput,
  ): Promise<ShiftTemplateProps>;
  deleteShiftTemplate(tenantId: string, id: string): Promise<boolean>;
  seedStandardShiftTemplates(
    tenantId: string,
    locationId: string,
    departmentId: string,
  ): Promise<ShiftTemplateProps[]>;

  getActiveStaffForRota(
    tenantId: string,
    departmentId?: string | undefined,
    locationId?: string | undefined,
  ): Promise<ActiveStaffDto[]>;
}
