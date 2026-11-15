import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { StockMovementType } from "../../../generated/prisma/enums";
import {
  InventoryItemEntity,
  InventoryItemProps,
  InventoryItemUpdateInput,
} from "./inventoryItem.entity";
import { LocationProps } from "../../location/domain/location.entity";

export interface StockMovementInput {
  type: StockMovementType;
  quantity: number;
  locationId?: string;
  referenceNo?: string;
  notes?: string;
  createdById?: string;
}

export interface StockMovementResult {
  item: InventoryItemEntity;
  movementId: string;
}

export interface StockMovementProps {
  id: string;
  tenantId: string;
  inventoryItemId: string;
  locationId?: string;
  type: StockMovementType;
  quantity: number;
  referenceNo?: string;
  notes?: string;
  occurredAt: Date;
  createdById?: string;
  createdAt: Date;
  location: LocationProps | null;
  inventoryItem: InventoryItemProps | null;
}

export interface InventoryItemRepository {
  save(item: InventoryItemEntity): Promise<InventoryItemEntity>;
  findById(id: string, tenantId: string): Promise<InventoryItemEntity | null>;
  findByCode(
    code: string,
    tenantId: string,
    locationId?: string | null,
  ): Promise<InventoryItemEntity | null>;
  findItems(
    where: Prisma.InventoryItemWhereInput,
    select: Prisma.InventoryItemSelect,
  ): Promise<InventoryItemProps[]>;
  getPaginatedItems(
    page: number,
    limit: number,
    where: Prisma.InventoryItemWhereInput,
    select: Prisma.InventoryItemSelect,
  ): Promise<PaginatedResult<InventoryItemProps[] | []>>;
  update(
    id: string,
    tenantId: string,
    payload: InventoryItemUpdateInput,
  ): Promise<void>;
  recordMovement(
    inventoryItemId: string,
    tenantId: string,
    input: StockMovementInput,
  ): Promise<StockMovementResult>;

  // ── new ──────────────────────────────────────────────
  findMovementById(
    id: string,
    tenantId: string,
  ): Promise<StockMovementProps | null>;
  getPaginatedMovements(
    page: number,
    limit: number,
    where: Prisma.StockMovementWhereInput,
    select: Prisma.StockMovementSelect,
  ): Promise<PaginatedResult<StockMovementProps[] | []>>;
}
