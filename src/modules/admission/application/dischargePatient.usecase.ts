import { IAdmissionRepository } from "../domain/admission.repository";
import {
  AdmissionNotFoundError,
  AdmissionAlreadyDischargedError,
} from "../domain/admission.errors";

export interface DischargePatientInput {
  tenantId: string;
  admissionId: string;
  dischargedById?: string | null | undefined;
  dischargedAt?: Date | undefined;
  dischargeSummary?: string | null | undefined;
}

export class DischargePatientUseCase {
  constructor(private readonly admissionRepo: IAdmissionRepository) {}

  async execute(input: DischargePatientInput) {
    const admission = await this.admissionRepo.findById(
      input.admissionId,
      input.tenantId,
    );

    if (!admission) {
      throw new AdmissionNotFoundError();
    }

    if (!admission.isAdmitted) {
      throw new AdmissionAlreadyDischargedError();
    }

    admission.discharge({
      dischargedById: input.dischargedById,
      dischargedAt: input.dischargedAt,
      dischargeSummary: input.dischargeSummary,
    });

    const saved = await this.admissionRepo.executeDischarge({
      admission,
      bedId: admission.bedId,
      tenantId: input.tenantId,
    });

    return saved.toProps();
  }
}
