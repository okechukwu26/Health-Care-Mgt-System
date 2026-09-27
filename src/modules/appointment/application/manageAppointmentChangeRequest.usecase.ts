import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { AppointmentRepository } from "../domain/appointment.repository";
import {
  AppointmentNotFoundError,
  ClinicianDoubleBookedError,
} from "../domain/appointment.errors";
import { BadRequestError, ForbiddenError } from "../../../errors";

type Actor =
  | { type: "PATIENT"; patientId: string }
  | { type: "CLINICIAN"; userId: string };

export class ManageAppointmentChangeRequestUsecase {
  constructor(private appointmentRepo: AppointmentRepository) {}

  private async appointmentOrThrow(id: string, tenantId: string) {
    const appointment = await this.appointmentRepo.findById(id, tenantId);
    if (!appointment) throw new AppointmentNotFoundError();
    return appointment;
  }

  private assertActorCanAct(
    appointment: Awaited<ReturnType<ManageAppointmentChangeRequestUsecase["appointmentOrThrow"]>>,
    actor: Actor,
  ) {
    if (actor.type === "PATIENT" && appointment.patientId !== actor.patientId) {
      throw new ForbiddenError("This appointment does not belong to this patient");
    }
    if (actor.type === "CLINICIAN" && appointment.clinicianId !== actor.userId) {
      throw new ForbiddenError("Only the assigned clinician can respond to this appointment");
    }
  }

  async propose(
    appointmentId: string,
    tenantId: string,
    actor: Actor,
    input: {
      proposedAt: Date;
      durationMinutes?: number | undefined;
      message?: string | undefined;
    },
  ) {
    const appointment = await this.appointmentOrThrow(appointmentId, tenantId);
    this.assertActorCanAct(appointment, actor);
    if (!["PENDING", "CONFIRMED"].includes(appointment.status)) {
      throw new BadRequestError("Only pending or confirmed appointments can be rescheduled");
    }
    if (input.proposedAt.getTime() <= Date.now()) {
      throw new BadRequestError("The proposed appointment time must be in the future");
    }

    const existing = await db().appointmentChangeRequest.findFirst({
      where: { appointmentId, tenantId, status: "PENDING" },
    });
    if (existing) {
      throw new BadRequestError("This appointment already has a response awaiting review");
    }

    return db().appointmentChangeRequest.create({
      data: {
        appointmentId,
        tenantId,
        proposedBy: actor.type,
        proposedByUserId: actor.type === "CLINICIAN" ? actor.userId : null,
        proposedByPatientId: actor.type === "PATIENT" ? actor.patientId : null,
        proposedAt: input.proposedAt,
        durationMinutes: input.durationMinutes ?? appointment.durationMinutes,
        message: input.message || null,
      },
    });
  }

  async respond(
    requestId: string,
    tenantId: string,
    actor: Actor,
    input: { accept: boolean; message?: string | undefined },
  ) {
    return runInTransaction(async () => {
      const request = await db().appointmentChangeRequest.findFirst({
        where: { id: requestId, tenantId },
      });
      if (!request) throw new BadRequestError("Appointment change request not found");
      if (request.status !== "PENDING") {
        throw new BadRequestError("This appointment change request has already been answered");
      }
      if (request.proposedBy === actor.type) {
        throw new ForbiddenError("The party who proposed a new time cannot answer it");
      }

      const appointment = await this.appointmentOrThrow(request.appointmentId, tenantId);
      this.assertActorCanAct(appointment, actor);

      if (input.accept) {
        appointment.reschedule({
          scheduledAt: request.proposedAt,
          durationMinutes: request.durationMinutes,
        });
        if (appointment.clinicianId) {
          const overlap = await this.appointmentRepo.findOverlappingForClinician(
            appointment.clinicianId,
            tenantId,
            appointment.scheduledAt,
            appointment.endsAt,
            appointment.id,
          );
          if (overlap) throw new ClinicianDoubleBookedError();
        }
        await this.appointmentRepo.save(appointment);
      }

      const changeRequest = await db().appointmentChangeRequest.update({
        where: { id: request.id },
        data: {
          status: input.accept ? "ACCEPTED" : "REJECTED",
          respondedAt: new Date(),
          respondedByUserId: actor.type === "CLINICIAN" ? actor.userId : null,
          respondedByPatientId: actor.type === "PATIENT" ? actor.patientId : null,
          responseMessage: input.message || null,
        },
      });

      return { changeRequest, appointment: appointment.toProps() };
    });
  }

  async list(appointmentId: string, tenantId: string, actor: Actor) {
    const appointment = await this.appointmentOrThrow(appointmentId, tenantId);
    this.assertActorCanAct(appointment, actor);
    return db().appointmentChangeRequest.findMany({
      where: { appointmentId, tenantId },
      orderBy: { createdAt: "desc" },
    });
  }
}
