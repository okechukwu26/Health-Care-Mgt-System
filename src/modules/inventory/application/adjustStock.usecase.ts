import { StockMovementType } from "../../../generated/prisma/enums";
import { InventoryItemRepository } from "../domain/inventoryItem.repository";

export interface AdjustStockInput {
  inventoryItemId: string;
  tenantId: string;
  type: StockMovementType;
  quantity: number;
  locationId?: string;
  referenceNo?: string;
  notes?: string;
  createdById?: string;
}

export class AdjustStockUsecase {
  constructor(private inventoryRepo: InventoryItemRepository) {}

  async execute(input: AdjustStockInput) {
    return this.inventoryRepo.recordMovement(
      input.inventoryItemId,
      input.tenantId,
      {
        type: input.type!,
        quantity: Number(input.quantity),
        locationId: input.locationId!,
        referenceNo: input.referenceNo!,
        notes: input.notes!,
        createdById: input.createdById!,
      },
    );
  }
}
