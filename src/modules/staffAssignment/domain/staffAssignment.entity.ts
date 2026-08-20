import { v7 as uuidv7 } from "uuid";
import {
  AssignmentAlreadyEndedError,
  InvalidAssignmentDateRangeError,
} from "./staffAssignment.errors";

export interface StaffAssignmentProps {
  id: string;
  tenantId: string;
  staffProfileId: string;
  locationId: string;
  departmentId: string | null;
  isPrimary: boolean;
  isActive: boolean;
  startDate: Date;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class StaffAssignment {
  private constructor(private props: StaffAssignmentProps) {}

  static create(input: {
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string;
    isPrimary?: boolean;
    startDate?: Date;
  }): StaffAssignment {
    const now = new Date();
    return new StaffAssignment({
      id: uuidv7(),
      tenantId: input.tenantId,
      staffProfileId: input.staffProfileId,
      locationId: input.locationId,
      departmentId: input.departmentId ?? null,
      isPrimary: input.isPrimary ?? false,
      isActive: true,
      startDate: input.startDate ?? now,
      endDate: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: StaffAssignmentProps): StaffAssignment {
    return new StaffAssignment(props);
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
  get locationId(): string {
    return this.props.locationId;
  }
  get departmentId(): string | null {
    return this.props.departmentId;
  }
  get isPrimary(): boolean {
    return this.props.isPrimary;
  }
  get isActive(): boolean {
    return this.props.isActive;
  }
  get startDate(): Date {
    return this.props.startDate;
  }
  get endDate(): Date | null {
    return this.props.endDate;
  }

  makePrimary(): void {
    this.props.isPrimary = true;
    this.props.updatedAt = new Date();
  }

  makeSecondary(): void {
    this.props.isPrimary = false;
    this.props.updatedAt = new Date();
  }

  end(endDate: Date = new Date()): void {
    if (!this.props.isActive || this.props.endDate) {
      throw new AssignmentAlreadyEndedError();
    }
    if (endDate < this.props.startDate) {
      throw new InvalidAssignmentDateRangeError();
    }
    this.props.isActive = false;
    this.props.endDate = endDate;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<StaffAssignmentProps> {
    return this.props;
  }
}
