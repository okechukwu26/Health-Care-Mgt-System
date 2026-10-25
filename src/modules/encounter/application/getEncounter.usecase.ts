// getEncounter.usecase.ts
import { EncounterStatus, Prisma } from "../../../generated/prisma/client";
import { EncounterRepository } from "../domain/encounter.repository";
import { VitalSignRepository } from "../../vitalSign/domain/vitalSign.repository";
import { DiagnosesRepository } from "../../diagnoses/domain/diagnoses.repository";
import { EncounterNotFoundError } from "../domain/encounter.errors";

export class GetEncounterUsecase {
  constructor(
    private encounterRepo: EncounterRepository,
    private vitalSignRepo: VitalSignRepository,
    private diagnosisRepo: DiagnosesRepository,
  ) {}

  async getById(id: string, tenantId: string) {
    const encounter = await this.encounterRepo.find(id, tenantId);
    if (!encounter) throw new EncounterNotFoundError();
    return encounter;
  }

  async getByAppointmentId(appointmentId: string, tenantId: string) {
    const encounter = await this.encounterRepo.findByAppointmentId(
      appointmentId,
      tenantId,
    );
    if (!encounter) return null;
    return this.encounterRepo.find(encounter.id, tenantId);
  }

  async getForPatient(patientId: string, tenantId: string) {
    return this.encounterRepo.getPatientEncounters(patientId, tenantId);
  }

  async getAllTenantEncounters(input: {
    tenantId: string;
    page: number;
    limit: number;
    locationId?: string | undefined;
    departmentId?: string | undefined;
    clinicianId?: string | undefined;
    status?: string | undefined;
    type?: string | undefined;
    search?: string | undefined;
  }) {
    let where: Prisma.EncounterWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
    };
    if (input.locationId) where.locationId = input.locationId;
    if (input.departmentId) where.departmentId = input.departmentId;
    if (input.clinicianId) where.clinicianId = input.clinicianId;
    if (input.status) where.status = input.status as any;
    if (input.type) where.type = input.type as any;
    if (input.search) {
      where.OR = [
        { patient: { firstName: { contains: input.search } } },
        { patient: { lastName: { contains: input.search } } },
        { patient: { medicalRecordNo: { contains: input.search } } },
        { chiefComplaint: { contains: input.search } },
      ];
    }
    const include: Prisma.EncounterInclude = {
      location: true,
      department: true,
      appointment: true,
      patient: true,
      clinician: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      vitalSigns: {
        orderBy: { recordedAt: "desc" },
      },
      diagnoses: true,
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
  async getUserEncounterStats(input: { tenantId: string; userId: string }) {
    const open = await this.encounterRepo.getEcounterStats(
      input.tenantId,
      input.userId,
      EncounterStatus.OPEN,
    );
    const closed = await this.encounterRepo.getEcounterStats(
      input.tenantId,
      input.userId,
      EncounterStatus.CLOSED,
    );
  }
}
