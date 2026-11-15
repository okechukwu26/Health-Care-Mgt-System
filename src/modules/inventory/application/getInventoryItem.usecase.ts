import { Prisma } from "../../../generated/prisma/client";
import { InventoryItemRepository } from "../domain/inventoryItem.repository";
import { InventoryItemNotFoundError } from "../domain/inventoryItem.errors";

export interface GetInventoryItemsInput {
  tenantId: string;
  page?: number | undefined;
  limit?: number | undefined;
  search?: string | undefined;
  type?: string | undefined;
  locationId?: string | undefined;
  active?: string | undefined;
}


export class GetInventoryItemUseCase {
  constructor(private inventoryRepo: InventoryItemRepository) { }

  async getItem(id: string, tenantId: string) {
    const item = await this.inventoryRepo.findById(id, tenantId);
    if (!item) throw new InventoryItemNotFoundError(id);
    return item.toProps();
  }

  async getAllItems(input: GetInventoryItemsInput) {
    const page = Number.isFinite(Number(input.page)) && Number(input.page) > 0 ? Math.floor(Number(input.page)) : 1;
    const limit = Number.isFinite(Number(input.limit)) && Number(input.limit) > 0 ? Math.floor(Number(input.limit)) : 10;

    const where: Prisma.InventoryItemWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
      ...(input.locationId && { locationId: input.locationId }),
      ...(input.type && { type: input.type as any }),
      ...(input.active !== undefined && { isActive: input.active === "true" }),
      ...(input.search && {
        OR: [
          { name: { contains: input.search, } },
          { code: { contains: input.search, } },
          { description: { contains: input.search, } },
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
