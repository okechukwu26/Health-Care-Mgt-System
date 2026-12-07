import { v7 as uuidv7 } from "uuid";
import {
  CredentialAlreadyReviewedError,
  CannotDeleteApprovedCredentialError,
} from "./staffCredential.errors";

export type CredentialType =
  | "DEGREE"
  | "MASTERS"
  | "DOCTORATE"
  | "O_LEVEL"
  | "PROFESSIONAL_CERT"
  | "LICENSE"
  | "FELLOWSHIP"
  | "RESIDENCY_CERT"
  | "OTHER";

export type CredentialStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface StaffCredentialProps {
  id: string;
  tenantId: string;
  staffProfileId: string;
  type: CredentialType;
  title: string;
  description: string | null;
  fileUrl: string;
  fileKey: string | null;
  status: CredentialStatus;
  reviewedById: string | null;
  reviewedAt: Date | null;
  rejectionReason: string | null;
  issuedBy: string | null;
  issuedDate: Date | null;
  expiryDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  staffProfile?: any;
  reviewedBy?: any;
}

export class StaffCredential {
  private constructor(private props: StaffCredentialProps) {}

  static create(input: {
    tenantId: string;
    staffProfileId: string;
    type: CredentialType;
    title: string;
    description?: string;
    fileUrl: string;
    fileKey?: string;
    issuedBy?: string;
    issuedDate?: Date;
    expiryDate?: Date;
  }): StaffCredential {
    const now = new Date();
    return new StaffCredential({
      id: uuidv7(),
      tenantId: input.tenantId,
      staffProfileId: input.staffProfileId,
      type: input.type,
      title: input.title,
      description: input.description ?? null,
      fileUrl: input.fileUrl,
      fileKey: input.fileKey ?? null,
      status: "PENDING",
      reviewedById: null,
      reviewedAt: null,
      rejectionReason: null,
      issuedBy: input.issuedBy ?? null,
      issuedDate: input.issuedDate ?? null,
      expiryDate: input.expiryDate ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: StaffCredentialProps): StaffCredential {
    return new StaffCredential(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get staffProfileId(): string {
    return this.props.staffProfileId;
  }
  get status(): CredentialStatus {
    return this.props.status;
  }
  get reviewedById(): string | null {
    return this.props.reviewedById;
  }
  get staffProfile(): any {
    return this.props.staffProfile;
  }

  approve(reviewerId: string): void {
    if (this.props.status !== "PENDING") {
      throw new CredentialAlreadyReviewedError();
    }
    this.props.status = "APPROVED";
    this.props.reviewedById = reviewerId;
    this.props.reviewedAt = new Date();
    this.props.rejectionReason = null;
    this.props.updatedAt = new Date();
  }

  reject(reviewerId: string, reason: string): void {
    if (this.props.status !== "PENDING") {
      throw new CredentialAlreadyReviewedError();
    }
    this.props.status = "REJECTED";
    this.props.reviewedById = reviewerId;
    this.props.reviewedAt = new Date();
    this.props.rejectionReason = reason;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    if (this.props.status === "APPROVED") {
      throw new CannotDeleteApprovedCredentialError();
    }
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toJSON(): Readonly<StaffCredentialProps> {
    return { ...this.props };
  }

  toProps(): Readonly<StaffCredentialProps> {
    return this.props;
  }
}
