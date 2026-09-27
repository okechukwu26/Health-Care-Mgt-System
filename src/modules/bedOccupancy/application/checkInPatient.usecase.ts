import { BedOccupancy } from "../domain/bedOccupancy.entity";
import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import {
  BedNotFoundError,
  BedNotAvailableError,
  PatientAlreadyOccupyingBedError,
} from "../domain/bedOccupancy.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { NotFoundError } from "../../../errors";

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

    // 4. Create domain entity
    const occupancy = BedOccupancy.create({
      tenantId: input.tenantId,
      bedId: input.bedId,
      patientId: input.patientId,
      admissionId: input.admissionId,
      encounterId: input.encounterId,
      checkedInById: input.checkedInById,
      checkInAt: input.checkInAt,
      expectedCheckOutAt: input.expectedCheckOutAt,
      notes: input.notes,
    });

    // 5. Execute check-in atomically
    const saved = await this.bedOccupancyRepo.executeCheckIn(
      occupancy,
      input.bedId,
      input.tenantId,
    );

    return saved.toProps();
  }
}
