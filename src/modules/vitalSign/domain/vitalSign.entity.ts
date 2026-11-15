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
    temperature?: number | undefined;
    pulse?: number | undefined;
    respiration?: number | undefined;
    systolic?: number | undefined;
    diastolic?: number | undefined;
    spo2?: number | undefined;
    weightKg?: number | undefined;
    heightCm?: number | undefined;
    recordedAt?: Date | undefined;
  }): VitalSign {
    const now = new Date();
    // BMI computed and persisted at write time, matching the schema
    // (bmi is a stored column db.Decimal(5, 2), maximum value 999.99).
    let bmi: number | null = null;
    if (input.weightKg && input.heightCm && input.heightCm > 0) {
      const heightM = input.heightCm / 100;
      const rawBmi = input.weightKg / (heightM * heightM);
      if (Number.isFinite(rawBmi) && rawBmi > 0) {
        bmi = rawBmi > 999.99 ? 999.99 : Number(rawBmi.toFixed(2));
      }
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
  get patientId(): string {
    return this.props.patientId;
  }
  get temperature(): number | null {
    return this.props.temperature;
  }
  get pulse(): number | null {
    return this.props.pulse;
  }
  get respiration(): number | null {
    return this.props.respiration;
  }
  get systolic(): number | null {
    return this.props.systolic;
  }
  get diastolic(): number | null {
    return this.props.diastolic;
  }
  get spo2(): number | null {
    return this.props.spo2;
  }
  get weightKg(): number | null {
    return this.props.weightKg;
  }
  get heightCm(): number | null {
    return this.props.heightCm;
  }
  get bmi(): number | null {
    return this.props.bmi;
  }
  get recordedAt(): Date {
    return this.props.recordedAt;
  }

  toProps(): Readonly<VitalSignProps> {
    return this.props;
  }

  toJSON(): VitalSignProps {
    return this.props;
  }
}
