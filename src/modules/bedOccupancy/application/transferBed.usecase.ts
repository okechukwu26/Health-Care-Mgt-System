import { BedOccupancy } from "../domain/bedOccupancy.entity";
import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import {
  BedNotFoundError,
  BedNotAvailableError,
  BedOccupancyNotFoundError,
  BedOccupancyAlreadyCheckedOutError,
  SameBedTransferError,
} from "../domain/bedOccupancy.errors";
import { BedStatus } from "../../../generated/prisma/enums";

export interface TransferBedInput {
  tenantId: string;
  occupancyId?: string | undefined;
  sourceBedId?: string | undefined;
  targetBedId: string;
  transferredById?: string | null | undefined;
  reason?: string | null | undefined;
  transferredAt?: Date | undefined;
  sourceBedNextStatus?: BedStatus | undefined; // e.g. AVAILABLE or MAINTENANCE
}

export class TransferBedUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: TransferBedInput) {
    let currentOccupancy = null;

    if (input.occupancyId) {
      currentOccupancy = await this.bedOccupancyRepo.findById(
        input.occupancyId,
        input.tenantId,
      );
    } else if (input.sourceBedId) {
      currentOccupancy = await this.bedOccupancyRepo.findActiveByBedId(
        input.sourceBedId,
        input.tenantId,
      );
    }

    if (!currentOccupancy) {
      throw new BedOccupancyNotFoundError("Active bed occupancy record not found");
    }

    if (!currentOccupancy.isOccupied) {
      throw new BedOccupancyAlreadyCheckedOutError(
        `Cannot transfer from an occupancy that is already ${currentOccupancy.status.toLowerCase()}`,
      );
    }

    if (currentOccupancy.bedId === input.targetBedId) {
      throw new SameBedTransferError();
    }

    // Check target bed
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

    const transferTime = input.transferredAt ? new Date(input.transferredAt) : new Date();

    // 1. Mark current occupancy as TRANSFERRED
    currentOccupancy.transfer({
      transferredById: input.transferredById,
      reason: input.reason,
      transferredAt: transferTime,
    });

    // 2. Create new occupancy for the target bed
    const newOccupancy = BedOccupancy.create({
      tenantId: input.tenantId,
      bedId: input.targetBedId,
      patientId: currentOccupancy.patientId,
      admissionId: currentOccupancy.admissionId,
      encounterId: currentOccupancy.encounterId,
      checkedInById: input.transferredById,
      checkInAt: transferTime,
      notes: input.reason
        ? `Transferred from bed ${currentOccupancy.bed?.code ?? currentOccupancy.bedId}. Reason: ${input.reason}`
        : `Transferred from bed ${currentOccupancy.bed?.code ?? currentOccupancy.bedId}`,
    });

    // 3. Atomically execute transfer
    const result = await this.bedOccupancyRepo.executeBedTransfer({
      currentOccupancy,
      newOccupancy,
      fromBedId: currentOccupancy.bedId,
      toBedId: input.targetBedId,
      tenantId: input.tenantId,
      fromBedNextStatus: input.sourceBedNextStatus ?? "AVAILABLE",
    });

    return {
      previousOccupancy: result.previousOccupancy.toProps(),
      newOccupancy: result.newOccupancy.toProps(),
    };
  }
}
