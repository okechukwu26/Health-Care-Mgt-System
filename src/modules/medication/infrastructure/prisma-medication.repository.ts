import { db } from "../../../shared/kernel/prisma";
import { Medication, MedicationProps } from "../domain/medication.entity";
import {
  MedicationRepository,
  ListMedicationsOptions,
} from "../domain/medication.repository";

export class PrismaMedicationRepository implements MedicationRepository {
  async create(medication: Medication): Promise<Medication> {
    const props = medication.toProps();
    const row = await db().medication.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        code: props.code,
        name: props.name,
        genericName: props.genericName,
        form: props.form as any, // MedicationForm enum if you converted `form`; string otherwise
        strength: props.strength,
        unit: props.unit,
        controlledSubstance: props.controlledSubstance,
        interactionTags: props.interactionTags,
        isActive: props.isActive,
        inventoryItemId: props.inventoryItemId,
      },
    });
    return this.toDomain(row);
  }

  async update(medication: Medication): Promise<Medication> {
    const props = medication.toProps();
    const row = await db().medication.update({
      where: { id: props.id },
      data: {
        name: props.name,
        genericName: props.genericName,
        form: props.form as any,
        strength: props.strength,
        unit: props.unit,
        controlledSubstance: props.controlledSubstance,
        interactionTags: props.interactionTags,
        isActive: props.isActive,
        inventoryItemId: props.inventoryItemId,
        updatedAt: props.updatedAt,
      },
    });
    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<Medication | null> {
    const row = await db().medication.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByCode(code: string, tenantId: string): Promise<Medication | null> {
    const row = await db().medication.findFirst({
      where: { code, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async list(
    tenantId: string,
    options?: ListMedicationsOptions,
  ): Promise<Medication[]> {
    const rows = await db().medication.findMany({
      where: {
        tenantId,
        deletedAt: null,
        ...(options?.isActive !== undefined
          ? { isActive: options.isActive }
          : {}),
        ...(options?.search
          ? {
              OR: [
                { name: { contains: options.search, mode: "insensitive" } },
                {
                  genericName: {
                    contains: options.search,
                    mode: "insensitive",
                  },
                },
                { code: { contains: options.search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { name: "asc" },
      ...(options?.page && options?.limit
        ? { skip: (options.page - 1) * options.limit, take: options.limit }
        : {}),
    });
    return rows.map((row) => this.toDomain(row));
  }

  private toDomain(row: any): Medication {
    const props: MedicationProps = {
      id: row.id,
      tenantId: row.tenantId,
      code: row.code,
      name: row.name,
      genericName: row.genericName,
      form: row.form,
      strength: row.strength,
      unit: row.unit,
      controlledSubstance: row.controlledSubstance,
      interactionTags: (row.interactionTags as string[]) ?? [],
      isActive: row.isActive,
      inventoryItemId: row.inventoryItemId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    };
    return Medication.fromPersistence(props);
  }
}
