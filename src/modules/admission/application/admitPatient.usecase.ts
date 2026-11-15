import { Admission } from "../domain/admission.entity";
import { IAdmissionRepository } from "../domain/admission.repository";
import {
  PatientAlreadyAdmittedError,
} from "../domain/admission.errors";
import { IBedOccupancyRepository } from "../../bedOccupancy/domain/bedOccupancy.repository";
import {
  BedNotFoundError,
  BedNotAvailableError,
} from "../../bedOccupancy/domain/bedOccupancy.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { BadRequestError, NotFoundError } from "../../../errors";
import { db } from "../../../shared/kernel/prisma";
import { v7 as uuidv7 } from "uuid";

export interface AdmitPatientInput {
  tenantId: string;
  patientId: string;
  encounterId?: string | undefined;
  bedId: string;
  admittedById?: string | null | undefined;
  admissionReason?: string | null | undefined;
  admittingDiagnosis?: string | null | undefined;
  estimatedStayDays?: number | undefined;
  admittedAt?: Date | undefined;
  expectedDischargeAt?: Date | null | undefined;
}

export class AdmitPatientUseCase {
  constructor(
    private readonly admissionRepo: IAdmissionRepository,
    private readonly bedOccupancyRepo: IBedOccupancyRepository,
    private readonly patientRepo?: PatientRepository,
  ) {}

  async execute(input: AdmitPatientInput) {
    // 1. Verify patient exists
    if (this.patientRepo) {
      const patient = await this.patientRepo.findById(
        input.patientId,
        input.tenantId,
      );
      if (!patient) {
        throw new NotFoundError("Patient not found");
      }
      patient.assertNotTransferredOut();
    }

    // 2. Check patient doesn't already have an active admission
    const activeAdmission = await this.admissionRepo.findActiveByPatientId(
      input.patientId,
      input.tenantId,
    );
    if (activeAdmission) {
      throw new PatientAlreadyAdmittedError();
    }

    // 3. Verify target bed exists and is available
    const bed = await this.bedOccupancyRepo.findBedById(
      input.bedId,
      input.tenantId,
    );
    if (!bed) {
      throw new BedNotFoundError();
    }
    if (bed.status !== "AVAILABLE") {
      throw new BedNotAvailableError(
        `Bed ${bed.code} is currently ${bed.status.toLowerCase()} and cannot accept new admissions.`,
      );
    }

    // 4. Resolve reason and discharge date
    const admissionReason =
      input.admissionReason || input.admittingDiagnosis || "Inpatient Admission";

    let expectedDischargeAt = input.expectedDischargeAt;
    if (!expectedDischargeAt && input.estimatedStayDays) {
      expectedDischargeAt = new Date(
        Date.now() + Number(input.estimatedStayDays) * 24 * 60 * 60 * 1000,
      );
    }

    // 5. Resolve or auto-create encounter for admission
    const prisma = db();
    let encounterId = input.encounterId;

    if (encounterId) {
      const existingEncounter = await prisma.encounter.findFirst({
        where: { id: encounterId, tenantId: input.tenantId, deletedAt: null },
      });
      if (!existingEncounter) encounterId = undefined;
    }

    if (!encounterId) {
      // Find an open encounter for this patient that is not already associated with an admission
      const openEncounter = await prisma.encounter.findFirst({
        where: {
          patientId: input.patientId,
          tenantId: input.tenantId,
          status: "OPEN",
          admission: null,
          deletedAt: null,
        },
        orderBy: { startedAt: "desc" },
      });

      if (openEncounter) {
        encounterId = openEncounter.id;
      } else {
        // Determine locationId from bed's ward/location or fallback to first tenant location
        const locationId =
          bed.ward?.locationId ||
          bed.ward?.location?.id ||
          bed.room?.ward?.location?.id ||
          (
            await prisma.location.findFirst({
              where: { tenantId: input.tenantId, deletedAt: null },
            })
          )?.id;

        if (!locationId) {
          throw new BadRequestError(
            "Facility location is required to create admission encounter",
          );
        }

        const createdEncounter = await prisma.encounter.create({
          data: {
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            locationId,
            type: "INPATIENT",
            status: "OPEN",
            chiefComplaint: admissionReason,
            clinicianId: input.admittedById || null,
          },
        });
        encounterId = createdEncounter.id;
      }
    }

    // 6. Create Admission domain entity
    const admission = Admission.create({
      tenantId: input.tenantId,
      patientId: input.patientId,
      encounterId: encounterId!,
      bedId: input.bedId,
      admittedById: input.admittedById,
      admissionReason,
      admittedAt: input.admittedAt,
      expectedDischargeAt,
    });

    // 7. Execute admission (atomically creates admission and bed occupancy)
    const saved = await this.admissionRepo.executeAdmission({
      admission,
      bedId: input.bedId,
      tenantId: input.tenantId,
    });

    return saved.toProps();
  }
}
