import { v7 as uuidv7 } from "uuid";

export type AllergySeverity =
  "MILD" | "MODERATE" | "SEVERE" | "LIFE_THREATENING";

export interface AllergyProps {
  id: string;
  tenantId: string;
  patientId: string;
  substance: string;
  reaction: string | null;
  severity: AllergySeverity;
  notedAt: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class Allergy {
  private constructor(private props: AllergyProps) {}

  static create(input: {
    tenantId: string;
    patientId: string;
    substance: string;
    reaction?: string;
    severity?: AllergySeverity;
    notedAt?: Date;
  }): Allergy {
    const now = new Date();
    return new Allergy({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      substance: input.substance,
      reaction: input.reaction ?? null,
      severity: input.severity ?? "MODERATE",
      notedAt: input.notedAt ?? now,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: AllergyProps): Allergy {
    return new Allergy(props);
  }

  get id(): string {
    return this.props.id;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  get isActive(): boolean {
    return this.props.isActive;
  }

  updateDetails(input: {
    substance?: string;
    reaction?: string;
    severity?: AllergySeverity;
    notedAt?: Date;
  }): void {
    if (input.substance !== undefined) this.props.substance = input.substance;
    if (input.reaction !== undefined) this.props.reaction = input.reaction;
    if (input.severity !== undefined) this.props.severity = input.severity;
    if (input.notedAt !== undefined) this.props.notedAt = input.notedAt;
    this.props.updatedAt = new Date();
  }

  deactivate(): void {
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  reactivate(): void {
    this.props.isActive = true;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<AllergyProps> {
    return this.props;
  }
}
