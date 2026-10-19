// src/modules/attendance/application/attendance.usecases.ts
import {
  PaginatedAttendanceProps,
  ShiftAttendanceProps,
} from "../domain/attendance.entity";
import {
  AttendanceFilterInput,
  AttendanceRepository,
  CreateAttendanceInput,
} from "../domain/attendance.repository";
import { timesheetRepository } from "../../timesheet";

export class AttendanceUseCases {
  constructor(private readonly attendanceRepo: AttendanceRepository) {}

  async getAttendances(
    tenantId: string,
    filter: AttendanceFilterInput,
  ): Promise<PaginatedAttendanceProps> {
    return this.attendanceRepo.findAttendances({ ...filter, tenantId });
  }

  async getMyAttendance(
    tenantId: string,
    userId: string,
    filter?: Omit<AttendanceFilterInput, "tenantId" | "userId">,
  ): Promise<PaginatedAttendanceProps> {
    return this.attendanceRepo.findAttendances({
      ...filter,
      tenantId,
      userId,
    });
  }

  async getAttendanceList(
    tenantId: string,
    filter: AttendanceFilterInput,
  ): Promise<ShiftAttendanceProps[]> {
    return this.attendanceRepo.findAttendanceList({ ...filter, tenantId });
  }

  async getAttendanceById(
    tenantId: string,
    id: string,
  ): Promise<ShiftAttendanceProps> {
    const attendance = await this.attendanceRepo.findAttendanceById(
      tenantId,
      id,
    );
    if (!attendance) {
      throw new Error(`Attendance record ${id} not found`);
    }
    return attendance;
  }

  async getMyActiveAttendance(
    tenantId: string,
    userId: string,
  ): Promise<ShiftAttendanceProps | null> {
    return this.attendanceRepo.findActiveAttendanceByUserId(tenantId, userId);
  }

  async clockIn(
    tenantId: string,
    userId: string,
    data: {
      shiftId?: string;
      shiftTemplateId?: string;
      locationId?: string;
      departmentId?: string;
      isExtraShift?: boolean;
      clockInMethod?: any;
      notes?: string;
      ipAddress?: string;
      deviceInfo?: string;
    },
  ): Promise<ShiftAttendanceProps> {
    const active = await this.attendanceRepo.findActiveAttendanceByUserId(
      tenantId,
      userId,
    );
    if (active) {
      if (data.shiftId && active.shiftId === data.shiftId) {
        return active;
      }
      throw new Error(
        "You already have an active duty session. Please clock out of your current shift before clocking in again.",
      );
    }

    const shiftDateStr = new Date().toISOString().slice(0, 10);

    return this.attendanceRepo.createAttendance({
      tenantId,
      userId,
      shiftId: data.shiftId || null,
      shiftTemplateId: data.shiftTemplateId || null,
      locationId: data.locationId || null,
      departmentId: data.departmentId || null,
      isExtraShift: data.isExtraShift || false,
      clockInTime: new Date(),
      clockInMethod: data.clockInMethod || "WEB",
      status: "CLOCKED_IN",
      shiftDate: shiftDateStr,
      notes: data.notes || null,
      ipAddress: data.ipAddress || null,
      deviceInfo: data.deviceInfo || null,
    });
  }

  async clockOut(
    tenantId: string,
    userId: string,
    data?: {
      attendanceId?: string;
      notes?: string;
      clockOutMethod?: any;
    },
  ): Promise<ShiftAttendanceProps> {
    let attendance: ShiftAttendanceProps | null = null;

    if (data?.attendanceId) {
      attendance = await this.attendanceRepo.findAttendanceById(
        tenantId,
        data.attendanceId,
      );
    } else {
      attendance = await this.attendanceRepo.findActiveAttendanceByUserId(
        tenantId,
        userId,
      );
    }

    if (!attendance) {
      throw new Error("No active clocked-in session found to clock out.");
    }

    if (attendance.userId !== userId) {
      throw new Error("Cannot clock out of another staff member's session");
    }

    // If currently on break, end break first
    if (attendance.status === "ON_BREAK") {
      attendance = await this.attendanceRepo.endAttendanceBreak(
        tenantId,
        attendance.id,
        userId,
      );
    }

    const clockOutTime = new Date();
    const clockInTime = new Date(attendance.clockInTime);
    const totalBreakSeconds = attendance.totalBreakSeconds || 0;

    const totalSeconds = Math.max(
      0,
      Math.floor((clockOutTime.getTime() - clockInTime.getTime()) / 1000) -
        totalBreakSeconds,
    );

    let overtimeSeconds = 0;
    let earlyDepartureSeconds = 0;

    if (attendance.shiftEndsAt) {
      const shiftEnd = new Date(attendance.shiftEndsAt);
      if (clockOutTime > shiftEnd) {
        overtimeSeconds = Math.floor(
          (clockOutTime.getTime() - shiftEnd.getTime()) / 1000,
        );
      } else if (clockOutTime < shiftEnd) {
        earlyDepartureSeconds = Math.floor(
          (shiftEnd.getTime() - clockOutTime.getTime()) / 1000,
        );
      }
    }

    const clockedOut = await this.attendanceRepo.updateAttendance(
      tenantId,
      attendance.id,
      {
        clockOutTime,
        clockOutMethod: data?.clockOutMethod || "WEB",
        status: "CLOCKED_OUT",
        activeKey: null,
        totalSeconds,
        overtimeSeconds,
        earlyDepartureSeconds,
        notes: data?.notes
          ? `${attendance.notes ? attendance.notes + " | " : ""}${data.notes}`
          : (attendance.notes || undefined),
      },
    );

    try {
      await timesheetRepository.syncSessionToTimesheetEntry(
        tenantId,
        attendance.id,
      );
    } catch (err) {
      console.error(
        `[clockOut] Failed to sync session ${attendance.id} to timesheet entry:`,
        err,
      );
    }

    return clockedOut;
  }

