// src/modules/calendar/calendar.routes.ts
import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { PrismaCalendarRepository } from "./infrastructure/prismaCalendar.repository";
import { CalendarUseCases } from "./application/calendar.usecase";
import {
  defaultFacilityRange,
  defaultMemberRange,
  parseDateRange,
} from "./domain/calendar.entity";

const CalendarRouter = Router();
const calendarRepository = new PrismaCalendarRepository();
const calendarUseCases = new CalendarUseCases(calendarRepository);

// "" and "all" both mean "no filter"; arrays (?a=1&a=2) are ignored instead of becoming "1,2"
const queryString = (v: unknown): string | undefined =>
  typeof v === "string" && v !== "" && v !== "all" ? v : undefined;

// GET /api/v1/calendar/my-calendar
// Shifts + leave requests + personal events for one staff member
CalendarRouter.get(
  "/my-calendar",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const membershipId = queryString(req.query.membershipId) ?? auth.membershipId;
      if (!membershipId) throw new Error("Active membership is required");

      // TODO(authz): ?membershipId= lets any authenticated user read another member's calendar.
      // If membershipId !== auth.membershipId, check a "view others' calendars" permission here.

      const data = await calendarUseCases.getMemberCalendar({
        tenantId: auth.tenantId,
        membershipId,
        requester: { userId: auth.userId, membershipId: auth.membershipId },
        range: parseDateRange(
          queryString(req.query.startDate),
          queryString(req.query.endDate),
          defaultMemberRange(),
        ),
      });

      successHandler(res, {
        data,
        message: "Staff member calendar retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// GET /api/v1/calendar/facility
// Tenant/facility calendar with location and department filters
CalendarRouter.get(
  "/facility",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;

      const data = await calendarUseCases.getFacilityCalendar({
        tenantId: auth.tenantId,
        range: parseDateRange(
          queryString(req.query.startDate),
          queryString(req.query.endDate),
          defaultFacilityRange(),
        ),
        filters: {
          locationId: queryString(req.query.locationId),
          departmentId: queryString(req.query.departmentId),
          shiftType: queryString(req.query.shiftType),
          shiftStatus: queryString(req.query.status),
          leaveStatus: queryString(req.query.leaveStatus),
        },
      });

      successHandler(res, {
        data,
        message: "Facility calendar records retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// `calendarService` keeps the old name for modules that still import it (e.g. appointments)
export { CalendarRouter, calendarRepository, calendarUseCases, calendarUseCases as calendarService };