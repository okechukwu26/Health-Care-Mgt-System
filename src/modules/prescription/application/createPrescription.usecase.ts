import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { Prescription } from "../domain/prescription.entity";
import { PrescriptionRepository } from "../domain/prescription.repository";
import {
  EncounterNotFoundError,
  EncounterNotActiveError,
  MedicationNotFoundError,
} from "../domain/prescription.errors";
import { AuditAction, EncounterStatus } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";
import { auditService } from "../../compliance/audit.service";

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

export interface AllergyWarning {
  allergen: string;
  severity: string;
  matchedMedication: string;
}

export class CreatePrescriptionUsecase {
  constructor(private prescriptionRepo: PrescriptionRepository) {}

  async execute(input: CreatePrescriptionInput) {
    const encounter = await db().encounter.findFirst({
      where: { id: input.encounterId, tenantId: input.tenantId },
      select: { id: true, status: true, patientId: true },
    });
    if (!encounter) throw new EncounterNotFoundError();
    if (encounter.status !== EncounterStatus.OPEN) {
      throw new EncounterNotActiveError();
    }

    const medicationIds = input.items
      .map((i) => i.medicationId)
      .filter((id): id is string => Boolean(id));

    const medMap = new Map<string, { name: string; genericName: string | null }>();
    if (medicationIds.length) {
      const found = await db().medication.findMany({
        where: { id: { in: medicationIds }, tenantId: input.tenantId },
        select: { id: true, name: true, genericName: true },
      });
      for (const m of found) {
        medMap.set(m.id, { name: m.name, genericName: m.genericName });
      }
      const missing = medicationIds.filter((id) => !medMap.has(id));
      if (missing.length) throw new MedicationNotFoundError(missing[0]!);
    }

    // Cross-check prescribed drugs against recorded patient allergies
    const allergies = await db().allergy.findMany({
      where: {
        tenantId: input.tenantId,
        patientId: encounter.patientId,
        isActive: true,
        deletedAt: null,
      },
      select: { substance: true, severity: true },
    });

    const allergyWarnings: AllergyWarning[] = [];
    if (allergies.length > 0) {
      for (const item of input.items) {
        const medInfo = item.medicationId ? medMap.get(item.medicationId) : undefined;
        const candidateNames = [
          item.medicationName,
          medInfo?.name,
          medInfo?.genericName,
        ]
          .filter((n): n is string => Boolean(n))
          .map((n) => n.toLowerCase());

        for (const allergy of allergies) {
          const allergenLower = allergy.substance.toLowerCase();
          if (
            candidateNames.some(
              (c) => c.includes(allergenLower) || allergenLower.includes(c),
            )
          ) {
            allergyWarnings.push({
              allergen: allergy.substance,
              severity: allergy.severity,
              matchedMedication:
                item.medicationName || medInfo?.name || "Unknown medication",
            });
          }
        }
      }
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

    const created = await runInTransaction(async () => {
      const saved = await this.prescriptionRepo.create(prescription);
      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.prescribedById,
        action: AuditAction.CREATE,
        entityType: "Prescription",
        entityId: saved.id,
        summary: `Prescription created for encounter ${input.encounterId}${
          allergyWarnings.length > 0
            ? ` (${allergyWarnings.length} allergy warning(s))`
            : ""
        }`,
      });
      return saved;
    });

    if (allergyWarnings.length > 0) {
      return Object.assign(created, { allergyWarnings });
    }
    return created;
  }
}
