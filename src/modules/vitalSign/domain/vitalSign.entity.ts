import { v7 as uuidv7 } from "uuid";

export interface VitalSignProps {
  id: string;
  tenantId: string;
  encounterId: string;
  patientId: string;
  temperature: number | null;
  pulse: number | null;
  respiration: number | null;
  systolic: number | null;
  diastolic: number | null;
  spo2: number | null;
  weightKg: number | null;
  heightCm: number | null;
  bmi: number | null;
  recordedAt: Date;
  createdAt: Date;
  deletedAt: Date | null;
}

export class VitalSign {
  private constructor(private props: VitalSignProps) {}

  static create(input: {
    tenantId: string;
    encounterId: string;
    patientId: string;
    temperature?: number;
    pulse?: number;
    respiration?: number;
    systolic?: number;
    diastolic?: number;
    spo2?: number;
    weightKg?: number;
    heightCm?: number;
    recordedAt?: Date;
  }): VitalSign {
    const now = new Date();
    // BMI computed and persisted at write time, matching the schema
    // (bmi is a stored column, not a view/getter).
    let bmi: number | null = null;
    if (input.weightKg && input.heightCm) {
      const heightM = input.heightCm / 100;
      bmi = Number((input.weightKg / (heightM * heightM)).toFixed(2));
    }

    return new VitalSign({
      id: uuidv7(),
      tenantId: input.tenantId,
      encounterId: input.encounterId,
      patientId: input.patientId,
      temperature: input.temperature ?? null,
      pulse: input.pulse ?? null,
      respiration: input.respiration ?? null,
      systolic: input.systolic ?? null,
      diastolic: input.diastolic ?? null,
      spo2: input.spo2 ?? null,
      weightKg: input.weightKg ?? null,
      heightCm: input.heightCm ?? null,
      bmi,
      recordedAt: input.recordedAt ?? now,
      createdAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: VitalSignProps): VitalSign {
    return new VitalSign(props);
  }

  get id(): string {
    return this.props.id;
  }
  get encounterId(): string {
    return this.props.encounterId;
  }

  toProps(): Readonly<VitalSignProps> {
    return this.props;
  }
}
