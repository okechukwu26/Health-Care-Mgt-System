import { IAdmissionRepository } from "../domain/admission.repository";
import {
  AdmissionNotFoundError,
  AdmissionAlreadyDischargedError,
} from "../domain/admission.errors";
import { IBedOccupancyRepository } from "../../bedOccupancy/domain/bedOccupancy.repository";
import {
  BedNotFoundError,
  BedNotAvailableError,
  SameBedTransferError,
} from "../../bedOccupancy/domain/bedOccupancy.errors";

export interface TransferAdmissionInput {
  tenantId: string;
  admissionId: string;
  targetBedId: string;
  transferredById?: string | null | undefined;
  transferReason?: string | null | undefined;
}

export class TransferAdmissionUseCase {
  constructor(
    private readonly admissionRepo: IAdmissionRepository,
    private readonly bedOccupancyRepo: IBedOccupancyRepository,
  ) {}

  async execute(input: TransferAdmissionInput) {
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

    if (admission.bedId === input.targetBedId) {
      throw new SameBedTransferError();
    }

    // Verify target bed is available
    const targetBed = await this.bedOccupancyRepo.findBedById(
      input.targetBedId,
      input.tenantId,
    );
    if (!targetBed) {
      throw new BedNotFoundError("Target bed not found");
    }
    if (targetBed.status !== "AVAILABLE") {
      throw new BedNotAvailableError(
        `Target bed ${targetBed.code} is currently ${targetBed.status.toLowerCase()} and cannot accept transfers.`,
      );
    }

    const fromBedId = admission.bedId;
    admission.transferBed({ newBedId: input.targetBedId });

    const saved = await this.admissionRepo.executeTransfer({
      admission,
      fromBedId,
      toBedId: input.targetBedId,
      tenantId: input.tenantId,
      transferReason: input.transferReason,
    });

    return saved.toProps();
  }
}
