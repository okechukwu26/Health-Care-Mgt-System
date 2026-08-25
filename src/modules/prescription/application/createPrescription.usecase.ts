import { randomUUID } from "crypto";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { Prescription } from "../domain/prescription.entity";
import { PrescriptionRepository } from "../domain/prescription.repository";
import {
  EncounterNotFoundError,
  EncounterNotActiveError,
  MedicationNotFoundError,
} from "../domain/prescription.errors";
import { EncounterStatus } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";
export interface CreatePrescriptionItemInput {
  medicationId?: string;
  medicationName?: string; // required if medicationId omitted
  dosage?: string;
  frequency?: string;
  durationDays?: number;
  instructions?: string;
  quantity?: number;
}

export interface CreatePrescriptionInput {
  tenantId: string;
  encounterId: string;
  prescribedById: string | null;
  notes?: string;
  items: CreatePrescriptionItemInput[];
}

export class CreatePrescriptionUsecase {
  constructor(private prescriptionRepo: PrescriptionRepository) {}

  async execute(input: CreatePrescriptionInput): Promise<Prescription> {
    // ASSUMPTION: Encounter has a `status` field and "IN_PROGRESS" is its
    // active-consultation value — swap this to whatever your actual
    // Encounter status enum calls it.
    const encounter = await db().encounter.findFirst({
      where: { id: input.encounterId, tenantId: input.tenantId },
      select: { id: true, status: true },
    });
    if (!encounter) throw new EncounterNotFoundError();
    if (encounter.status !== EncounterStatus.OPEN) {
      throw new EncounterNotActiveError();
    }

    const medicationIds = input.items
      .map((i) => i.medicationId)
      .filter((id): id is string => Boolean(id));

    if (medicationIds.length) {
      const found = await db().medication.findMany({
        where: { id: { in: medicationIds }, tenantId: input.tenantId },
        select: { id: true },
      });
      const foundIds = new Set(found.map((m) => m.id));
      const missing = medicationIds.filter((id) => !foundIds.has(id));
      if (missing.length) throw new MedicationNotFoundError(missing[0]!);
    }

    const prescription = Prescription.create({
      tenantId: input.tenantId,
      encounterId: input.encounterId,
      prescribedById: input.prescribedById,
      notes: input.notes ?? null,
      items: input.items.map((item) => ({
        id: uuidv7(),
        medicationId: item.medicationId ?? null,
        medicationName: item.medicationName ?? "",
        dosage: item.dosage ?? null,
        frequency: item.frequency ?? null,
        durationDays: item.durationDays ?? null,
        instructions: item.instructions ?? null,
        quantity: item.quantity ?? null,
      })),
    });

    return runInTransaction(() => this.prescriptionRepo.create(prescription));
  }
}
