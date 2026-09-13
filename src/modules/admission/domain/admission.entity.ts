import { v7 as uuidv7 } from "uuid";
import { AdmissionStatus } from "../../../generated/prisma/enums";
import {
  InvalidAdmissionStatusTransitionError,
  AdmissionAlreadyDischargedError,
} from "./admission.errors";

const ALLOWED_ADMISSION_TRANSITIONS: Record<
  AdmissionStatus,
  AdmissionStatus[]
> = {
  ADMITTED: ["DISCHARGED", "TRANSFERRED"],
  TRANSFERRED: ["ADMITTED", "DISCHARGED"],
  DISCHARGED: [],
};

export interface AdmissionProps {
  id: string;
  tenantId: string;
  patientId: string;
  encounterId: string;
  bedId: string;
  admittedById: string | null;
  dischargedById: string | null;
  status: AdmissionStatus;
  admissionReason: string | null;
  admittedAt: Date;
  expectedDischargeAt: Date | null;
  dischargedAt: Date | null;
  dischargeSummary: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  patient?: any;
  encounter?: any;
  bed?: any;
  admittedBy?: any;
  dischargedBy?: any;
}

export class Admission {
  private constructor(private props: AdmissionProps) {}

  static create(input: {
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null | undefined;
    admissionReason?: string | null | undefined;
    admittedAt?: Date | undefined;
    expectedDischargeAt?: Date | null | undefined;
  }): Admission {
    const now = new Date();
    return new Admission({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      encounterId: input.encounterId,
      bedId: input.bedId,
      admittedById: input.admittedById ?? null,
      dischargedById: null,
      status: "ADMITTED",
      admissionReason: input.admissionReason ?? null,
      admittedAt: input.admittedAt ? new Date(input.admittedAt) : now,
      expectedDischargeAt: input.expectedDischargeAt
        ? new Date(input.expectedDischargeAt)
        : null,
      dischargedAt: null,
      dischargeSummary: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: AdmissionProps): Admission {
    return new Admission(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  get encounterId(): string {
    return this.props.encounterId;
  }
  get bedId(): string {
    return this.props.bedId;
  }
  get status(): AdmissionStatus {
    return this.props.status;
  }
  get admittedAt(): Date {
    return this.props.admittedAt;
  }
  get dischargedAt(): Date | null {
    return this.props.dischargedAt;
  }
  get expectedDischargeAt(): Date | null {
    return this.props.expectedDischargeAt;
  }
  get admissionReason(): string | null {
    return this.props.admissionReason;
  }
  get dischargeSummary(): string | null {
    return this.props.dischargeSummary;
  }
  get isAdmitted(): boolean {
    return this.props.status === "ADMITTED" && !this.props.dischargedAt;
  }

  get lengthOfStayDays(): number {
    const end = this.props.dischargedAt
      ? new Date(this.props.dischargedAt).getTime()
      : Date.now();
    const start = new Date(this.props.admittedAt).getTime();
    return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  }

  private assertTransition(to: AdmissionStatus): void {
    if (this.props.status === "DISCHARGED") {
      throw new AdmissionAlreadyDischargedError();
    }
    const allowed = ALLOWED_ADMISSION_TRANSITIONS[this.props.status];
    if (!allowed.includes(to)) {
      throw new InvalidAdmissionStatusTransitionError(this.props.status, to);
    }
  }

  discharge(input: {
    dischargedById?: string | null | undefined;
    dischargedAt?: Date | undefined;
    dischargeSummary?: string | null | undefined;
  }): void {
    this.assertTransition("DISCHARGED");
    const now = input.dischargedAt ? new Date(input.dischargedAt) : new Date();
    this.props.status = "DISCHARGED";
    this.props.dischargedAt = now;
    if (input.dischargedById !== undefined) {
      this.props.dischargedById = input.dischargedById;
    }
    if (input.dischargeSummary !== undefined) {
      this.props.dischargeSummary = input.dischargeSummary;
    }
    this.props.updatedAt = new Date();
  }

  transferBed(input: {
    newBedId: string;
  }): void {
    this.props.bedId = input.newBedId;
    this.props.updatedAt = new Date();
  }

  updateDetails(input: {
    admissionReason?: string | null | undefined;
    expectedDischargeAt?: Date | null | undefined;
  }): void {
    if (input.admissionReason !== undefined) {
      this.props.admissionReason = input.admissionReason;
    }
    if (input.expectedDischargeAt !== undefined) {
      this.props.expectedDischargeAt = input.expectedDischargeAt
        ? new Date(input.expectedDischargeAt)
        : null;
    }
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<AdmissionProps> {
    return this.props;
  }
}
