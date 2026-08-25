import { PrescriptionStatus } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";

export interface PrescriptionItemProps {
  id: string;
  medicationId: string | null;
  medicationName: string;
  dosage: string | null;
  frequency: string | null;
  durationDays: number | null;
  instructions: string | null;
  quantity: number | null; // Decimal(12,3) in DB — see repo mapping note
}

export type NewPrescriptionItemProps = Omit<PrescriptionItemProps, "id">;

export interface PrescriptionProps {
  id: string;
  tenantId: string;
  encounterId: string;
  prescribedById: string | null;
  notes: string | null;
  status: PrescriptionStatus;
  items: PrescriptionItemProps[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class PrescriptionValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PrescriptionValidationError";
  }
}

export class Prescription {
  private constructor(private props: PrescriptionProps) {}

  static create(input: {
    tenantId: string;
    encounterId: string;
    prescribedById: string | null;
    notes?: string | null;
    items: (NewPrescriptionItemProps & { id: string })[];
  }): Prescription {
    if (!input.items.length) {
      throw new PrescriptionValidationError(
        "A prescription must have at least one item",
      );
    }
    for (const item of input.items) {
      if (!item.medicationId && !item.medicationName?.trim()) {
        throw new PrescriptionValidationError(
          "Each prescription item needs a medicationId or a medicationName",
        );
      }
    }

    const now = new Date();
    return new Prescription({
      id: uuidv7(),
      tenantId: input.tenantId,
      encounterId: input.encounterId,
      prescribedById: input.prescribedById,
      notes: input.notes ?? null,
      status: "ACTIVE",
      items: input.items,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static fromPersistence(props: PrescriptionProps): Prescription {
    return new Prescription(props);
  }

  get id() {
    return this.props.id;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get encounterId() {
    return this.props.encounterId;
  }
  get status() {
    return this.props.status;
  }
  get items() {
    return this.props.items;
  }

  complete(): void {
    if (this.props.status !== "ACTIVE") {
      throw new PrescriptionValidationError(
        `Cannot complete a prescription with status ${this.props.status}`,
      );
    }
    this.props.status = "COMPLETED";
    this.props.updatedAt = new Date();
  }

  cancel(reason?: string): void {
    if (this.props.status !== "ACTIVE") {
      throw new PrescriptionValidationError(
        `Cannot cancel a prescription with status ${this.props.status}`,
      );
    }
    this.props.status = "CANCELLED";
    if (reason) {
      this.props.notes = this.props.notes
        ? `${this.props.notes} [cancelled: ${reason}]`
        : `[cancelled: ${reason}]`;
    }
    this.props.updatedAt = new Date();
  }

  toProps(): PrescriptionProps {
    return { ...this.props, items: [...this.props.items] };
  }
}
