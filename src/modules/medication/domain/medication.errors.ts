export class MedicationCodeExistsError extends Error {
  constructor(code: string) {
    super(`A medication with code "${code}" already exists`);
    this.name = "MedicationCodeExistsError";
  }
}

export class MedicationNotFoundError extends Error {
  constructor() {
    super("Medication not found");
    this.name = "MedicationNotFoundError";
  }
}

export class InventoryItemNotFoundError extends Error {
  constructor() {
    super("Inventory item not found");
    this.name = "InventoryItemNotFoundError";
  }
}

export class InventoryItemNotMedicineTypeError extends Error {
  constructor() {
    super("Inventory item must be of type MEDICINE to link to a medication");
    this.name = "InventoryItemNotMedicineTypeError";
  }
}

export class InventoryItemAlreadyLinkedError extends Error {
  constructor() {
    super("This inventory item is already linked to another medication");
    this.name = "InventoryItemAlreadyLinkedError";
  }
}
