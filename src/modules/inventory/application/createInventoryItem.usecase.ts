import { BadRequestError } from "../../../errors";
import { InventoryItemType, LimitKey } from "../../../generated/prisma/enums";
import { LocationRepository } from "../../location/domain/location.repository";
import { MedicationRepository } from "../../medication/domain/medication.repository";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { InventoryItemEntity } from "../domain/inventoryItem.entity";
import { InventoryItemRepository } from "../domain/inventoryItem.repository";

interface StockImageInput {
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
}

export interface CreateInventoryItemInput {
  tenantId: string;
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
  images?: StockImageInput[];
}

const INVENTORY_TYPE_PREFIX: Record<InventoryItemType, string> = {
  CONSUMABLE: "CSM",
  MEDICINE: "MED",
  EQUIPMENT: "EQP",
  ASSET: "AST",
  SPARE_PART: "SPT",
  OTHER: "OTH",
};

function generateInventoryCode(name: string, type: InventoryItemType): string {
  const typePrefix =
    INVENTORY_TYPE_PREFIX[type] ?? type.slice(0, 3).toUpperCase();

  const nameSlug = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((word) => word.slice(0, 4))
    .slice(0, 2)
    .join("-");

  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${typePrefix}-${nameSlug}-${suffix}`;
}

export class CreateInventoryItemUsecase {
  constructor(
    private inventoryRepo: InventoryItemRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
    private locationRepo: LocationRepository,
    private medicalRepo: MedicationRepository,
  ) {}

  async execute(input: CreateInventoryItemInput) {
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: input.tenantId,
      limitKey: LimitKey.MAX_INVENTORY_ITEMS,
    });
    if (input.locationId) {
      const location = await this.locationRepo.find(
        input.locationId,
        input.tenantId,
      );
      if (!location) {
        throw new BadRequestError("location not found");
      }
    }
    if (input.medicationId) {
      const medical = await this.medicalRepo.findById(
        input.medicationId,
        input.tenantId,
      );
      if (!medical) {
        throw new BadRequestError("medication not found");
      }
    }

    const code = await this.generateUniqueCode(
      input.name,
      input.type,
      input.tenantId,
      input.locationId,
    );

    const item = InventoryItemEntity.create({
      tenantId: input.tenantId,
      code,
      name: input.name,
      type: input.type,
      isActive: input.isActive!,
      currentStock: 0, // Stock can only be increased via procurement purchase reception
      unitCost: Number(input.unitCost),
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
      ...(input.medicationId && {
        medicationId: input.medicationId,
      }),
      ...(input.images?.length && {
        images: input.images.map((img, index) => ({
          ...img,
          sortOrder: index,
          isPrimary: index === 0,
        })),
      }),
    });

    return this.inventoryRepo.save(item);
  }

  private async generateUniqueCode(
    name: string,
    type: InventoryItemType,
    tenantId: string,
    locationId?: string,
  ): Promise<string> {
    const MAX_ATTEMPTS = 5;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const code = generateInventoryCode(name, type);
      const existing = await this.inventoryRepo.findByCode(
        code,
        tenantId,
        locationId,
      );
      if (!existing) return code;
    }
    throw new BadRequestError(
      "Failed to generate a unique inventory code. Please try again.",
    );
  }
}
