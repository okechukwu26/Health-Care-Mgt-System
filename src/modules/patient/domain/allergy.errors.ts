export class AllergyNotFoundError extends Error {
  constructor() {
    super("allergy not found");
    this.name = "AllergyNotFoundError";
  }
}
