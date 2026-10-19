// src/modules/calendar/application/calendar.usecase.ts
import {
  CalendarRepository,
  FacilityFilters,
} from "../domain/calendar.repository";
import {
  buildAppointmentEventDrafts,
  calendarScopeKey,
  CreateAppointmentCalendarEntriesInput,
  DateRange,
  EVENT_COLOR,
  leaveStatusColor,
  personName,
  SHIFT_DEFAULT_COLOR,
  summarizeFacilityCalendar,
  summarizeMemberCalendar,
  TxContext,
} from "../domain/calendar.entity";

export interface GetMemberCalendarInput {
  tenantId: string;
  membershipId: string;
  requester: {
    userId?: string | undefined;
    membershipId?: string | undefined;
  };
  range: DateRange;
}

export interface GetFacilityCalendarInput {
  tenantId: string;
  range: DateRange;
  filters: FacilityFilters;
}

export class CalendarUseCases {
  constructor(private readonly calendarRepository: CalendarRepository) {}

  async getMemberCalendar(input: GetMemberCalendarInput) {
    const { tenantId, membershipId, requester, range } = input;

    // Resolve target staff member's userId for personal calendar events
    let targetUserId =
      membershipId === requester.membershipId && requester.userId
        ? requester.userId
        : null;

    if (!targetUserId) {
      targetUserId = await this.calendarRepository.findUserIdByMembership(
        tenantId,
        membershipId,
      );
    }

    const [shifts, leaves, events] = await Promise.all([
      this.calendarRepository.findMemberShifts(tenantId, membershipId, range),
      this.calendarRepository.findMemberLeaves(tenantId, membershipId, range),
      targetUserId
        ? this.calendarRepository.findStaffEvents(tenantId, targetUserId, range)
        : Promise.resolve([]),
    ]);

    const formattedShifts = shifts.map((s) => ({
      id: s.id,
      itemType: "SHIFT" as const,
      title: s.shiftTemplate?.name || `${s.shiftType} Shift`,
      shiftType: s.shiftType,
      status: s.status,
      date: s.shiftDate,
      startsAt: s.startsAt,
      endsAt: s.endsAt,
      role: s.role,
      wardOrLocation: s.wardOrLocation,
      departmentId: s.departmentId,
      departmentName: s.department?.name,
      locationId: s.locationId,
      locationName: s.location?.name,
      color: s.shiftTemplate?.color || SHIFT_DEFAULT_COLOR,
      isExtraShift: s.isExtraShift,
      isOpen: s.isOpen,
      attendance: s.attendances?.[0] || null,
    }));

    const formattedLeaves = leaves.map((l) => ({
      id: l.id,
      itemType: "LEAVE" as const,
      title: `${l.leaveType} Leave (${l.status})`,
      leaveType: l.leaveType,
      status: l.status,
      startDate: l.startDate,
      endDate: l.endDate,
      daysCount: l.daysCount,
      reason: l.reason,
      reviewNote: l.reviewNote,
      reviewedByName: l.reviewedBy ? personName(l.reviewedBy) : undefined,
      departmentId: l.departmentId,
      departmentName: l.department?.name,
      locationId: l.locationId,
      locationName: l.location?.name,
      color: leaveStatusColor(l.status),
    }));

    const formattedEvents = events.map((e) => ({
      id: e.id,
      itemType: "EVENT" as const,
      title: e.title,
      eventType: e.eventType,
      description: e.description,
      startsAt: e.startsAt,
      endsAt: e.endsAt,
      durationMinutes: e.durationMinutes,
      locationName: e.locationName || e.location?.name,
      departmentName: e.departmentName || e.department?.name,
      color: EVENT_COLOR,
    }));

    const summary = summarizeMemberCalendar(shifts, leaves);

    return {
      shifts: formattedShifts,
      leaveRequests: formattedLeaves,
      events: formattedEvents,
      summary,
    };
  }

