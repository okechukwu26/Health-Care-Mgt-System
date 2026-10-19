import { VitalSign } from "./../../../generated/prisma/client";
import { v7 as uuidv7 } from "uuid";
import { EncounterAlreadyClosedError } from "./encounter.errors";
import {
  EncounterStatus,
  EncounterType,
} from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { PatientProps } from "../../patient/domain/patient.entity";
import { AppointmentProps } from "../../appointment/domain/appointment.entity";
import { VitalSignProps } from "../../vitalSign/domain/vitalSign.entity";
import { DiagnosesProps } from "../../diagnoses/domain/diagnoses.entity";

export interface EncounterProps {
  id: string;
  tenantId: string;
  patientId: string;
  appointmentId: string | null;
  locationId?: string;
  departmentId?: string | null;
  clinicianId?: string;
  type: EncounterType;
  status: EncounterStatus;
  chiefComplaint?: string | null;
  history: string | null;
  examinationNotes: string | null;
  assessment: string | null;
  plan: string | null;
  followUpDate: Date | null;
  startedAt: Date;
  endedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  location: LocationProps | null;
  department: departmentProps | null;
  patient: PatientProps | null;
  appointment: AppointmentProps | null;
  vitalSigns: VitalSignProps | null;
  diagnoses: DiagnosesProps | null;
  clinician?: any | null;
}

export class Encounter {
  private constructor(private props: EncounterProps) { }

  static create(input: {
    tenantId: string;
    patientId: string;
    appointmentId?: string | undefined;
    locationId: string | undefined;
    departmentId?: string | undefined;
    clinicianId?: string | undefined;
    type?: EncounterType | undefined;
    chiefComplaint?: string | undefined;
  }): Encounter {
    const now = new Date();
    return new Encounter({
      id: uuidv7(),
      tenantId: input.tenantId,
      patientId: input.patientId,
      appointmentId: input.appointmentId ?? null,
      ...(input.locationId && {
        locationId: input.locationId,
      }),

      ...(input.departmentId && {
        departmentId: input.departmentId ?? null,
      }),
      ...(input.clinicianId && {
        clinicianId: input.clinicianId ?? null,
      }),
      type: input.type ?? "OUTPATIENT",
      status: "OPEN",
      ...(input.chiefComplaint && {
        chiefComplaint: input.chiefComplaint ?? null,
      }),
      history: null,
      examinationNotes: null,
      assessment: null,
      plan: null,
      followUpDate: null,
      startedAt: now,
      endedAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      appointment: null,
      department: null,
      location: null,
      patient: null,
      vitalSigns: null,
      diagnoses: null,
    });
  }

  static reconstitute(props: EncounterProps): Encounter {
    return new Encounter(props);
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
  get appointmentId(): string | null {
    return this.props.appointmentId;
  }
  get locationId(): string | undefined {
    return this.props.locationId;
  }
  get clinicianId(): string | undefined {
    return this.props.clinicianId;
  }
  get status(): EncounterStatus {
    return this.props.status;
  }
  get location(): LocationProps | null {
    return this.props.location;
  }
  get department(): departmentProps | null {
    return this.props.department;
  }
  get patient(): PatientProps | null {
    return this.props.patient;
  }
  get appointment(): AppointmentProps | null {
    return this.props.appointment;
  }
  get diagnoses(): DiagnosesProps | null {
    return this.props.diagnoses;
  }
  get vitalSigns(): VitalSignProps | null {
    return this.props.vitalSigns;
  }
  get chiefComplaint(): string | null | undefined {
    return this.props.chiefComplaint;
  }
  get history(): string | null {
    return this.props.history;
  }
  get examinationNotes(): string | null {
    return this.props.examinationNotes;
  }
  get assessment(): string | null {
    return this.props.assessment;
  }
  get plan(): string | null {
    return this.props.plan;
  }
  get followUpDate(): Date | null {
    return this.props.followUpDate;
  }
  get startedAt(): Date {
    return this.props.startedAt;
  }
  get endedAt(): Date | null {
    return this.props.endedAt;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }
  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  assertOpen(): void {
    if (this.props.status === "CLOSED") throw new EncounterAlreadyClosedError();
  }

  updateNotes(input: {
    chiefComplaint?: string;
    history?: string;
    examinationNotes?: string;
    assessment?: string;
    plan?: string;
    followUpDate?: Date;
  }): void {
    this.assertOpen();
    if (input.chiefComplaint !== undefined)
      this.props.chiefComplaint = input.chiefComplaint;
    if (input.history !== undefined) this.props.history = input.history;
    if (input.examinationNotes !== undefined)
      this.props.examinationNotes = input.examinationNotes;
    if (input.assessment !== undefined)
      this.props.assessment = input.assessment;
    if (input.plan !== undefined) this.props.plan = input.plan;
    if (input.followUpDate !== undefined)
      this.props.followUpDate = input.followUpDate;
    this.props.updatedAt = new Date();
  }

  close(): void {
    this.assertOpen();
    this.props.status = "CLOSED";
    this.props.endedAt = new Date();
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<EncounterProps> {
    return this.props;
  }

  toJSON(): EncounterProps {
    return this.props;
  }
}
