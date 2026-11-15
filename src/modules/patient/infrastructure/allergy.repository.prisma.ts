import { db } from "../../../shared/kernel/prisma";
import { Allergy, AllergyProps } from "../domain/allergy.entity";
import { AllergyRepository } from "../domain/allergy.repository";

export class PrismaAllergyRepository implements AllergyRepository {
  async create(allergy: Allergy): Promise<Allergy> {
    const props = allergy.toProps();
    const row = await db().allergy.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        patientId: props.patientId,
        substance: props.substance,
        reaction: props.reaction,
        severity: props.severity,
        notedAt: props.notedAt,
        isActive: props.isActive,
      },
    });
    return this.toDomain(row);
  }

  async update(allergy: Allergy): Promise<Allergy> {
    const props = allergy.toProps();
    const row = await db().allergy.update({
      where: { id: props.id },
      data: {
        substance: props.substance,
        reaction: props.reaction,
        severity: props.severity,
        notedAt: props.notedAt,
        isActive: props.isActive,
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
    });
    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<Allergy | null> {
    const row = await db().allergy.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByPatientAndSubstance(
    patientId: string,
    substance: string,
    tenantId: string,
  ): Promise<Allergy | null> {
    const row = await db().allergy.findFirst({
      where: {
        tenantId,
        patientId,
        substance,
        deletedAt: null,
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<Allergy[]> {
    const rows = await db().allergy.findMany({
      where: { patientId, tenantId, isActive: true, deletedAt: null },
      orderBy: { severity: "desc" },
    });
    return rows.map((row) => this.toDomain(row));
  }

  private toDomain(row: any): Allergy {
    const props: AllergyProps = {
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId,
      substance: row.substance,
      reaction: row.reaction,
      severity: row.severity,
      notedAt: row.notedAt,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    };
    return Allergy.reconstitute(props);
  }
}
