// getEncounter.usecase.ts
import { Prisma } from "../../../generated/prisma/client";
import { EncounterRepository } from "../domain/encounter.repository";
import { VitalSignRepository } from "../../vitalSign/domain/vitalSign.repository";
import { DiagnosisRepository } from "../../diagnoses/domain/diagnoses.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";

export class GetEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private vitalSignRepo: VitalSignRepository,
    private diagnosisRepo: DiagnosisRepository,
  ) {}

  async getById(id: string, tenantId: string) {
    const encounter = await this.encounterRepo.find(id, tenantId);
    if (!encounter) throw new EncounterNotFoundError();
    return encounter;
  }

  async getForPatient(patientId: string, tenantId: string) {
    return this.encounterRepo.getPatientEncounters(patientId, tenantId);
  }

  async getAllTenantEncounters(input: {
    tenantId: string;
    page: number;
    limit: number;
    locationId?: string;
    departmentId?: string;
    clinicianId?: string;
    status?: string;
    type?: string;
  }) {
    let where: Prisma.EncounterWhereInput = { tenantId: input.tenantId };
    if (input.locationId) where.locationId = input.locationId;
    if (input.departmentId) where.departmentId = input.departmentId;
    if (input.clinicianId) where.clinicianId = input.clinicianId;
    if (input.status) where.status = input.status as any;
    if (input.type) where.type = input.type as any;
    const include: Prisma.EncounterInclude = {
      location: true,
      department: true,
      appointment: true,
      patient: true,
    };

    if (!input.page || !input.limit) {
      return this.encounterRepo.getTenantEncounters(where, include);
    }
    return this.encounterRepo.getPaginatedTenantEncounters(
      input.page,
      input.limit,
      where,
      include,
    );
  }
}
