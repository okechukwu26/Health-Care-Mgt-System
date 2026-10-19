// src/modules/calendar/domain/calendar.repository.ts
import { LeaveStatus, ShiftType } from "../../../generated/prisma/enums";
import type {
    CalendarEventDraft,
    CalendarEventRecord,
    DateRange,
    EnsureCalendarInput,
    LeaveRecord,
    ShiftRecord,
    TxContext,
  } from "./calendar.entity";
  
  export interface FacilityFilters {
  locationId?: string | undefined;
  departmentId?: string | undefined;
  shiftType?: ShiftType | string | undefined;
  shiftStatus?: string | undefined;
  leaveStatus?: LeaveStatus | string | undefined;
}
  
  export interface CalendarRepository {
    // ---- reads: one staff member ----
    findMemberShifts(tenantId: string, membershipId: string, range: DateRange): Promise<ShiftRecord[]>;
    findMemberLeaves(tenantId: string, membershipId: string, range: DateRange): Promise<LeaveRecord[]>;
    findStaffEvents(tenantId: string, userId: string, range: DateRange): Promise<CalendarEventRecord[]>;
    findUserIdByMembership(tenantId: string, membershipId: string): Promise<string | null>;
  
    // ---- reads: whole facility ----
    findFacilityShifts(tenantId: string, range: DateRange, filters: FacilityFilters): Promise<ShiftRecord[]>;
    findFacilityLeaves(tenantId: string, range: DateRange, filters: FacilityFilters): Promise<LeaveRecord[]>;
    findFacilityEvents(tenantId: string, range: DateRange, filters: FacilityFilters): Promise<CalendarEventRecord[]>;
  
    // ---- writes ----
    ensureCalendar(input: EnsureCalendarInput, tx?: TxContext): Promise<{ id: string }>;
    createEvent(draft: CalendarEventDraft, tx?: TxContext): Promise<CalendarEventRecord>;
    deleteEventsByAppointmentId(appointmentId: string, tx?: TxContext): Promise<void>;
  
    /** Joins `existing` if given, otherwise opens a new transaction. */
    transaction<T>(fn: (tx: TxContext) => Promise<T>, existing?: TxContext): Promise<T>;
  }