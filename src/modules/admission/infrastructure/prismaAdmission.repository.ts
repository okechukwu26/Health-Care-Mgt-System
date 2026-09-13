import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Admission, AdmissionProps } from "../domain/admission.entity";
import {
  IAdmissionRepository,
  AdmissionFilters,
} from "../domain/admission.repository";
import { v7 as uuidv7 } from "uuid";

export class PrismaAdmissionRepository implements IAdmissionRepository {
  private toDomain(row: any): Admission {
    return Admission.reconstitute({
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId,
      encounterId: row.encounterId,
      bedId: row.bedId,
      admittedById: row.admittedById ?? null,
      dischargedById: row.dischargedById ?? null,
      status: row.status,
      admissionReason: row.admissionReason ?? null,
      admittedAt: row.admittedAt,
      expectedDischargeAt: row.expectedDischargeAt ?? null,
      dischargedAt: row.dischargedAt ?? null,
      dischargeSummary: row.dischargeSummary ?? null,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt ?? null,
      patient: row.patient ?? null,
      encounter: row.encounter ?? null,
      bed: row.bed ?? null,
      admittedBy: row.admittedBy ?? null,
      dischargedBy: row.dischargedBy ?? null,
    });
  }

  private defaultIncludes() {
    return {
      patient: {
        select: {
          id: true,
          medicalRecordNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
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
          startedAt: true,
          chiefComplaint: true,
        },
      },
      bed: {
        include: {
          room: {
            include: {
              ward: {
                include: {
                  location: {
                    select: { id: true, name: true },
                  },
                },
              },
            },
          },
        },
      },
      admittedBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      dischargedBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    };
  }

