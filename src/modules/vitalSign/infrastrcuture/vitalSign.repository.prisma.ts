import { db } from "../../../shared/kernel/prisma";
import { VitalSign, VitalSignProps } from "../domain/vitalSign.entity";
import { VitalSignRepository } from "../domain/vitalSign.repository";
import { Prisma } from "../../../generated/prisma/client";
import { paginate, PaginatedResult } from "../../../shared/pagination";

export class PrismaVitalSignRepository implements VitalSignRepository {
  async create(vitalSign: VitalSign): Promise<VitalSign> {
    const props = vitalSign.toProps();
    const row = await db().vitalSign.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        encounterId: props.encounterId,
        patientId: props.patientId,
        temperature:
          props.temperature !== null
            ? new Prisma.Decimal(props.temperature)
            : null,
        pulse: props.pulse,
        respiration: props.respiration,
        systolic: props.systolic,
        diastolic: props.diastolic,
        spo2: props.spo2,
        weightKg:
          props.weightKg !== null ? new Prisma.Decimal(props.weightKg) : null,
        heightCm:
          props.heightCm !== null ? new Prisma.Decimal(props.heightCm) : null,
        bmi:
          props.bmi !== null
            ? new Prisma.Decimal(Math.min(999.99, Math.max(0, props.bmi)))
            : null,
        recordedAt: props.recordedAt,
      },
    });
    return this.toDomain(row);
  }

  async findByEncounterId(
    encounterId: string,
    tenantId: string,
  ): Promise<VitalSign[]> {
    const rows = await db().vitalSign.findMany({
      where: { encounterId, tenantId, deletedAt: null },
      orderBy: { recordedAt: "desc" },
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findAllVital(
    where: Prisma.VitalSignWhereInput,
    include: Prisma.VitalSignInclude,
  ): Promise<any[]> {
    const rows = await db().vitalSign.findMany({
      where,
      include,
      orderBy: {
        recordedAt: "desc",
      },
    });
    return rows.length
      ? rows.map((item) => ({
          ...this.toDomain(item).toProps(),
          patient: (item as any).patient,
          encounter: (item as any).encounter,
        }))
      : [];
  }
  async getPaginatedVitals(
    page: number,
    limit: number,
    where: Prisma.VitalSignWhereInput,
    include: Prisma.VitalSignInclude,
  ): Promise<PaginatedResult<any>> {
    return paginate("vitalSign", {
      page,
      limit,
      where,
      include,
      orderBy: {
        recordedAt: "desc",
      },
    });
  }

  async findByPatientId(
    patientId: string,
    tenantId: string,
    limit = 50,
  ): Promise<VitalSign[]> {
    const rows = await db().vitalSign.findMany({
      where: { patientId, tenantId, deletedAt: null },
      orderBy: { recordedAt: "desc" },
      take: limit,
    });
    return rows.map((row) => this.toDomain(row));
  }

  private toDomain(row: any): VitalSign {
    const props: VitalSignProps = {
      id: row.id,
      tenantId: row.tenantId,
      encounterId: row.encounterId,
      patientId: row.patientId,
      temperature: row.temperature ? Number(row.temperature) : null,
      pulse: row.pulse,
      respiration: row.respiration,
      systolic: row.systolic,
      diastolic: row.diastolic,
      spo2: row.spo2,
      weightKg: row.weightKg ? Number(row.weightKg) : null,
      heightCm: row.heightCm ? Number(row.heightCm) : null,
      bmi: row.bmi ? Number(row.bmi) : null,
      recordedAt: row.recordedAt,
      createdAt: row.createdAt,
      deletedAt: row.deletedAt,
    };
    return VitalSign.reconstitute(props);
  }
}
