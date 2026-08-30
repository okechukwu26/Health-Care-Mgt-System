import { Prisma } from "../../../generated/prisma/client";
import { InventoryItemRepository } from "../domain/inventoryItem.repository";
import { InventoryItemNotFoundError } from "../domain/inventoryItem.errors";

export interface GetInventoryItemsInput {
  tenantId: string;
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  locationId?: string;
  active?: string;
}

export class GetInventoryItemUseCase {
  constructor(private inventoryRepo: InventoryItemRepository) {}

  async getItem(id: string, tenantId: string) {
    const item = await this.inventoryRepo.findById(id, tenantId);
    if (!item) throw new InventoryItemNotFoundError(id);
    return item.toProps();
  }

  async getAllItems(input: GetInventoryItemsInput) {
    const page = input.page ?? 1;
    const limit = input.limit ?? 10;

    const where: Prisma.InventoryItemWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
      ...(input.locationId && { locationId: input.locationId }),
      ...(input.type && { type: input.type as any }),
      ...(input.active !== undefined && { isActive: input.active === "true" }),
      ...(input.search && {
        OR: [
          { name: { contains: input.search } },
          { code: { contains: input.search } },
        ],
      }),
    };

    return this.inventoryRepo.getPaginatedItems(page, limit, where, {
      id: true,
      code: true,
      name: true,
      type: true,
      currentStock: true,
      reorderLevel: true,
      unitCost: true,
      isActive: true,
      locationId: true,
      createdAt: true,
      location: true,
    });
  }
}
