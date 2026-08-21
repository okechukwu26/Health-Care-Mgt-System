import { v7 as uuidv7 } from "uuid";

export interface InsurancePolicyProps {
  id: string;
  tenantId: string;
  patientId: string;
  providerName: string;
  planName: string | null;
  policyNumber: string;
  memberNumber: string | null;
  groupNumber: string | null;
  isPrimary: boolean;
  startDate: Date | null;
  endDate: Date | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class InsurancePolicy {
  private constructor(private props: InsurancePolicyProps) {}

  static create(input: {
    tenantId: string;
    patientId: string;
    providerName: string;
    planName?: string;
    policyNumber: string;
    memberNumber?: string;
    groupNumber?: string;
    isPrimary?: boolean;
    startDate?: Date;
    endDate?: Date;
    metadata?: Record<string, unknown>;
  }): InsurancePolicy {
    const now = new Date();
    return new InsurancePolicy({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      providerName: input.providerName,
      planName: input.planName ?? null,
      policyNumber: input.policyNumber,
      memberNumber: input.memberNumber ?? null,
      groupNumber: input.groupNumber ?? null,
      isPrimary: input.isPrimary ?? false,
      startDate: input.startDate ?? null,
      endDate: input.endDate ?? null,
      metadata: input.metadata ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: InsurancePolicyProps): InsurancePolicy {
    return new InsurancePolicy(props);
  }

  get id(): string {
    return this.props.id;
  }
  get patientId(): string {
    return this.props.patientId;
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
    providerName?: string;
    planName?: string;
    policyNumber?: string;
    memberNumber?: string;
    groupNumber?: string;
    startDate?: Date;
    endDate?: Date;
    metadata?: Record<string, unknown>;
  }): void {
    if (input.providerName !== undefined)
      this.props.providerName = input.providerName;
    if (input.planName !== undefined) this.props.planName = input.planName;
    if (input.policyNumber !== undefined)
      this.props.policyNumber = input.policyNumber;
    if (input.memberNumber !== undefined)
      this.props.memberNumber = input.memberNumber;
    if (input.groupNumber !== undefined)
      this.props.groupNumber = input.groupNumber;
    if (input.startDate !== undefined) this.props.startDate = input.startDate;
    if (input.endDate !== undefined) this.props.endDate = input.endDate;
    if (input.metadata !== undefined) this.props.metadata = input.metadata;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<InsurancePolicyProps> {
    return this.props;
  }
}
