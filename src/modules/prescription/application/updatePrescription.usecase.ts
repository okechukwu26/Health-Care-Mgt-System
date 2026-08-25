import { Prescription } from "../domain/prescription.entity";
import { PrescriptionRepository } from "../domain/prescription.repository";
import { PrescriptionNotFoundError } from "../domain/prescription.errors"; // add this if not already present

export type UpdatePrescriptionAction =
  | { type: "COMPLETE" }
  | { type: "CANCEL"; reason?: string | undefined | null }
  | { type: "EDIT_NOTES"; notes: string };

export interface UpdatePrescriptionInput {
  id: string;
  tenantId: string;
  action: UpdatePrescriptionAction;
}

export class UpdatePrescriptionUsecase {
  constructor(private prescriptionRepo: PrescriptionRepository) {}

  async execute(input: UpdatePrescriptionInput): Promise<Prescription> {
    const prescription = await this.prescriptionRepo.findById(
      input.id,
      input.tenantId,
    );
    if (!prescription) throw new PrescriptionNotFoundError();

    switch (input.action.type) {
      case "COMPLETE":
        prescription.complete();
        break;
      case "CANCEL":
        prescription.cancel(input?.action?.reason!);
        break;
      case "EDIT_NOTES":
        // entity has no dedicated setter for this yet — see note below
        (prescription as any).props.notes = input.action.notes;
        (prescription as any).props.updatedAt = new Date();
        break;
    }

    return this.prescriptionRepo.update(prescription);
  }
}
