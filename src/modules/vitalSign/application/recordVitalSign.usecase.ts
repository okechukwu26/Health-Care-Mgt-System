import { VitalSignRepository } from "../domain/vitalSign.repository";
import { VitalSign } from "../domain/vitalSign.entity";
import { EncounterRepository } from "../../encounter/domain/encounter.repository";
import { Encounter } from "../../encounter/domain/encounter.entity";
import { EncounterNotFoundError } from "../../encounter/domain/encounter.errors";
import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";

export class RecordVitalSignUsecase {
  constructor(
    private vitalSignRepo: VitalSignRepository,
    private encounterRepo: EncounterRepository,
  ) {}

  async execute(input: {
    tenantId: string;
    encounterId?: string | undefined;
    patientId?: string | undefined;
    temperature?: number | undefined;
    pulse?: number | undefined;
    respiration?: number | undefined;
    systolic?: number | undefined;
    diastolic?: number | undefined;
    spo2?: number | undefined;
    weightKg?: number | undefined;
    heightCm?: number | undefined;
  }): Promise<VitalSign> {
    let encounterId = input.encounterId;
    let encounter =
      encounterId && encounterId !== "new"
        ? await this.encounterRepo.findById(encounterId, input.tenantId)
        : null;

    if (!encounter) {
      const targetPatientId =
        input.patientId || (encounterId !== "new" ? encounterId : undefined);
      if (targetPatientId) {
        const patientEncounters = await this.encounterRepo.getPatientEncounters(
          targetPatientId,
          input.tenantId,
        );
        encounter = patientEncounters.find((e) => e.status === "OPEN") || null;

        if (!encounter) {
          const location = await db().location.findFirst({
            where: { tenantId: input.tenantId, deletedAt: null },
          });
          if (location) {
            const newEncounter = Encounter.create({
              tenantId: input.tenantId,
              patientId: targetPatientId,
              locationId: location.id,
              type: "OUTPATIENT",
              chiefComplaint: "Triage & Vitals Intake",
            });
            encounter = await this.encounterRepo.save(newEncounter);
          }
        }
      }
    }

    if (!encounter) throw new EncounterNotFoundError();
    encounter.assertOpen();

    const vitalSign = VitalSign.create({
      ...input,
      encounterId: encounter.id,
      patientId: encounter.patientId,
    });

    return this.vitalSignRepo.create(vitalSign);
  }

  async getTenantVitals(input: {
    tenantId: string;
    page?: number | undefined;
    limit?: number | undefined;
  }) {
    const { tenantId, page, limit } = input;
    const where: Prisma.VitalSignWhereInput = {
      tenantId,
      deletedAt: null,
    };
    const include: Prisma.VitalSignInclude = {
      patient: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          medicalRecordNo: true,
          gender: true,
          dateOfBirth: true,
          phone: true,
        },
      },
      encounter: {
        select: {
          id: true,
          type: true,
          status: true,
          chiefComplaint: true,
          location: true,
        },
      },
    };

    if (!page || !limit) {
      return this.vitalSignRepo.findAllVital(where, include);
    }
    return this.vitalSignRepo.getPaginatedVitals(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }

  async getPatientVitals(input: {
    patientId: string;
    tenantId: string;
    page: number;
    limit: number;
  }) {
    const { patientId, tenantId, page, limit } = input;
    let where: Prisma.VitalSignWhereInput = {
      patientId,
      tenantId,
      deletedAt: null,
    };
    const include: Prisma.VitalSignInclude = {};

    if (!page || !limit) {
      return this.vitalSignRepo.findAllVital(where, include);
    }
    return this.vitalSignRepo.getPaginatedVitals(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }
}
