// startEncounter.usecase.ts
import { EncounterRepository } from "../domain/encounter.repository";
import { Encounter } from "../domain/encounter.entity";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterType } from "../../../generated/prisma/enums";
import { AppointmentNotFoundError } from "../../appointment/domain/appointment.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { PatientNotFoundError } from "../../patient/domain/patient.errors";

import { generateQueueNumber } from "../../appointment/queue.generator";

import { BadRequestError, ForbiddenError } from "../../../errors";
import { prisma } from "../../../shared/kernel/prisma";
import { resolveStaffClinicalInfo } from "../../shift/domain/clinicalRole.helper";

export class StartEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private appointmentRepo: AppointmentRepository,
    private patientRepo: PatientRepository,
  ) {}

  async execute(input: {
    tenantId: string;
    patientId: string;
    appointmentId?: string | undefined;
    locationId: string;
    departmentId?: string | undefined;
    clinicianId?: string | undefined;
    type?: EncounterType | undefined;
    chiefComplaint?: string | undefined;
    actorUserId?: string | undefined;
  }): Promise<Encounter> {
    const patient = await this.patientRepo.findById(input.patientId, input.tenantId);
    if (!patient) throw new PatientNotFoundError();
    patient.assertNotTransferredOut();

    if (input.clinicianId) {
      const membership = await prisma.membership.findFirst({
        where: { tenantId: input.tenantId, userId: input.clinicianId, status: "ACTIVE" },
        include: {
          roles: { include: { role: true } },
          staffProfile: true,
        },
      });

      if (membership) {
        const { isClinicianForPatient } = resolveStaffClinicalInfo(membership);
        if (!isClinicianForPatient) {
          throw new BadRequestError(
            "Selected staff member is not a licensed clinician (Doctor, Specialist, or Nurse Practitioner) eligible for patient encounter assignment.",
          );
        }
      }
    }

    let locationId = input.locationId;

    if (input.appointmentId) {
      const appointment = await this.appointmentRepo.findById(
        input.appointmentId,
        input.tenantId,
      );
      if (!appointment) {
        throw new AppointmentNotFoundError();
      }

      if (appointment.locationId) {
        locationId = appointment.locationId;
      }

      if (
        appointment.clinicianId &&
        input.actorUserId &&
        appointment.clinicianId !== input.actorUserId
      ) {
        throw new ForbiddenError(
          "Only the clinician assigned to this appointment can start its consultation session",
        );
      }

      const existing = await this.encounterRepo.findByAppointmentId(
        input.appointmentId,
        input.tenantId,
      );
      if (existing) return existing;

      if (appointment.status === "PENDING" || appointment.status === "CONFIRMED") {
        const queueNumber = await generateQueueNumber(
          input.tenantId,
          appointment.locationId,
        );
        appointment.checkIn(queueNumber);
        appointment.start();
        await this.appointmentRepo.save(appointment);
      } else if (appointment.status === "CHECKED_IN") {
        appointment.start();
        await this.appointmentRepo.save(appointment);
      }
    }

    if (!locationId || locationId === "default") {
      const fallbackLoc = await prisma.location.findFirst({
        where: { tenantId: input.tenantId },
        select: { id: true },
      });
      if (fallbackLoc) {
        locationId = fallbackLoc.id;
      }
    }

    const encounter = Encounter.create({
      ...input,
      locationId,
    });
    return this.encounterRepo.save(encounter);
  }
}
