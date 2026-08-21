import { v7 as uuidv7 } from "uuid";

export interface EmergencyContactProps {
  id: string;
  tenantId: string;
  patientId: string;
  fullName: string;
  relationship?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class EmergencyContact {
  private constructor(private props: EmergencyContactProps) {}

  static create(input: {
    tenantId: string;
    patientId: string;
    fullName: string;
    relationship?: string;
    phone?: string;
    email?: string;
    address?: string;
    isPrimary?: boolean;
  }): EmergencyContact {
    const now = new Date();
    return new EmergencyContact({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      fullName: input.fullName,
      ...(input.relationship && {
        relationship: input.relationship ?? null,
      }),
      ...(input.email && {
        phone: input.phone ?? null,
      }),
      ...(input.email && {
        email: input.email ?? null,
      }),
      address: input.address ?? null,
      isPrimary: input.isPrimary ?? false,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: EmergencyContactProps): EmergencyContact {
    return new EmergencyContact(props);
  }

  get id(): string {
    return this.props.id;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  get fullName(): string {
    return this.props.fullName;
  }
  get phone(): string | undefined | null {
    return this.props.phone;
  }
  get relationship(): string | null | undefined {
    return this.props.relationship;
  }
  get isPrimary(): boolean {
    return this.props.isPrimary;
  }

  makePrimary(): void {
    this.props.isPrimary = true;
    this.props.updatedAt = new Date();
  }

  makeSecondary(): void {
    this.props.isPrimary = false;
    this.props.updatedAt = new Date();
  }

  updateDetails(input: {
    fullName?: string;
    relationship?: string;
    phone?: string;
    email?: string;
    address?: string;
  }): void {
    if (input.fullName !== undefined) this.props.fullName = input.fullName;
    if (input.relationship !== undefined)
      this.props.relationship = input.relationship;
    if (input.phone !== undefined) this.props.phone = input.phone;
    if (input.email !== undefined) this.props.email = input.email;
    if (input.address !== undefined) this.props.address = input.address;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<EmergencyContactProps> {
    return this.props;
  }
}
