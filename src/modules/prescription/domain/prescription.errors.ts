export class EncounterNotFoundError extends Error {
  constructor() {
    super("Encounter not found");
    this.name = "EncounterNotFoundError";
  }
}
export class PrescriptionNotFoundError extends Error {
  constructor() {
    super("Prescription not found");
    this.name = "PrescriptionNotFoundError";
  }
}

export class EncounterNotActiveError extends Error {
  constructor() {
    super("Cannot prescribe against an encounter that is not in progress");
    this.name = "EncounterNotActiveError";
  }
}

export class MedicationNotFoundError extends Error {
  constructor(id: string) {
    super(`Medication ${id} not found in this tenant's formulary`);
    this.name = "MedicationNotFoundError";
  }
}
