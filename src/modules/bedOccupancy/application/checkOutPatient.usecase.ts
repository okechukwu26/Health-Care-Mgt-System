import { BedStatus } from "../../../generated/prisma/enums";
import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import {
  BedOccupancyNotFoundError,
  BedOccupancyAlreadyCheckedOutError,
} from "../domain/bedOccupancy.errors";

export interface CheckOutPatientInput {
  tenantId: string;
  occupancyId?: string | undefined;
  bedId?: string | undefined;
  checkedOutById?: string | null | undefined;
  dischargeNote?: string | null | undefined;
  checkOutAt?: Date | undefined;
  nextBedStatus?: BedStatus | undefined; // e.g. AVAILABLE (default), MAINTENANCE (needs cleaning)
}

export class CheckOutPatientUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: CheckOutPatientInput) {
    let occupancy = null;

    if (input.occupancyId) {
      occupancy = await this.bedOccupancyRepo.findById(
        input.occupancyId,
        input.tenantId,
      );
    } else if (input.bedId) {
      occupancy = await this.bedOccupancyRepo.findActiveByBedId(
        input.bedId,
        input.tenantId,
      );
    }

    if (!occupancy) {
      throw new BedOccupancyNotFoundError();
    }

    if (!occupancy.isOccupied) {
      throw new BedOccupancyAlreadyCheckedOutError(
        `This bed occupancy is already ${occupancy.status.toLowerCase()}`,
      );
    }

    // Domain state transition
    occupancy.checkOut({
      checkedOutById: input.checkedOutById,
      dischargeNote: input.dischargeNote,
      checkOutAt: input.checkOutAt,
    });

    const nextBedStatus = input.nextBedStatus ?? "AVAILABLE";

    const saved = await this.bedOccupancyRepo.executeCheckOut(
      occupancy,
      occupancy.bedId,
      input.tenantId,
      nextBedStatus,
    );

    return saved.toProps();
  }
}
