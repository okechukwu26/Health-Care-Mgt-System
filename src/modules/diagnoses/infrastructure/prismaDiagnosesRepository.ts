import {
  DiagnosesWhereInput,
  DiagnosesInclude,
} from "../../../generated/prisma/models";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Diagnoses, DiagnosesProps } from "../domain/diagnoses.entity";
import { DiagnosesRepository } from "../domain/diagnoses.repository";

export class PrismaDiagnosesRepository implements DiagnosesRepository {
  async create(diagnoses: Diagnoses): Promise<Diagnoses> {
    const props = diagnoses.toProps();
    const row = await db().diagnoses.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        encounterId: props.encounterId,
        patientId: props.patientId,
        code: props.code,
        name: props.name,
        notes: props.notes,
        isPrimary: props.isPrimary,
        type: props.type,
        diagnosedAt: props.diagnosedAt,
      },
    });
    return this.toDomain(row);
  }
  async findAllDiagnoses(
    where: DiagnosesWhereInput,
    include: DiagnosesInclude,
  ): Promise<DiagnosesProps[] | []> {
    const rows = await db().diagnoses.findMany({
      where,
      include,
      orderBy: {
        createdAt: "desc",
      },
    });

    return rows.length ? rows.map((item) => this.toDomain(item).toProps()) : [];
  }
  async getPaginatedDiagnoses(
    page: number,
    limit: number,
    where: DiagnosesWhereInput,
    include: DiagnosesInclude,
  ): Promise<PaginatedResult<Diagnoses[] | []>> {
    return paginate("diagnoses", {
      page,
      limit,
      where,
      include,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findByEncounterId(
    encounterId: string,
    tenantId: string,
  ): Promise<Diagnoses[]> {
    const rows = await db().diagnoses.findMany({
      where: { encounterId, tenantId, deletedAt: null },
      orderBy: [{ isPrimary: "desc" }, { diagnosedAt: "desc" }],
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<Diagnoses[]> {
    const rows = await db().diagnoses.findMany({
      where: { patientId, tenantId, deletedAt: null },
      orderBy: { diagnosedAt: "desc" },
    });
    return rows.map((row) => this.toDomain(row));
  }

  async unsetPrimaryForEncounter(
    encounterId: string,
    excludeDiagnosesId?: string,
  ): Promise<void> {
    await db().diagnoses.updateMany({
      where: {
        encounterId,
        isPrimary: true,
        deletedAt: null,
        ...(excludeDiagnosesId && { id: { not: excludeDiagnosesId } }),
      },
      data: { isPrimary: false },
    });
  }

  private toDomain(row: any): Diagnoses {
    const props: DiagnosesProps = {
      id: row.id,
      tenantId: row.tenantId,
      encounterId: row.encounterId,
      patientId: row.patientId,
      code: row.code,
      name: row.name,
      notes: row.notes,
      isPrimary: row.isPrimary,
      type: row.type,
      diagnosedAt: row.diagnosedAt,
      createdAt: row.createdAt,
      deletedAt: row.deletedAt,
    };
    return Diagnoses.reconstitute(props);
  }
}
