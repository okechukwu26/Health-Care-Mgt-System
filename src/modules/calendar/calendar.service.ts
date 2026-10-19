// src/modules/calendar/calendar.service.ts
import { PrismaCalendarRepository } from "./infrastructure/prismaCalendar.repository";
import { CalendarUseCases } from "./application/calendar.usecase";
import type { CreateAppointmentCalendarEntriesInput } from "./domain/calendar.entity";

export type { CreateAppointmentCalendarEntriesInput };

export class CalendarService extends CalendarUseCases {
  constructor(repository = new PrismaCalendarRepository()) {
    super(repository);
  }
}

export const calendarService = new CalendarService();
