import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Appointment, AppointmentProps } from "./appointment.entity";

export interface AppointmentRepository {
  save(appointment: Appointment): Promise<Appointment>;
  findById(id: string, tenantId: string): Promise<Appointment | null>;
  findOverlappingForClinician(
    clinicianId: string,
    tenantId: string,
    startsAt: Date,
    endsAt: Date,
    excludeAppointmentId?: string,
  ): Promise<Appointment | null>;
  getPaginatedTenantAppointments(
    page: number,
    limit: number,
    where: Prisma.AppointmentWhereInput,
    include: Prisma.AppointmentInclude,
  ): Promise<PaginatedResult<Appointment[] | []>>;
  getTenantAppointments(
    include: Prisma.AppointmentInclude,
    where: Prisma.AppointmentWhereInput,
  ): Promise<any>;
  findQueueForLocation(
    tenantId: string,
    date: Date,
    locationId?: string,
  ): Promise<AppointmentProps[] | []>;
  getPatientAppointments(
    patientId: string,
    tenantId: string,
  ): Promise<Appointment[]>;
}
