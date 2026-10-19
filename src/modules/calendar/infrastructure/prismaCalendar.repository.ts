// src/modules/calendar/infrastructure/prismaCalendar.repository.ts
import { db } from "../../../shared/kernel/prisma";
import { Prisma } from "../../../generated/prisma/client";
import {
  CalendarEventType,
  CalendarType,
  LeaveStatus,
  ShiftStatus,
  ShiftType,
} from "../../../generated/prisma/enums";
import type {
  CalendarEventDraft,
  CalendarEventRecord,
  DateRange,
  EnsureCalendarInput,
  LeaveRecord,
  ShiftRecord,
  TxContext,
} from "../domain/calendar.entity";
import type {
  CalendarRepository,
  FacilityFilters,
} from "../domain/calendar.repository";

const client = (tx?: TxContext) =>
  (tx as Prisma.TransactionClient | undefined) ?? db();

const nameSelect = { select: { id: true, name: true } } as const;
const personSelect = {
  select: { firstName: true, lastName: true, email: true },
} as const;

// Standard interval overlap: starts before the window ends AND ends after it starts.
const overlaps = (range: DateRange) => ({
  startDate: { lte: range.end },
  endDate: { gte: range.start },
});

export class PrismaCalendarRepository implements CalendarRepository {
  // ───────────────────────── reads: one staff member ─────────────────────────

  findMemberShifts(
    tenantId: string,
    membershipId: string,
    range: DateRange,
  ): Promise<ShiftRecord[]> {
    return db().shift.findMany({
      where: {
        tenantId,
        membershipId,
        shiftDate: { gte: range.start, lte: range.end },
        deletedAt: null,
      },
      include: {
        shiftTemplate: { select: { name: true, color: true } },
        department: nameSelect,
        location: nameSelect,
        attendances: {
          where: { deletedAt: null },
          select: {
            id: true,
            status: true,
            clockInTime: true,
            clockOutTime: true,
            totalSeconds: true,
            totalBreakSeconds: true,
            eodReport: { select: { id: true, reviewStatus: true } },
          },
        },
      },
      orderBy: [{ shiftDate: "asc" }, { startsAt: "asc" }],
    });
  }

  findMemberLeaves(
    tenantId: string,
    membershipId: string,
    range: DateRange,
  ): Promise<LeaveRecord[]> {
    return db().leaveRequest.findMany({
      where: { tenantId, membershipId, deletedAt: null, ...overlaps(range) },
      include: {
        department: nameSelect,
        location: nameSelect,
        reviewedBy: personSelect,
      },
      orderBy: { startDate: "asc" },
    });
  }

  findStaffEvents(
    tenantId: string,
    userId: string,
    range: DateRange,
  ): Promise<CalendarEventRecord[]> {
    return db().calendarEvent.findMany({
      where: {
        tenantId,
        userId,
        // Appointments are projected onto 3 calendars that all carry the clinician's userId.
        // Only read the staff projection, otherwise every appointment shows up 3 times.
        calendar: { type: CalendarType.STAFF },
        startsAt: { gte: range.start, lte: range.end },
        deletedAt: null,
      },
      include: {
        location: { select: { name: true } },
        department: { select: { name: true } },
      },
      orderBy: { startsAt: "asc" },
    });
  }

  async findUserIdByMembership(
    tenantId: string,
    membershipId: string,
  ): Promise<string | null> {
    const m = await db().membership.findFirst({
      where: { id: membershipId, tenantId, deletedAt: null },
      select: { userId: true },
    });
    return m?.userId ?? null;
  }

  // ───────────────────────── reads: whole facility ─────────────────────────

