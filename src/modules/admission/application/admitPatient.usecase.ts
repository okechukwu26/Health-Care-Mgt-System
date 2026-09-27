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
import { NotFoundError } from "../../../errors";

export interface AdmitPatientInput {
  tenantId: string;
  patientId: string;
  encounterId: string;
  bedId: string;
  admittedById?: string | null | undefined;
  admissionReason?: string | null | undefined;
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

    // 4. Create Admission domain entity
    const admission = Admission.create({
      tenantId: input.tenantId,
      patientId: input.patientId,
      encounterId: input.encounterId,
      bedId: input.bedId,
      admittedById: input.admittedById,
      admissionReason: input.admissionReason,
      admittedAt: input.admittedAt,
      expectedDischargeAt: input.expectedDischargeAt,
    });

    // 5. Execute admission (atomically creates admission and bed occupancy)
    const saved = await this.admissionRepo.executeAdmission({
      admission,
      bedId: input.bedId,
      tenantId: input.tenantId,
    });

    return saved.toProps();
  }
}
