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

  softDelete(): void {
    this.props.deletedAt = new Date();
  }

  toProps(): Readonly<DiagnosesProps> {
    return this.props;
  }
}