  async save(admission: Admission): Promise<Admission> {
    const props = admission.toProps();
    const prisma = db();

    const row = await prisma.admission.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        patientId: props.patientId,
        encounterId: props.encounterId,
        bedId: props.bedId,
        admittedById: props.admittedById,
        dischargedById: props.dischargedById,
        status: props.status,
        admissionReason: props.admissionReason,
        admittedAt: props.admittedAt,
        expectedDischargeAt: props.expectedDischargeAt,
        dischargedAt: props.dischargedAt,
        dischargeSummary: props.dischargeSummary,
      },
      update: {
        bedId: props.bedId,
        dischargedById: props.dischargedById,
        status: props.status,
        admissionReason: props.admissionReason,
        expectedDischargeAt: props.expectedDischargeAt,
        dischargedAt: props.dischargedAt,
        dischargeSummary: props.dischargeSummary,
        updatedAt: props.updatedAt,
        deletedAt: props.deletedAt,
      },
      include: this.defaultIncludes(),
    });

    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<Admission | null> {
    const prisma = db();
    const row = await prisma.admission.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findByEncounterId(
    encounterId: string,
    tenantId: string,
  ): Promise<Admission | null> {
    const prisma = db();
    const row = await prisma.admission.findFirst({
      where: { encounterId, tenantId, deletedAt: null },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<Admission | null> {
    const prisma = db();
    const row = await prisma.admission.findFirst({
      where: {
        patientId,
        tenantId,
        status: "ADMITTED",
        dischargedAt: null,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByBedId(
    bedId: string,
    tenantId: string,
  ): Promise<Admission | null> {
    const prisma = db();
    const row = await prisma.admission.findFirst({
      where: {
        bedId,
        tenantId,
        status: "ADMITTED",
        dischargedAt: null,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findAll(
    tenantId: string,
    filters: AdmissionFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<AdmissionProps>> {
    const where: any = {
      tenantId,
      deletedAt: null,
    };

    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.patientId) {
      where.patientId = filters.patientId;
    }
    if (filters.bedId) {
      where.bedId = filters.bedId;
    }
    if (filters.wardId) {
      where.bed = {
        room: {
          wardId: filters.wardId,
        },
      };
    }
    if (filters.locationId) {
      where.bed = {
        room: {
          ward: {
            locationId: filters.locationId,
          },
        },
      };
    }
    if (filters.clinicianId) {
      where.admittedById = filters.clinicianId;
    }
    if (filters.admittedFrom || filters.admittedTo) {
      where.admittedAt = {};
      if (filters.admittedFrom) {
        where.admittedAt.gte = filters.admittedFrom;
      }
      if (filters.admittedTo) {
        where.admittedAt.lte = filters.admittedTo;
      }
    }
    if (filters.search) {
      where.patient = {
        OR: [
          { firstName: { contains: filters.search } },
          { lastName: { contains: filters.search } },
          { medicalRecordNo: { contains: filters.search } },
        ],
      };
    }

    const paginated = await paginate<any>("admission", {
      where,
      include: this.defaultIncludes(),
      orderBy: { admittedAt: "desc" },
      page,
      limit,
    });

    return {
      ...paginated,
      result: paginated.result.map((r) => this.toDomain(r).toProps()),
    };
  }

  async executeAdmission(params: {
    admission: Admission;
    bedId: string;
    tenantId: string;
  }): Promise<Admission> {
    const props = params.admission.toProps();
    const prisma = db();

    const [createdAdmission] = await prisma.$transaction([
      prisma.admission.create({
        data: {
          id: props.id,
          tenantId: props.tenantId,
          patientId: props.patientId,
          encounterId: props.encounterId,
          bedId: props.bedId,
          admittedById: props.admittedById,
          status: props.status,
          admissionReason: props.admissionReason,
          admittedAt: props.admittedAt,
          expectedDischargeAt: props.expectedDischargeAt,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bedOccupancy.create({
        data: {
          id: uuidv7(),
          tenantId: props.tenantId,
          bedId: props.bedId,
          patientId: props.patientId,
          admissionId: props.id,
          encounterId: props.encounterId,
          checkedInById: props.admittedById,
          checkInAt: props.admittedAt,
          expectedCheckOutAt: props.expectedDischargeAt,
          status: "OCCUPIED",
          notes: props.admissionReason,
        },
      }),
      prisma.bed.update({
        where: { id: params.bedId, tenantId: params.tenantId },
        data: { status: "OCCUPIED" },
      }),
    ]);

    return this.toDomain(createdAdmission);
  }

  async executeDischarge(params: {
    admission: Admission;
    bedId: string;
    tenantId: string;
  }): Promise<Admission> {
    const props = params.admission.toProps();
    const prisma = db();
    const now = props.dischargedAt ?? new Date();

    const [updatedAdmission] = await prisma.$transaction([
      prisma.admission.update({
        where: { id: props.id },
        data: {
          status: "DISCHARGED",
          dischargedAt: now,
          dischargedById: props.dischargedById,
          dischargeSummary: props.dischargeSummary,
          updatedAt: props.updatedAt,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bedOccupancy.updateMany({
        where: {
          admissionId: props.id,
          status: "OCCUPIED",
        },
        data: {
          status: "CHECKED_OUT",
          checkOutAt: now,
          checkedOutById: props.dischargedById,
          dischargeNote: props.dischargeSummary,
        },
      }),
      prisma.bed.update({
        where: { id: params.bedId, tenantId: params.tenantId },
        data: { status: "AVAILABLE" },
      }),
    ]);

    return this.toDomain(updatedAdmission);
  }

  async executeTransfer(params: {
    admission: Admission;
    fromBedId: string;
    toBedId: string;
    tenantId: string;
    transferReason?: string | null | undefined;
  }): Promise<Admission> {
    const props = params.admission.toProps();
    const prisma = db();
    const now = new Date();

    const [updatedAdmission] = await prisma.$transaction([
      prisma.admission.update({
        where: { id: props.id },
        data: {
          bedId: params.toBedId,
          status: "ADMITTED",
          updatedAt: props.updatedAt,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bedOccupancy.updateMany({
        where: {
          admissionId: props.id,
          bedId: params.fromBedId,
          status: "OCCUPIED",
        },
        data: {
          status: "TRANSFERRED",
          checkOutAt: now,
          transferReason: params.transferReason ?? null,
        },
      }),
      prisma.bedOccupancy.create({
        data: {
          id: uuidv7(),
          tenantId: params.tenantId,
          bedId: params.toBedId,
          patientId: props.patientId,
          admissionId: props.id,
          encounterId: props.encounterId,
          checkInAt: now,
          status: "OCCUPIED",
          notes: params.transferReason
            ? `Transferred from bed. Reason: ${params.transferReason}`
            : null,
        },
      }),
      prisma.bed.update({
        where: { id: params.fromBedId, tenantId: params.tenantId },
        data: { status: "AVAILABLE" },
      }),
      prisma.bed.update({
        where: { id: params.toBedId, tenantId: params.tenantId },
        data: { status: "OCCUPIED" },
      }),
    ]);

    return this.toDomain(updatedAdmission);
  }

  async countActiveAdmissions(tenantId: string): Promise<number> {
    const prisma = db();
    return await prisma.admission.count({
      where: {
        tenantId,
        status: "ADMITTED",
        deletedAt: null,
      },
    });
  }
}
