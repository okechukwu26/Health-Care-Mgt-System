import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  InventoryItemEntity,
  InventoryItemProps,
  InventoryItemUpdateInput,
} from "../domain/inventoryItem.entity";
import {
  InventoryItemRepository,
  StockMovementInput,
  StockMovementProps,
  StockMovementResult,
} from "../domain/inventoryItem.repository";
import { InventoryItemNotFoundError } from "../domain/inventoryItem.errors";
import { checkAndNotifyLowStock } from "../application/inventoryNotification.service";

export class PrismaInventoryItemRepository implements InventoryItemRepository {
  async save(item: InventoryItemEntity): Promise<InventoryItemEntity> {
    const props = item.toProps();
    const images = props.images;

    const row = await db().inventoryItem.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        code: props.code,
        name: props.name,
        type: props.type,
        isActive: props.isActive,
        currentStock: props.currentStock,
        unitCost: props.unitCost,
        ...(props.locationId !== undefined && { locationId: props.locationId }),
        ...(props.description !== undefined && {
          description: props.description,
        }),
        ...(props.unitOfMeasure !== undefined && {
          unitOfMeasure: props.unitOfMeasure,
        }),
        ...(props.reorderLevel !== undefined && {
          reorderLevel: props.reorderLevel,
        }),
        ...(props.medicationId !== undefined && {
          medicationId: props.medicationId,
        }),
        ...(images?.length && {
          stockImages: {
            create: images.map((img) => ({
              url: img.url,
              fileName: img.fileName!,
              mimeType: img.mimeType!,
              size: img.size!,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
        }),
      },
      update: {
        name: props.name,
        type: props.type,
        isActive: props.isActive,
        currentStock: props.currentStock,
        unitCost: props.unitCost,
        ...(props.locationId !== undefined && { locationId: props.locationId }),
        ...(props.description !== undefined && {
          description: props.description,
        }),
        ...(props.unitOfMeasure !== undefined && {
          unitOfMeasure: props.unitOfMeasure,
        }),
        ...(props.reorderLevel !== undefined && {
          reorderLevel: props.reorderLevel,
        }),
        // appends, does not replace — same caveat as Location/Department
        ...(images?.length && {
          stockImages: {
            create: images.map((img) => ({
              url: img.url,
              fileName: img.fileName!,
              mimeType: img.mimeType!,
              size: img.size!,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
        }),
      },
      include: {
        stockImages: {
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    return this.toDomain(row);
  }

  async findById(
    id: string,
    tenantId: string,
  ): Promise<InventoryItemEntity | null> {
    const row = await db().inventoryItem.findUnique({
      where: { id, tenantId },
      include: {
        stockImages: {
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByCode(
    code: string,
    tenantId: string,
    locationId?: string | null,
  ): Promise<InventoryItemEntity | null> {
    const row = await db().inventoryItem.findFirst({
      where: {
        code,
        tenantId,
        ...(locationId ? { locationId } : {}),
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findItems(
    where: Prisma.InventoryItemWhereInput,
    select: Prisma.InventoryItemSelect,
  ): Promise<InventoryItemProps[]> {
    const data = await db().inventoryItem.findMany({
      where,
      select,
      orderBy: { createdAt: "desc" },
    });
    return data.map((item) => this.toDomain(item).toProps());
  }

  async getPaginatedItems(
    page: number,
    limit: number,
    where: Prisma.InventoryItemWhereInput,
    select: Prisma.InventoryItemSelect,
  ): Promise<PaginatedResult<InventoryItemProps[] | []>> {
    return paginate("inventoryItem", {
      page,
      limit,
      where,
      select,
      orderBy: { createdAt: "desc" },
    });
  }

  async update(
    id: string,
    tenantId: string,
    payload: InventoryItemUpdateInput,
  ): Promise<void> {
    const {
      name,
      description,
      unitOfMeasure,
      reorderLevel,
      unitCost,
      isActive,
      locationId,
    } = payload;

    await db().inventoryItem.update({
      where: { id, tenantId },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(unitOfMeasure !== undefined && { unitOfMeasure }),
        ...(reorderLevel !== undefined && { reorderLevel }),
        ...(unitCost !== undefined && { unitCost }),
        ...(isActive !== undefined && { isActive }),
        ...(locationId !== undefined && { locationId }),
        ...(isActive === false && { deletedAt: new Date() }),
        ...(isActive === true && { deletedAt: null }),
      },
    });
  }

  /**
   * Atomically updates currentStock and records the movement row —
   * a partial write here (stock changed but no movement logged, or vice
   * versa) would corrupt the audit trail, hence the transaction.
   */
  async recordMovement(
    inventoryItemId: string,
    tenantId: string,
    input: StockMovementInput,
  ): Promise<StockMovementResult> {
    return db().$transaction(async (tx) => {
      const row = await tx.inventoryItem.findFirst({
        where: { id: inventoryItemId, tenantId },
      });
      if (!row) {
        throw new InventoryItemNotFoundError(inventoryItemId);
      }

      const entity = this.toDomain(row);
      entity.applyMovement(input.type, input.quantity);

      const updatedRow = await tx.inventoryItem.update({
        where: { id: inventoryItemId },
        data: { currentStock: entity.currentStock },
      });

      const movement = await tx.stockMovement.create({
        data: {
          tenantId,
          inventoryItemId,
          locationId: input.locationId ?? row.locationId,
          type: input.type!,
          quantity: Number(input.quantity),
          referenceNo: input.referenceNo!,
          notes: input.notes!,
          createdById: input.createdById!,
        },
      });

      const result = { item: this.toDomain(updatedRow), movementId: movement.id };

      if (entity.isLowStock()) {
        void checkAndNotifyLowStock(tenantId, inventoryItemId).catch(console.error);
      }

      return result;
    });
  }
  async findMovementById(
    id: string,
    tenantId: string,
  ): Promise<StockMovementProps | null> {
    const row = await db().stockMovement.findFirst({
      where: { id, tenantId },
    });
    return row ? this.movementToProps(row) : null;
  }
  async getPaginatedMovements(
    page: number,
    limit: number,
    where: Prisma.StockMovementWhereInput,
    select: Prisma.StockMovementSelect,
  ): Promise<PaginatedResult<StockMovementProps[] | []>> {
    return paginate("stockMovement", {
      page,
      limit,
      where,
      select,
      orderBy: { occurredAt: "desc" },
    });
  }

  private movementToProps(row: any): StockMovementProps {
    return {
      id: row.id,
      tenantId: row.tenantId,
      inventoryItemId: row.inventoryItemId,
      locationId: row.locationId ?? undefined,
      type: row.type,
      quantity: Number(row.quantity),
      referenceNo: row.referenceNo ?? undefined,
      notes: row.notes ?? undefined,
      occurredAt: row.occurredAt,
      createdById: row.createdById ?? undefined,
      createdAt: row.createdAt,
      location: row.location,
      inventoryItem: row.inventoryItem,
    };
  }

  private toDomain(row: any): InventoryItemEntity {
    const props: InventoryItemProps = {
      id: row.id,
      tenantId: row.tenantId,
      locationId: row.locationId ?? undefined,
      code: row.code,
      name: row.name,
      type: row.type,
      description: row.description ?? undefined,
      unitOfMeasure: row.unitOfMeasure ?? undefined,
      reorderLevel: Number(row.reorderLevel),

      currentStock: Number(row.currentStock),
      unitCost: Number(row.unitCost),
      isActive: row.isActive,
      medicationId: row.medicationId ?? undefined,
      deletedAt: row.deletedAt ?? null,
      location: row.location,
      images: row.stockImages
        ? row.stockImages.map((img: any) => ({
            id: img.id,
            url: img.url,
            fileName: img.fileName ?? undefined,
            mimeType: img.mimeType ?? undefined,
            size: img.size ?? undefined,
            sortOrder: img.sortOrder,
            isPrimary: img.isPrimary,
          }))
        : undefined,
    };

    return InventoryItemEntity.reconstitute(props);
  }
}
