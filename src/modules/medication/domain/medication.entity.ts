import { v7 as uuidv7 } from "uuid";
export interface MedicationProps {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  genericName: string | null;
  form: string | null;
  strength: string | null;
  unit: string | null;
  controlledSubstance: boolean;
  interactionTags: string[];
  isActive: boolean;
  inventoryItemId: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export type NewMedicationProps = Omit<
  MedicationProps,
  "id" | "isActive" | "createdAt" | "updatedAt" | "deletedAt"
> & { isActive?: boolean };

export class MedicationValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MedicationValidationError";
  }
}

export class Medication {
  private constructor(private props: MedicationProps) {}

  static create(input: NewMedicationProps): Medication {
    if (!input.code.trim()) {
      throw new MedicationValidationError("code is required");
    }
    if (!input.name.trim()) {
      throw new MedicationValidationError("name is required");
    }

    const now = new Date();
    return new Medication({
      id: uuidv7(),
      ...input,
      genericName: input.genericName ?? null,
      form: input.form ?? null,
      strength: input.strength ?? null,
      unit: input.unit ?? null,
      controlledSubstance: input.controlledSubstance ?? false,
      interactionTags: input.interactionTags ?? [],
      inventoryItemId: input.inventoryItemId ?? null,
      isActive: input.isActive ?? true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static fromPersistence(props: MedicationProps): Medication {
    return new Medication(props);
  }

  get id() {
    return this.props.id;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get code() {
    return this.props.code;
  }
  get isActive() {
    return this.props.isActive;
  }

  update(input: Partial<Omit<NewMedicationProps, "tenantId" | "code">>): void {
    Object.assign(this.props, input, { updatedAt: new Date() });
  }

  deactivate(): void {
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  reactivate(): void {
    this.props.isActive = true;
    this.props.updatedAt = new Date();
  }

  toProps(): MedicationProps {
    return { ...this.props, interactionTags: [...this.props.interactionTags] };
  }
}
