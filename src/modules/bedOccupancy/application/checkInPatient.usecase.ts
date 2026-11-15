import { BedOccupancy } from "../domain/bedOccupancy.entity";
import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import {
  BedNotFoundError,
  BedNotAvailableError,
  PatientAlreadyOccupyingBedError,
} from "../domain/bedOccupancy.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { NotFoundError } from "../../../errors";
import { db } from "../../../shared/kernel/prisma";
import { v7 as uuidv7 } from "uuid";

export interface CheckInPatientInput {
  tenantId: string;
  bedId: string;
  patientId: string;
  checkedInById?: string | null | undefined;
  admissionId?: string | null | undefined;
  encounterId?: string | null | undefined;
  checkInAt?: Date | undefined;
  expectedCheckOutAt?: Date | null | undefined;
  notes?: string | null | undefined;
}

export class CheckInPatientUseCase {
  constructor(
    private readonly bedOccupancyRepo: IBedOccupancyRepository,
    private readonly patientRepo?: PatientRepository,
  ) {}

  async execute(input: CheckInPatientInput) {
    // 1. Check if bed exists and is available
    const bed = await this.bedOccupancyRepo.findBedById(
      input.bedId,
      input.tenantId,
    );
    if (!bed) {
      throw new BedNotFoundError();
    }
    if (bed.status !== "AVAILABLE") {
      throw new BedNotAvailableError(
        `Bed ${bed.code} is currently ${bed.status.toLowerCase()} and cannot be assigned.`,
      );
    }

    // 2. Validate patient if patient repo is provided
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

    // 3. Check if patient already occupies an active bed
    const existingActiveOccupancy =
      await this.bedOccupancyRepo.findActiveByPatientId(
        input.patientId,
        input.tenantId,
      );
    if (existingActiveOccupancy) {
      throw new PatientAlreadyOccupyingBedError(
        `Patient is already checked into bed ${existingActiveOccupancy.bed?.code ?? existingActiveOccupancy.bedId}. Please check them out or transfer them.`,
      );
    }

    // 4. Resolve admission and encounter if not provided
    const prisma = db();
    let admissionId = input.admissionId;
    let encounterId = input.encounterId;

    if (!admissionId) {
      const activeAdmission = await prisma.admission.findFirst({
        where: {
          patientId: input.patientId,
          tenantId: input.tenantId,
          status: "ADMITTED",
          deletedAt: null,
        },
      });

      if (activeAdmission) {
        admissionId = activeAdmission.id;
        encounterId = encounterId || activeAdmission.encounterId;
      } else {
        // Resolve or create open inpatient encounter
        if (!encounterId) {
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
            const locationId =
              bed.ward?.locationId ||
              bed.ward?.location?.id ||
              bed.room?.ward?.location?.id ||
              (
                await prisma.location.findFirst({
                  where: { tenantId: input.tenantId, deletedAt: null },
                })
              )?.id;

            if (locationId) {
              const newEncounter = await prisma.encounter.create({
                data: {
                  id: uuidv7(),
                  tenantId: input.tenantId,
                  patientId: input.patientId,
                  locationId,
                  type: "INPATIENT",
                  status: "OPEN",
                  chiefComplaint: input.notes || "Ward Bed Admission",
                  clinicianId: input.checkedInById || null,
                },
              });
              encounterId = newEncounter.id;
            }
          }
        }

        if (encounterId) {
          const newAdmission = await prisma.admission.create({
            data: {
              id: uuidv7(),
              tenantId: input.tenantId,
              patientId: input.patientId,
              encounterId,
              bedId: input.bedId,
              admittedById: input.checkedInById || null,
              status: "ADMITTED",
              admissionReason: input.notes || "Ward Bed Admission",
              admittedAt: input.checkInAt ? new Date(input.checkInAt) : new Date(),
              expectedDischargeAt: input.expectedCheckOutAt ?? null,
            },
          });
          admissionId = newAdmission.id;
        }
      }
    }

    // 5. Create domain entity
    const occupancy = BedOccupancy.create({
      tenantId: input.tenantId,
      bedId: input.bedId,
      patientId: input.patientId,
      admissionId: admissionId || null,
      encounterId: encounterId || null,
      checkedInById: input.checkedInById,
      checkInAt: input.checkInAt,
      expectedCheckOutAt: input.expectedCheckOutAt,
      notes: input.notes,
    });

    // 6. Execute check-in atomically
    const saved = await this.bedOccupancyRepo.executeCheckIn(
      occupancy,
      input.bedId,
      input.tenantId,
    );

    return saved.toProps();
  }
}
