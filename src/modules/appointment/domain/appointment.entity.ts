import { v7 as uuidv7 } from "uuid";
import { InvalidAppointmentStatusTransitionError } from "./appointment.errors";
import { AppointmentStatus } from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { UserProps } from "../../auth/domain/user.entity";

// Only these forward transitions are allowed. Anything not listed here
// (e.g. COMPLETED -> CHECKED_IN) is rejected by assertTransition().
const ALLOWED_TRANSITIONS: Record<AppointmentStatus, AppointmentStatus[]> = {
  PENDING: ["CONFIRMED", "CHECKED_IN", "CANCELLED"],
  CONFIRMED: ["CHECKED_IN", "CANCELLED", "NO_SHOW"],
  CHECKED_IN: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
  NO_SHOW: [],
};

export interface AppointmentProps {
  id: string;
  tenantId: string;
  patientId: string;
  locationId: string;
  departmentId: string | null;
  clinicianId: string | null;
  status: AppointmentStatus;
  reason: string | null;
  scheduledAt: Date;
  durationMinutes: number;
  checkInAt: Date | null;
  checkOutAt: Date | null;
  notes: string | null;
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  queueNumber: number | null;
  location: LocationProps | null;
  department: departmentProps | null;
  clinician: UserProps | null;
  patient?: any;
}

export class Appointment {
  private constructor(private props: AppointmentProps) {}

  static create(input: {
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string;
    clinicianId?: string;
    reason?: string;
    scheduledAt: Date;
    durationMinutes?: number;
    notes?: string;
    metadata?: any;
  }): Appointment {
    const now = new Date();
    return new Appointment({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      locationId: input.locationId,
      departmentId: input.departmentId ?? null,
      clinicianId: input.clinicianId ?? null,
      status: "PENDING",
      queueNumber: null,
      reason: input.reason ?? null,
      scheduledAt: new Date(input.scheduledAt),
      durationMinutes: input.durationMinutes ?? 30,
      checkInAt: null,
      checkOutAt: null,
      notes: input.notes ?? null,
      metadata: input.metadata ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      location: null,
      department: null,
      clinician: null,
      patient: null,
    });
  }

  static reconstitute(props: AppointmentProps): Appointment {
    return new Appointment(props);
  }

  get queueNumber(): number | null {
    return this.props.queueNumber;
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
  get locationId(): string {
    return this.props.locationId;
  }
  get departmentId(): string | null {
    return this.props.departmentId;
  }
  get clinicianId(): string | null {
    return this.props.clinicianId;
  }
  get status(): AppointmentStatus {
    return this.props.status;
  }
  get scheduledAt(): Date {
    return this.props.scheduledAt;
  }
  get durationMinutes(): number {
    return this.props.durationMinutes;
  }
  get location(): LocationProps | null {
    return this.props.location;
  }
  get department(): departmentProps | null {
    return this.props.department;
  }
  get clinician(): UserProps | null {
    return this.props.clinician;
  }
  get patient(): any {
    return this.props.patient;
  }
  get endsAt(): Date {
    return new Date(
      this.props.scheduledAt.getTime() + this.props.durationMinutes * 60_000,
    );
  }

  private assertTransition(to: AppointmentStatus): void {
    const allowed = ALLOWED_TRANSITIONS[this.props.status];
    if (!allowed.includes(to)) {
      throw new InvalidAppointmentStatusTransitionError(this.props.status, to);
    }
  }

  confirm(): void {
    this.assertTransition("CONFIRMED");
    this.props.status = "CONFIRMED";
    this.props.updatedAt = new Date();
  }

  checkIn(queueNumber: number): void {
    this.assertTransition("CHECKED_IN");
    this.props.status = "CHECKED_IN";
    this.props.checkInAt = new Date();
    this.props.queueNumber = queueNumber;
    this.props.updatedAt = new Date();
  }

  start(): void {
    this.assertTransition("IN_PROGRESS");
    this.props.status = "IN_PROGRESS";
    this.props.updatedAt = new Date();
  }

  complete(): void {
    this.assertTransition("COMPLETED");
    this.props.status = "COMPLETED";
    this.props.checkOutAt = new Date();
    this.props.updatedAt = new Date();
  }

  cancel(reason?: string): void {
    this.assertTransition("CANCELLED");
    this.props.status = "CANCELLED";
    if (reason) this.props.notes = reason;
    this.props.updatedAt = new Date();
  }

  markNoShow(): void {
    this.assertTransition("NO_SHOW");
    this.props.status = "NO_SHOW";
    this.props.updatedAt = new Date();
  }

  reschedule(input: { scheduledAt: Date; durationMinutes?: number }): void {
    if (this.props.status !== "PENDING" && this.props.status !== "CONFIRMED") {
      throw new InvalidAppointmentStatusTransitionError(
        this.props.status,
        "PENDING",
      );
    }
    this.props.scheduledAt = input.scheduledAt;
    if (input.durationMinutes !== undefined) {
      this.props.durationMinutes = input.durationMinutes;
    }
    this.props.status = "PENDING";
    this.props.updatedAt = new Date();
  }

  updateDetails(input: {
    reason?: string;
    notes?: string;
    clinicianId?: string;
    departmentId?: string;
  }): void {
    if (input.reason !== undefined) this.props.reason = input.reason;
    if (input.notes !== undefined) this.props.notes = input.notes;
    if (input.clinicianId !== undefined)
      this.props.clinicianId = input.clinicianId;
    if (input.departmentId !== undefined)
      this.props.departmentId = input.departmentId;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<AppointmentProps> {
    return this.props;
  }

  toJSON(): AppointmentProps {
    return this.props;
  }
}
