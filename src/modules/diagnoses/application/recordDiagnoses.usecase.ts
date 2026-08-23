import { DiagnosesRepository } from "../domain/diagnoses.repository";
import { EncounterRepository } from "../../encounter/domain/encounter.repository";
import { EncounterNotFoundError } from "../../encounter/domain/encounter.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { DiagnosesType, Prisma } from "../../../generated/prisma/client";
import { Diagnoses } from "../domain/diagnoses.entity";

export class RecordDiagnosesUsecase {
  constructor(
    private diagnosisRepo: DiagnosesRepository,
    private encounterRepo: EncounterRepository,
  ) {}

  async execute(input: {
    tenantId: string;
    encounterId: string;
    code?: string;
    name: string;
    notes?: string;
    isPrimary?: boolean;
    type?: DiagnosesType;
  }): Promise<Diagnoses> {
    const encounter = await this.encounterRepo.findById(
      input.encounterId,
      input.tenantId,
    );
    if (!encounter) throw new EncounterNotFoundError();
    encounter.assertOpen();

    const diagnosis = Diagnoses.create({
      ...input,
      patientId: encounter.patientId,
    });

    return runInTransaction(async () => {
      if (input.isPrimary) {
        await this.diagnosisRepo.unsetPrimaryForEncounter(input.encounterId);
      }
      return this.diagnosisRepo.create(diagnosis);
    });
  }
  async getPatientDiagnosis(input: {
    page: number;
    limit: number;
    tenantId: string;
    patientId: string;
  }) {
    const { page, limit, tenantId, patientId } = input;

    let where: Prisma.DiagnosesWhereInput = {
      patientId,
      tenantId,
      deletedAt: null,
    };
    const include: Prisma.DiagnosesInclude = {};
    if (!page || !limit) {
      return this.diagnosisRepo.findAllDiagnoses(where, include);
    }
    return this.diagnosisRepo.getPaginatedDiagnoses(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }
}
