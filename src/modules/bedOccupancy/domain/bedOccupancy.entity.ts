import { v7 as uuidv7 } from "uuid";
import { BedOccupancyStatus } from "../../../generated/prisma/enums";
import {
  InvalidBedOccupancyStatusTransitionError,
  BedOccupancyAlreadyCheckedOutError,
} from "./bedOccupancy.errors";

const ALLOWED_TRANSITIONS: Record<BedOccupancyStatus, BedOccupancyStatus[]> = {
  OCCUPIED: ["CHECKED_OUT", "TRANSFERRED", "CANCELLED"],
  CHECKED_OUT: [],
  TRANSFERRED: [],
  CANCELLED: [],
};

export interface BedOccupancyProps {
  id: string;
  tenantId: string;
  bedId: string;
  patientId: string;
  admissionId: string | null;
  encounterId: string | null;
  checkedInById: string | null;
  checkedOutById: string | null;
  checkInAt: Date;
  expectedCheckOutAt: Date | null;
  checkOutAt: Date | null;
  status: BedOccupancyStatus;
  notes: string | null;
  transferReason: string | null;
  dischargeNote: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  // Hydrated navigation objects (when included)
  bed?: {
    id: string;
    code: string;
    name?: string | null;
    bedType?: string | null;
    status: string;
    wardId?: string | null;
    ward?: {
      id: string;
      code: string;
      name: string;
      wardType?: string | null;
      locationId: string;
      location?: {
        id: string;
        name: string;
      };
    };
    roomId?: string | null;
    room?: {
      id: string;
      code: string;
      name?: string | null;
      roomType?: string | null;
      wardId: string;
      ward?: {
        id: string;
        code: string;
        name: string;
        wardType?: string | null;
        locationId: string;
        location?: {
          id: string;
          name: string;
        };
      };
    };
  } | null;
  patient?: {
    id: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    gender?: string | null;
    dateOfBirth?: Date | null;
    phone?: string | null;
  } | null;
  checkedInBy?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  checkedOutBy?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
}

export class BedOccupancy {
  private constructor(private props: BedOccupancyProps) {}

  static create(input: {
    tenantId: string;
    bedId: string;
    patientId: string;
    admissionId?: string | null | undefined;
    encounterId?: string | null | undefined;
    checkedInById?: string | null | undefined;
    checkInAt?: Date | undefined;
    expectedCheckOutAt?: Date | null | undefined;
    notes?: string | null | undefined;
  }): BedOccupancy {
    const now = new Date();
    return new BedOccupancy({
      id: uuidv7(),
      tenantId: input.tenantId,
      bedId: input.bedId,
      patientId: input.patientId,
      admissionId: input.admissionId ?? null,
      encounterId: input.encounterId ?? null,
      checkedInById: input.checkedInById ?? null,
      checkedOutById: null,
      checkInAt: input.checkInAt ? new Date(input.checkInAt) : now,
      expectedCheckOutAt: input.expectedCheckOutAt
        ? new Date(input.expectedCheckOutAt)
        : null,
      checkOutAt: null,
      status: "OCCUPIED",
      notes: input.notes ?? null,
      transferReason: null,
      dischargeNote: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      bed: null,
      patient: null,
      checkedInBy: null,
      checkedOutBy: null,
    });
  }

  static reconstitute(props: BedOccupancyProps): BedOccupancy {
    return new BedOccupancy(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get bedId(): string {
    return this.props.bedId;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  get admissionId(): string | null {
    return this.props.admissionId;
  }
  get encounterId(): string | null {
    return this.props.encounterId;
  }
  get status(): BedOccupancyStatus {
    return this.props.status;
  }
  get checkInAt(): Date {
    return this.props.checkInAt;
  }
  get checkOutAt(): Date | null {
    return this.props.checkOutAt;
  }
  get expectedCheckOutAt(): Date | null {
    return this.props.expectedCheckOutAt;
  }
  get notes(): string | null {
    return this.props.notes;
  }
  get transferReason(): string | null {
    return this.props.transferReason;
  }
  get dischargeNote(): string | null {
    return this.props.dischargeNote;
  }
  get checkedInById(): string | null {
    return this.props.checkedInById;
  }
  get checkedOutById(): string | null {
    return this.props.checkedOutById;
  }
  get bed() {
    return this.props.bed;
  }
  get patient() {
    return this.props.patient;
  }
  get checkedInBy() {
    return this.props.checkedInBy;
  }
  get checkedOutBy() {
    return this.props.checkedOutBy;
  }
  get isOccupied(): boolean {
    return this.props.status === "OCCUPIED" && !this.props.checkOutAt;
  }

  get durationHours(): number {
    const end = this.props.checkOutAt
      ? new Date(this.props.checkOutAt).getTime()
      : Date.now();
    const start = new Date(this.props.checkInAt).getTime();
    return Math.max(0, Math.round(((end - start) / (1000 * 60 * 60)) * 10) / 10);
  }

  private assertTransition(to: BedOccupancyStatus): void {
    if (!this.isOccupied) {
      throw new BedOccupancyAlreadyCheckedOutError();
    }
    const allowed = ALLOWED_TRANSITIONS[this.props.status];
    if (!allowed.includes(to)) {
      throw new InvalidBedOccupancyStatusTransitionError(this.props.status, to);
    }
  }

  checkOut(input: {
    checkedOutById?: string | null | undefined;
    dischargeNote?: string | null | undefined;
    checkOutAt?: Date | undefined;
  }): void {
    this.assertTransition("CHECKED_OUT");
    const now = input.checkOutAt ? new Date(input.checkOutAt) : new Date();
    this.props.status = "CHECKED_OUT";
    this.props.checkOutAt = now;
    if (input.checkedOutById !== undefined) {
      this.props.checkedOutById = input.checkedOutById;
    }
    if (input.dischargeNote !== undefined) {
      this.props.dischargeNote = input.dischargeNote;
    }
    this.props.updatedAt = new Date();
  }

  transfer(input: {
    transferredById?: string | null | undefined;
    reason?: string | null | undefined;
    transferredAt?: Date | undefined;
  }): void {
    this.assertTransition("TRANSFERRED");
    const now = input.transferredAt ? new Date(input.transferredAt) : new Date();
    this.props.status = "TRANSFERRED";
    this.props.checkOutAt = now;
    if (input.transferredById !== undefined) {
      this.props.checkedOutById = input.transferredById;
    }
    if (input.reason !== undefined) {
      this.props.transferReason = input.reason;
    }
    this.props.updatedAt = new Date();
  }

  cancel(input: {
    cancelledById?: string | null | undefined;
    reason?: string | null | undefined;
  }): void {
    this.assertTransition("CANCELLED");
    this.props.status = "CANCELLED";
    this.props.checkOutAt = new Date();
    if (input.cancelledById !== undefined) {
      this.props.checkedOutById = input.cancelledById;
    }
    if (input.reason !== undefined) {
      this.props.notes = input.reason;
    }
    this.props.updatedAt = new Date();
  }

  updateDetails(input: {
    expectedCheckOutAt?: Date | null | undefined;
    notes?: string | null | undefined;
  }): void {
    if (input.expectedCheckOutAt !== undefined) {
      this.props.expectedCheckOutAt = input.expectedCheckOutAt
        ? new Date(input.expectedCheckOutAt)
        : null;
    }
    if (input.notes !== undefined) {
      this.props.notes = input.notes;
    }
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<BedOccupancyProps> {
    return this.props;
  }
}