  async getFacilityCalendar(input: GetFacilityCalendarInput) {
    const { tenantId, range, filters } = input;

    const [shifts, leaves, events] = await Promise.all([
      this.calendarRepository.findFacilityShifts(tenantId, range, filters),
      this.calendarRepository.findFacilityLeaves(tenantId, range, filters),
      this.calendarRepository.findFacilityEvents(tenantId, range, filters),
    ]);

    const formattedShifts = shifts.map((s) => ({
      id: s.id,
      itemType: "SHIFT" as const,
      staffName: personName(s.user),
      staffEmail: s.user?.email,
      userId: s.userId,
      membershipId: s.membershipId,
      title: `${s.user ? s.user.firstName : "Staff"} - ${s.shiftTemplate?.name || s.shiftType}`,
      shiftType: s.shiftType,
      status: s.status,
      date: s.shiftDate,
      startsAt: s.startsAt,
      endsAt: s.endsAt,
      role: s.role,
      wardOrLocation: s.wardOrLocation,
      departmentId: s.departmentId,
      departmentName: s.department?.name,
      locationId: s.locationId,
      locationName: s.location?.name,
      color: s.shiftTemplate?.color || SHIFT_DEFAULT_COLOR,
      isExtraShift: s.isExtraShift,
      isOpen: s.isOpen,
      attendance: s.attendances?.[0] || null,
    }));

    const formattedLeaves = leaves.map((l) => ({
      id: l.id,
      itemType: "LEAVE" as const,
      staffName: personName(l.user),
      staffEmail: l.user?.email,
      userId: l.userId,
      membershipId: l.membershipId,
      title: `${l.user ? l.user.firstName : "Staff"} - ${l.leaveType} Leave`,
      leaveType: l.leaveType,
      status: l.status,
      startDate: l.startDate,
      endDate: l.endDate,
      daysCount: l.daysCount,
      reason: l.reason,
      reviewNote: l.reviewNote,
      departmentId: l.departmentId,
      departmentName: l.department?.name,
      locationId: l.locationId,
      locationName: l.location?.name,
      color: leaveStatusColor(l.status),
    }));

    const formattedEvents = events.map((e) => ({
      id: e.id,
      itemType: "EVENT" as const,
      title: e.title,
      eventType: e.eventType,
      description: e.description,
      startsAt: e.startsAt,
      endsAt: e.endsAt,
      durationMinutes: e.durationMinutes,
      locationName: e.locationName || e.location?.name,
      departmentName: e.departmentName || e.department?.name,
      color: EVENT_COLOR,
    }));

    const summary = summarizeFacilityCalendar(shifts, leaves, events, new Date());

    return {
      shifts: formattedShifts,
      leaveRequests: formattedLeaves,
      events: formattedEvents,
      summary,
    };
  }

  // ───────────────────────── Appointment projections ─────────────────────────

  async ensureTenantCalendar(
    tenantId: string,
    tenantName?: string,
    tx?: TxContext,
  ): Promise<{ id: string }> {
    return this.calendarRepository.ensureCalendar(
      {
        tenantId,
        type: "TENANT",
        scopeKey: calendarScopeKey.tenant(tenantId),
        name: tenantName
          ? `${tenantName} Facility Calendar`
          : "Facility General Calendar",
      },
      tx,
    );
  }

  async ensureStaffCalendar(
    tenantId: string,
    userId: string,
    staffName?: string,
    tx?: TxContext,
  ): Promise<{ id: string }> {
    return this.calendarRepository.ensureCalendar(
      {
        tenantId,
        userId,
        type: "STAFF",
        scopeKey: calendarScopeKey.staff(tenantId, userId),
        name: staffName ? `${staffName} Duty Calendar` : "Staff Duty Calendar",
      },
      tx,
    );
  }

  async ensurePatientCalendar(
    tenantId: string,
    patientId: string,
    patientName?: string,
    tx?: TxContext,
  ): Promise<{ id: string }> {
    return this.calendarRepository.ensureCalendar(
      {
        tenantId,
        patientId,
        type: "PATIENT",
        scopeKey: calendarScopeKey.patient(tenantId, patientId),
        name: patientName
          ? `${patientName} Appointments Calendar`
          : "Patient Appointments Calendar",
      },
      tx,
    );
  }

  async createAppointmentCalendarEntries(
    input: CreateAppointmentCalendarEntriesInput,
    tx?: TxContext,
  ) {
    return this.calendarRepository.transaction(async (trx) => {
      const [tenantCalendar, staffCalendar, patientCalendar] =
        await Promise.all([
          this.ensureTenantCalendar(input.tenantId, undefined, trx),
          this.ensureStaffCalendar(
            input.tenantId,
            input.clinicianId,
            input.clinicianName,
            trx,
          ),
          this.ensurePatientCalendar(
            input.tenantId,
            input.patientId,
            input.patientName,
            trx,
          ),
        ]);

      const drafts = buildAppointmentEventDrafts(input, {
        tenant: tenantCalendar.id,
        staff: staffCalendar.id,
        patient: patientCalendar.id,
      });

      const [patientEvent, staffEvent, tenantEvent] = await Promise.all([
        this.calendarRepository.createEvent(drafts.patient, trx),
        this.calendarRepository.createEvent(drafts.staff, trx),
        this.calendarRepository.createEvent(drafts.tenant, trx),
      ]);

      return { patientEvent, staffEvent, tenantEvent };
    }, tx);
  }

  async replaceAppointmentCalendarEntries(
    input: CreateAppointmentCalendarEntriesInput,
    tx?: TxContext,
  ) {
    return this.calendarRepository.transaction(async (trx) => {
      await this.calendarRepository.deleteEventsByAppointmentId(
        input.appointmentId,
        trx,
      );
      return this.createAppointmentCalendarEntries(input, trx);
    }, tx);
  }

  async removeAppointmentCalendarEntries(
    appointmentId: string,
    tx?: TxContext,
  ) {
    await this.calendarRepository.deleteEventsByAppointmentId(appointmentId, tx);
  }
}
