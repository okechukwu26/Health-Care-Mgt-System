import { Prisma } from "../../../generated/prisma/client";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  Prescription,
  PrescriptionProps,
  PrescriptionItemProps,
} from "../domain/prescription.entity";
import { PrescriptionRepository } from "../domain/prescription.repository";

export class PrismaPrescriptionRepository implements PrescriptionRepository {
  async create(prescription: Prescription): Promise<Prescription> {
    const props = prescription.toProps();

    const row = await db().prescription.create({
      data: {
        id: props.id,
        tenantId: props.tenantId,
        encounterId: props.encounterId,
        prescribedById: props.prescribedById,
        notes: props.notes,
        status: props.status,
        items: {
          create: props.items.map((item) => ({
            id: item.id,
            tenantId: props.tenantId,
            medicationId: item.medicationId,
            medicationName: item.medicationName,
            dosage: item.dosage,
            frequency: item.frequency,
            durationDays: item.durationDays,
            instructions: item.instructions,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return this.toDomain(row);
  }

  async update(prescription: Prescription): Promise<Prescription> {
    const props = prescription.toProps();

    const row = await db().prescription.update({
      where: { id: props.id },
      data: {
        status: props.status,
        notes: props.notes,
        updatedAt: props.updatedAt,
      },
      include: { items: true },
    });

    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<Prescription | null> {
    const row = await db().prescription.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: { items: { where: { deletedAt: null } } },
    });
    return row ? this.toDomain(row) : null;
  }

  async listByEncounter(
    where: Prisma.PrescriptionWhereInput,
    include: Prisma.PrescriptionInclude,
  ): Promise<PrescriptionProps[] | []> {
    const rows = await db().prescription.findMany({
      where,
      include,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toDomain(row).toProps());
  }
  async listPaginatedEncounter(
    page: number,
    limit: number,
    where: Prisma.PrescriptionWhereInput,
    include: Prisma.PrescriptionInclude,
  ): Promise<PaginatedResult<Prescription[] | []>> {
    return paginate("prescription", {
      page,
      limit,
      where,
      include,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  private toDomain(row: any): Prescription {
    const items: PrescriptionItemProps[] = row.items.map((item: any) => ({
      id: item.id,
      medicationId: item.medicationId,
      medicationName: item.medicationName,
      dosage: item.dosage,
      frequency: item.frequency,
      durationDays: item.durationDays,
      instructions: item.instructions,
      // Decimal(12,3) -> number at the domain boundary. Fine for typical
      // dosage quantities; if you ever need values outside float-safe
      // precision, keep this as a string/Decimal wrapper instead.
      quantity: item.quantity === null ? null : Number(item.quantity),
    }));

    const props: PrescriptionProps = {
      id: row.id,
      tenantId: row.tenantId,
      encounterId: row.encounterId,
      prescribedById: row.prescribedById,
      notes: row.notes,
      status: row.status,
      items,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    };
    return Prescription.fromPersistence(props);
  }
}
