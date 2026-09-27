import { Prisma } from "../../../generated/prisma/client";
import { AppointmentRepository } from "../domain/appointment.repository";
import { AppointmentNotFoundError } from "../domain/appointment.errors";

export class GetAppointmentUsecase {
  constructor(private appointmentRepo: AppointmentRepository) { }

  async getById(id: string, tenantId: string) {
    const appointment = await this.appointmentRepo.findById(id, tenantId);
    if (!appointment) throw new AppointmentNotFoundError();
    return appointment;
  }

  async getForPatient(patientId: string, tenantId: string) {
    return this.appointmentRepo.getPatientAppointments(patientId, tenantId);
  }

  async getAllTenantAppointments(input: {
    tenantId: string;
    page: number;
    limit: number;
    search?: string | undefined;
    locationId?: string | undefined;
    departmentId?: string | undefined;
    clinicianId?: string | undefined;
    status?: string | undefined;
    fromDate?: Date | undefined;
    toDate?: Date | undefined;
  }) {
    let where: Prisma.AppointmentWhereInput = { tenantId: input.tenantId };

    if (input.locationId) where.locationId = input.locationId;
    if (input.departmentId) where.departmentId = input.departmentId;
    if (input.clinicianId) where.clinicianId = input.clinicianId;
    if (input.status) where.status = input.status as any;
    if (input.fromDate || input.toDate) {
      where.scheduledAt = {
        ...(input.fromDate && { gte: input.fromDate }),
        ...(input.toDate && { lte: input.toDate }),
      };
    }
    if (input.search) {
      where.OR = [
        {
          patient: {
            firstName: { contains: input.search, },
          },
        },
        {
          patient: {
            lastName: { contains: input.search },
          },
        },
        {
          patient: {
            medicalRecordNo: { contains: input.search, },
          },
        },
        {
          reason: { contains: input.search, },
        },
      ];
    }
    const include: Prisma.AppointmentInclude = {
      location: true,
      department: true,
      clinician: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      patient: true,
    };
    if (!input.page || !input.limit) {
      return this.appointmentRepo.getTenantAppointments(include, where);
    }
    return this.appointmentRepo.getPaginatedTenantAppointments(
      input.page,
      input.limit,
      where,
      include,
    );
  }
}
