import { EncounterStatus, Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Encounter, EncounterProps } from "../domain/encounter.entity";
import { EncounterRepository } from "../domain/encounter.repository";
import { EncounterAlreadyExistsForAppointmentError } from "../domain/encounter.errors";

export class PrismaEncounterRepository implements EncounterRepository {
  async save(encounter: Encounter): Promise<Encounter> {
    const props = encounter.toProps();
    try {
      const row = await db().encounter.upsert({
        where: { id: props.id },
        create: {
          id: props.id,
          tenantId: props.tenantId,
          patientId: props.patientId,
          appointmentId: props.appointmentId,
          locationId: props.locationId!,
          departmentId: props.departmentId!,
          clinicianId: props.clinicianId!,
          type: props.type,
          status: props.status,
          chiefComplaint: props.chiefComplaint!,
          history: props.history,
          examinationNotes: props.examinationNotes,
          assessment: props.assessment,
          plan: props.plan,
          followUpDate: props.followUpDate,
          startedAt: props.startedAt,
          endedAt: props.endedAt,
        },
        update: {
          departmentId: props.departmentId!,
          clinicianId: props.clinicianId!,
          status: props.status,
          chiefComplaint: props.chiefComplaint!,
          history: props.history,
          examinationNotes: props.examinationNotes,
          assessment: props.assessment,
          plan: props.plan,
          followUpDate: props.followUpDate,
          endedAt: props.endedAt,
          deletedAt: props.deletedAt,
          updatedAt: props.updatedAt,
        },
      });
      return this.toDomain(row);
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        throw new EncounterAlreadyExistsForAppointmentError();
      }
      throw err;
    }
  }

  async findById(id: string, tenantId: string): Promise<Encounter | null> {
    const row = await db().encounter.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }
  async find(id: string, tenantId: string): Promise<EncounterProps | null> {
    const row = await db().encounter.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        location: true,
        department: true,
        diagnoses: true,
        patient: true,
        appointment: true,
        vitalSigns: true,
      },
    });
    console.log(row);
    return row ? this.toDomain(row).toProps() : null;
  }

  async findByAppointmentId(
    appointmentId: string,
    tenantId: string,
  ): Promise<Encounter | null> {
    const row = await db().encounter.findFirst({
      where: { appointmentId, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }
  async getEcounterStats(
    tenantId: string,
    userId: string,
    status: EncounterStatus,
  ): Promise<Number> {
    return db().encounter.count({
      where: {
        tenantId,
        clinicianId: userId,
        status,
      },
    });
  }

  async getPatientEncounters(
    patientId: string,
    tenantId: string,
  ): Promise<Encounter[]> {
    const rows = await db().encounter.findMany({
      where: { patientId, tenantId, deletedAt: null },
      orderBy: { startedAt: "desc" },
    });
    return rows.map((row) => this.toDomain(row));
  }

  async getPaginatedTenantEncounters(
    page: number,
    limit: number,
    where: Prisma.EncounterWhereInput,
    include: Prisma.EncounterInclude,
  ): Promise<PaginatedResult<Encounter[] | []>> {
    return paginate("encounter", {
      page,
      limit,
      include,
      where: { ...where, deletedAt: null },
      orderBy: { startedAt: "desc" },
    });
  }
  async getTenantEncounters(
    where: Prisma.EncounterWhereInput,
    include: Prisma.EncounterInclude,
  ): Promise<EncounterProps[] | []> {
    const rows = await db().encounter.findMany({
      where,
      include,
      orderBy: {
        createdAt: "desc",
      },
    });

    return rows.length ? rows.map((row) => this.toDomain(row).toProps()) : [];
  }

  private toDomain(row: any): Encounter {
    const props: EncounterProps = {
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId,
      appointmentId: row.appointmentId,
      locationId: row.locationId,
      departmentId: row.departmentId,
      clinicianId: row.clinicianId,
      type: row.type,
      status: row.status,
      chiefComplaint: row.chiefComplaint,
      history: row.history,
      examinationNotes: row.examinationNotes,
      assessment: row.assessment,
      plan: row.plan,
      followUpDate: row.followUpDate,
      startedAt: row.startedAt,
      endedAt: row.endedAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      appointment: row.appointment,
      department: row.department,
      patient: row.patient,
      location: row.location,
      vitalSigns: row.vitalSigns,
      diagnoses: row.diagnoses,
      clinician: row.clinician,
    };
    return Encounter.reconstitute(props);
  }
}
