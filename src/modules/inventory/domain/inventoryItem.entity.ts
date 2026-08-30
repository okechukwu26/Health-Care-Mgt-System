import { v7 as uuidv7 } from "uuid";
import { BadRequestError } from "../../../errors";
import {
  InventoryItemType,
  StockMovementType,
} from "../../../generated/prisma/enums";
import { InsufficientStockError } from "./inventoryItem.errors";
import { LocationProps } from "../../location/domain/location.entity";

export interface StockImageProps {
  id?: string;
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
  sortOrder?: number;
  isPrimary?: boolean;
}

export interface InventoryItemProps {
  id: string;
  tenantId: string;
  locationId?: string;
  code: string;
  name: string;
  type: InventoryItemType;
  description?: string;
  unitOfMeasure?: string;
  reorderLevel?: number;
  currentStock: number;
  unitCost: number;
  isActive: boolean;
  medicationId?: string;
  images?: StockImageProps[];
  deletedAt?: Date | null;
  location: LocationProps | null;
}

export interface CreateInventoryItemInput {
  tenantId: string;
  code: string; // server-generated, same pattern as Location/Department
  locationId?: string;
  name: string;
  type: InventoryItemType;
  description?: string;
  unitOfMeasure?: string;
  reorderLevel?: number;
  currentStock?: number;
  unitCost?: number;
  isActive?: boolean;
  medicationId?: string;
  images?: StockImageProps[];
}

export type InventoryItemUpdateInput = Partial<
  Pick<
    InventoryItemProps,
    | "name"
    | "description"
    | "unitOfMeasure"
    | "reorderLevel"
    | "unitCost"
    | "isActive"
    | "locationId"
  >
>;

export class InventoryItemEntity {
  private constructor(private props: InventoryItemProps) {}

  static create(input: CreateInventoryItemInput): InventoryItemEntity {
    return new InventoryItemEntity({
      id: uuidv7(),
      tenantId: input.tenantId,
      code: input.code,
      name: input.name,
      type: input.type,
      isActive: input.isActive ?? true,
      currentStock: input.currentStock ?? 0,
      unitCost: input.unitCost ?? 0,
      deletedAt: null,
      ...(input.locationId !== undefined && { locationId: input.locationId }),
      ...(input.description !== undefined && {
        description: input.description,
      }),
      ...(input.unitOfMeasure !== undefined && {
        unitOfMeasure: input.unitOfMeasure,
      }),
      ...(input.reorderLevel !== undefined && {
        reorderLevel: input.reorderLevel,
      }),
      ...(input.medicationId !== undefined && {
        medicationId: input.medicationId,
      }),
      ...(input.images?.length && { images: input.images }),
      location: null,
    });
  }

  static reconstitute(props: InventoryItemProps): InventoryItemEntity {
    return new InventoryItemEntity(props);
  }

  /**
   * Adjusts currentStock in-memory and enforces the "never negative"
   * invariant. The caller (repository) is responsible for persisting the
   * updated stock AND a matching StockMovement row in the same DB
   * transaction — this method only guards the domain rule.
   */
  applyMovement(type: StockMovementType, quantity: number): void {
    if (quantity <= 0 && type !== StockMovementType.ADJUSTMENT) {
      throw new BadRequestError("Movement quantity must be greater than zero");
    }
    if (quantity === 0) {
      throw new BadRequestError("Movement quantity cannot be zero");
    }

    switch (type) {
      case StockMovementType.IN:
      case StockMovementType.RETURN:
        this.props.currentStock += quantity;
        break;

      case StockMovementType.OUT:
      case StockMovementType.TRANSFER:
      case StockMovementType.DAMAGE:
      case StockMovementType.EXPIRY: {
        const next = this.props.currentStock - quantity;
        if (next < 0) {
          throw new InsufficientStockError(
            this.props.id,
            this.props.currentStock,
            quantity,
          );
        }
        this.props.currentStock = next;
        break;
      }

      case StockMovementType.ADJUSTMENT: {
        // quantity is a signed delta — positive corrects up, negative corrects down
        const next = this.props.currentStock + quantity;
        if (next < 0) {
          throw new InsufficientStockError(
            this.props.id,
            this.props.currentStock,
            Math.abs(quantity),
          );
        }
        this.props.currentStock = next;
        break;
      }
    }
  }

  isLowStock(): boolean {
    if (
      this.props.reorderLevel === undefined ||
      this.props.reorderLevel === null
    ) {
      return false;
    }
    return this.props.currentStock <= this.props.reorderLevel;
  }

  updateDetails(input: InventoryItemUpdateInput): void {
    Object.assign(this.props, input);
  }

  deactivate(): void {
    this.props.isActive = false;
    this.props.deletedAt = new Date();
  }

  activate(): void {
    this.props.isActive = true;
    this.props.deletedAt = null;
  }

  get id() {
    return this.props.id;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get locationId() {
    return this.props.locationId;
  }
  get location(): LocationProps | null {
    return this.props.location;
  }
  get code() {
    return this.props.code;
  }
  get name() {
    return this.props.name;
  }
  get type() {
    return this.props.type;
  }
  get description() {
    return this.props.description;
  }
  get unitOfMeasure() {
    return this.props.unitOfMeasure;
  }
  get reorderLevel() {
    return this.props.reorderLevel;
  }
  get currentStock() {
    return this.props.currentStock;
  }
  get unitCost() {
    return this.props.unitCost;
  }
  get isActive() {
    return this.props.isActive;
  }
  get medicationId() {
    return this.props.medicationId;
  }
  get images() {
    return this.props.images;
  }

  toProps(): Readonly<InventoryItemProps> {
    return this.props;
  }
}
