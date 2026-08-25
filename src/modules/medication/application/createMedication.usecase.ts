import { randomUUID } from "crypto";
import { db } from "../../../shared/kernel/prisma";
import { Medication } from "../domain/medication.entity";
import { MedicationRepository } from "../domain/medication.repository";
import {
  MedicationCodeExistsError,
  InventoryItemNotFoundError,
  InventoryItemNotMedicineTypeError,
  InventoryItemAlreadyLinkedError,
} from "../domain/medication.errors";

export interface CreateMedicationInput {
  tenantId: string;
  code: string;
  name: string;
  genericName?: string | undefined;
  form?: string | undefined;
  strength?: string | undefined;
  unit?: string | undefined;
  controlledSubstance?: boolean | undefined;
  interactionTags?: string[] | undefined;
  inventoryItemId?: string | undefined;
}

export class CreateMedicationUsecase {
  constructor(private medicationRepo: MedicationRepository) {}

  async execute(input: CreateMedicationInput): Promise<Medication> {
    const existing = await this.medicationRepo.findByCode(
      input.code,
      input.tenantId,
    );
    if (existing) throw new MedicationCodeExistsError(input.code);

    if (input.inventoryItemId) {
      const item = await db().inventoryItem.findFirst({
        where: { id: input.inventoryItemId, tenantId: input.tenantId },
        select: { id: true, type: true },
      });
      if (!item) throw new InventoryItemNotFoundError();
      if (item.type !== "MEDICINE")
        throw new InventoryItemNotMedicineTypeError();

      const alreadyLinked = await db().medication.findFirst({
        where: {
          inventoryItemId: input.inventoryItemId,
          tenantId: input.tenantId,
        },
        select: { id: true },
      });
      if (alreadyLinked) throw new InventoryItemAlreadyLinkedError();
    }

    const medication = Medication.create({
      tenantId: input.tenantId,
      code: input.code,
      name: input.name,
      genericName: input.genericName ?? null,
      form: input.form ?? null,
      strength: input.strength ?? null,
      unit: input.unit ?? null,
      controlledSubstance: input.controlledSubstance ?? false,
      interactionTags: input.interactionTags ?? [],
      inventoryItemId: input.inventoryItemId ?? null,
    });

    return this.medicationRepo.create(medication);
  }
}
