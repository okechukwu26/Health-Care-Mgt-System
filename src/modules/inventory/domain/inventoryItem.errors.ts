import { BadRequestError } from "../../../errors";

export class InventoryItemNotFoundError extends BadRequestError {
  constructor(inventoryItemId: string) {
    super(`Inventory item ${inventoryItemId} not found`);
    this.name = "InventoryItemNotFoundError";
  }
}

export class DuplicateInventoryCodeError extends BadRequestError {
  constructor(code: string) {
    super(`An inventory item with code ${code} already exists`);
    this.name = "DuplicateInventoryCodeError";
  }
}

export class InsufficientStockError extends BadRequestError {
  constructor(inventoryItemId: string, available: number, requested: number) {
    super(
      `Insufficient stock for item ${inventoryItemId}: available ${available}, requested ${requested}`,
    );
    this.name = "InsufficientStockError";
  }
}
export class StockMovementNotFoundError extends BadRequestError {
  constructor(movementId: string) {
    super(`Stock movement ${movementId} not found`);
    this.name = "StockMovementNotFoundError";
  }
}
