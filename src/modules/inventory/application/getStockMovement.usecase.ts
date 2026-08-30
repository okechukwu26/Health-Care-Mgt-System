import { Prisma } from "../../../generated/prisma/client";
import { InventoryItemRepository } from "../domain/inventoryItem.repository";
import { StockMovementNotFoundError } from "../domain/inventoryItem.errors";

export interface GetStockMovementsInput {
  tenantId: string;
  inventoryItemId?: string;
  locationId?: string;
  type?: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
}

export class GetStockMovementUseCase {
  constructor(private inventoryRepo: InventoryItemRepository) {}

  async getMovement(id: string, tenantId: string) {
    const movement = await this.inventoryRepo.findMovementById(id, tenantId);
    if (!movement) throw new StockMovementNotFoundError(id);
    return movement;
  }

  async getAllMovements(input: GetStockMovementsInput) {
    const page = input.page ?? 1;
    const limit = input.limit ?? 10;

    const where: Prisma.StockMovementWhereInput = {
      tenantId: input.tenantId,
      ...(input.inventoryItemId && { inventoryItemId: input.inventoryItemId }),
      ...(input.locationId && { locationId: input.locationId }),
      ...(input.type && { type: input.type as any }),
      ...(input.startDate || input.endDate
        ? {
            occurredAt: {
              ...(input.startDate && { gte: new Date(input.startDate) }),
              ...(input.endDate && { lte: new Date(input.endDate) }),
            },
          }
        : {}),
    };

    return this.inventoryRepo.getPaginatedMovements(page, limit, where, {
      id: true,
      inventoryItemId: true,
      locationId: true,
      type: true,
      quantity: true,
      referenceNo: true,
      notes: true,
      occurredAt: true,
      createdById: true,
      createdAt: true,
      location: true,
      inventoryItem: true,
    });
  }
}