  async startAttendanceBreak(
    tenantId: string,
    userId: string,
    attendanceId: string,
    reason?: string,
  ): Promise<ShiftAttendanceProps> {
    return this.attendanceRepo.startAttendanceBreak(
      tenantId,
      attendanceId,
      userId,
      reason,
    );
  }

  async endAttendanceBreak(
    tenantId: string,
    userId: string,
    attendanceId: string,
  ): Promise<ShiftAttendanceProps> {
    return this.attendanceRepo.endAttendanceBreak(
      tenantId,
      attendanceId,
      userId,
    );
  }

  async reopenAttendance(
    tenantId: string,
    userId: string,
    attendanceId: string,
  ): Promise<ShiftAttendanceProps> {
    return this.attendanceRepo.reopenAttendance(
      tenantId,
      attendanceId,
      userId,
    );
  }

  async manualAdjustAttendance(
    tenantId: string,
    supervisorUserId: string,
    attendanceId: string,
    data: {
      clockInTime?: Date | undefined;
      clockOutTime?: Date | undefined;
      totalBreakSeconds?: number | undefined;
      adjustmentReason: string;
      notes?: string | undefined;
    },
  ): Promise<ShiftAttendanceProps> {
    return this.attendanceRepo.manualAdjustAttendance(
      tenantId,
      attendanceId,
      supervisorUserId,
      data,
    );
  }

  async autoClockOutExpiredAttendances(tenantId?: string): Promise<{
    autoClockedOutCount: number;
    sessions: ShiftAttendanceProps[];
  }> {
    const expiredList =
      await this.attendanceRepo.findExpiredClockedInAttendances(tenantId);
    const sessions: ShiftAttendanceProps[] = [];

    for (let record of expiredList) {
      try {
        if (record.status === "ON_BREAK") {
          record = await this.attendanceRepo.endAttendanceBreak(
            record.tenantId,
            record.id,
            record.userId,
          );
        }

        const clockOutTime = new Date();
        const clockInTime = new Date(record.clockInTime);
        const totalBreakSeconds = record.totalBreakSeconds || 0;

        const totalSeconds = Math.max(
          0,
          Math.floor((clockOutTime.getTime() - clockInTime.getTime()) / 1000) -
            totalBreakSeconds,
        );

        let overtimeSeconds = 0;
        let earlyDepartureSeconds = 0;

        if (record.shiftEndsAt) {
          const shiftEnd = new Date(record.shiftEndsAt);
          if (clockOutTime > shiftEnd) {
            overtimeSeconds = Math.floor(
              (clockOutTime.getTime() - shiftEnd.getTime()) / 1000,
            );
          }
        }

        const autoClocked = await this.attendanceRepo.updateAttendance(
          record.tenantId,
          record.id,
          {
            clockOutTime,
            clockOutMethod: "SYSTEM_AUTO",
            status: "AUTO_CLOCKED_OUT",
            activeKey: null,
            totalSeconds,
            overtimeSeconds,
            earlyDepartureSeconds,
            notes: `${record.notes ? record.notes + " | " : ""}System automatically clocked out due to shift expiration.`,
          },
        );

        sessions.push(autoClocked);
      } catch (err) {
        console.error(
          `[autoClockOut] Failed to auto clock-out attendance session ${record.id}:`,
          err,
        );
      }
    }

    return {
      autoClockedOutCount: sessions.length,
      sessions,
    };
  }

  async getAttendanceEvents(
    tenantId: string,
    attendanceId: string,
  ): Promise<import("../domain/attendance.entity").AttendanceEventProps[]> {
    return this.attendanceRepo.findAttendanceEvents(tenantId, attendanceId);
  }
}
