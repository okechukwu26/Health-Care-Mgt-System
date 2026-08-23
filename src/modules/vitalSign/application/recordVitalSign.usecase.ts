import { VitalSignRepository } from "../domain/vitalSign.repository";
import { VitalSign } from "../domain/vitalSign.entity";
import { EncounterRepository } from "../../encounter/domain/encounter.repository";
import { EncounterNotFoundError } from "../../encounter/domain/encounter.errors";
import { Prisma } from "../../../generated/prisma/client";

export class RecordVitalSignUsecase {
  constructor(
    private vitalSignRepo: VitalSignRepository,
    private encounterRepo: EncounterRepository,
  ) {}

  async execute(input: {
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
  }): Promise<VitalSign> {
    const encounter = await this.encounterRepo.findById(
      input.encounterId,
      input.tenantId,
    );
    if (!encounter) throw new EncounterNotFoundError();
    encounter.assertOpen();

    const vitalSign = VitalSign.create({
      ...input,
      patientId: encounter.patientId,
    });
    console.log({ vitalSign });
    return this.vitalSignRepo.create(vitalSign);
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
