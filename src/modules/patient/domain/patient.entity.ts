import {
  DuplicateMedicalRecordNoError,
  InvalidPatientDataError,
} from "./patient.errors";
import { v7 as uuidv7 } from "uuid";
export type Sex = "MALE" | "FEMALE" | "INTERSEX" | "UNKNOWN";
export type Gender = "MALE" | "FEMALE" | "OTHER" | "UNKNOWN";

export interface PatientProps {
  id: string;
  tenantId: string;
  medicalRecordNo: string;
  firstName: string;
  lastName: string;
  otherNames?: string | null;
  dateOfBirth?: Date | null;
  sex: Sex;
  gender: Gender;
  email?: string | null;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export class Patient {
  private constructor(private props: PatientProps) {}

  static create(input: {
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    sex?: Sex;
    gender?: Gender;
    dateOfBirth?: Date;
  }): Patient {
    if (!input.firstName.trim() || !input.lastName.trim()) {
      throw new InvalidPatientDataError("firstName and lastName are required");
    }
    if (!input.medicalRecordNo.trim()) {
      throw new InvalidPatientDataError("medicalRecordNo is required");
    }

    const now = new Date();
    return new Patient({
      id: uuidv7(),
      tenantId: input.tenantId,
      medicalRecordNo: input.medicalRecordNo,
      firstName: input.firstName,
      lastName: input.lastName,
      sex: input.sex ?? "UNKNOWN",
      gender: input.gender ?? "UNKNOWN",
      dateOfBirth: input.dateOfBirth ?? null,
      createdAt: now,
      updatedAt: now,
    });
  }

  // Used only by the infrastructure mapper — never by application code.
  static reconstitute(props: PatientProps): Patient {
    return new Patient(props);
  }

  updateContactDetails(input: { email?: string; phone?: string }): void {
    if (input.email !== undefined) this.props.email = input.email;
    if (input.phone !== undefined) this.props.phone = input.phone;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get medicalRecordNo(): string {
    return this.props.medicalRecordNo;
  }
  get fullName(): string {
    return [this.props.firstName, this.props.otherNames, this.props.lastName]
      .filter(Boolean)
      .join(" ");
  }
  toProps(): Readonly<PatientProps> {
    return this.props;
  }
}

export { DuplicateMedicalRecordNoError };