  findFacilityShifts(
    tenantId: string,
    range: DateRange,
    f: FacilityFilters,
  ): Promise<ShiftRecord[]> {
    const where: Prisma.ShiftWhereInput = {
      tenantId,
      shiftDate: { gte: range.start, lte: range.end },
      deletedAt: null,
      ...(f.locationId ? { locationId: f.locationId } : {}),
      ...(f.departmentId ? { departmentId: f.departmentId } : {}),
      ...(f.shiftType ? { shiftType: f.shiftType as ShiftType } : {}),
      ...(f.shiftStatus ? { status: f.shiftStatus as ShiftStatus } : {}),
    };

    return db().shift.findMany({
      where,
      include: {
        user: personSelect,
        shiftTemplate: { select: { name: true, color: true } },
        department: nameSelect,
        location: nameSelect,
        attendances: {
          where: { deletedAt: null },
          select: {
            id: true,
            status: true,
            clockInTime: true,
            clockOutTime: true,
          },
        },
      },
      orderBy: [{ shiftDate: "asc" }, { startsAt: "asc" }],
    });
  }

  findFacilityLeaves(
    tenantId: string,
    range: DateRange,
    f: FacilityFilters,
  ): Promise<LeaveRecord[]> {
    const where: Prisma.LeaveRequestWhereInput = {
      tenantId,
      deletedAt: null,
      ...overlaps(range),
      ...(f.locationId ? { locationId: f.locationId } : {}),
      ...(f.departmentId ? { departmentId: f.departmentId } : {}),
      ...(f.leaveStatus ? { status: f.leaveStatus as LeaveStatus } : {}),
    };

    return db().leaveRequest.findMany({
      where,
      include: {
        user: personSelect,
        department: nameSelect,
        location: nameSelect,
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
      orderBy: { startDate: "asc" },
    });
  }

  findFacilityEvents(
    tenantId: string,
    range: DateRange,
    f: FacilityFilters,
  ): Promise<CalendarEventRecord[]> {
    const where: Prisma.CalendarEventWhereInput = {
      tenantId,
      // facility view = the tenant calendar only; staff/patient copies would duplicate every appointment
      calendar: { type: CalendarType.TENANT },
      startsAt: { gte: range.start, lte: range.end },
      deletedAt: null,
      ...(f.locationId ? { locationId: f.locationId } : {}),
      ...(f.departmentId ? { departmentId: f.departmentId } : {}),
    };

    return db().calendarEvent.findMany({
      where,
      include: {
        department: { select: { name: true } },
        location: { select: { name: true } },
      },
      orderBy: { startsAt: "asc" },
    });
  }

  // ───────────────────────── writes ─────────────────────────

  async ensureCalendar(
    input: EnsureCalendarInput,
    tx?: TxContext,
  ): Promise<{ id: string }> {
    const c = client(tx);
    try {
      return await c.calendar.upsert({
        where: { scopeKey: input.scopeKey },
        update: {},
        create: {
          tenantId: input.tenantId,
          type: CalendarType[input.type],
          scopeKey: input.scopeKey,
          name: input.name,
          ...(input.userId ? { userId: input.userId } : {}),
          ...(input.patientId ? { patientId: input.patientId } : {}),
        },
        select: { id: true },
      });
    } catch (e) {
      // MariaDB/MySQL upserts are emulated (select, then insert), so two concurrent requests
      // can both try to insert. The loser hits the unique index on scopeKey; just read the winner.
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === "P2002"
      ) {
        return c.calendar.findUniqueOrThrow({
          where: { scopeKey: input.scopeKey },
          select: { id: true },
        });
      }
      throw e;
    }
  }

  createEvent(
    draft: CalendarEventDraft,
    tx?: TxContext,
  ): Promise<CalendarEventRecord> {
    return client(tx).calendarEvent.create({
      data: { ...draft, eventType: CalendarEventType[draft.eventType] },
    });
  }

  async deleteEventsByAppointmentId(
    appointmentId: string,
    tx?: TxContext,
  ): Promise<void> {
    await client(tx).calendarEvent.deleteMany({ where: { appointmentId } });
  }

  transaction<T>(
    fn: (tx: TxContext) => Promise<T>,
    existing?: TxContext,
  ): Promise<T> {
    if (existing) return fn(existing);
    return db().$transaction((tx) => fn(tx));
  }
}
