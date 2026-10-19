import { v7 as uuidv7 } from "uuid";
import { DiagnosesType } from "../../../generated/prisma/enums";

export interface DiagnosesProps {
  id: string;
  tenantId: string;
  encounterId: string;
  patientId: string;
  code: string | null;
  name: string;
  notes: string | null;
  isPrimary: boolean;
  type: DiagnosesType;
  diagnosedAt: Date;
  createdAt: Date;
  deletedAt: Date | null;
}

export class Diagnoses {
  private constructor(private props: DiagnosesProps) {}

  static create(input: {
    tenantId: string;
    encounterId: string;
    patientId: string;
    code?: string;
    name: string;
    notes?: string;
    isPrimary?: boolean;
    type?: DiagnosesType;
    diagnosedAt?: Date;
  }): Diagnoses {
    const now = new Date();
    return new Diagnoses({
      id: uuidv7(),
      tenantId: input.tenantId,
      encounterId: input.encounterId,
      patientId: input.patientId,
      code: input.code ?? null,
      name: input.name,
      notes: input.notes ?? null,
      isPrimary: input.isPrimary ?? false,
      type: input.type ?? "PROVISIONAL",
      diagnosedAt: input.diagnosedAt ?? now,
      createdAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: DiagnosesProps): Diagnoses {
    return new Diagnoses(props);
  }

  get id(): string {
    return this.props.id;
  }
  get encounterId(): string {
    return this.props.encounterId;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  get code(): string | null {
    return this.props.code;
  }
  get name(): string {
    return this.props.name;
  }
  get notes(): string | null {
    return this.props.notes;
  }
  get isPrimary(): boolean {
    return this.props.isPrimary;
  }
  get type(): DiagnosesType {
    return this.props.type;
  }
  get diagnosedAt(): Date {
    return this.props.diagnosedAt;
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
  }

  toProps(): Readonly<DiagnosesProps> {
    return this.props;
  }

  toJSON(): DiagnosesProps {
    return this.props;
  }
}
