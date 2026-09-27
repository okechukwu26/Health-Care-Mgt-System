import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  PatientTransferStatus,
  TransferUrgency,
  TransportMode,
  Prisma,
} from "../../../generated/prisma/client";

export interface PatientTransferRecord {
  id: string;
  sourceTenantId: string;
  sourceLocationId: string;
  destinationTenantId: string | null;
  destinationLocationId: string | null;
  destinationPatientId: string | null;
  tenantConnectionId: string | null;
  destinationFacility: string;
  patientId: string | null;
  patientName: string;
  mrn: string;
  gender: string | null;
  dateOfBirth: Date | null;
  bloodGroup: string | null;
  transferReason: string;
  clinicalSummary: string | null;
  transportMode: TransportMode;
  urgency: TransferUrgency;
  status: PatientTransferStatus;
  dispatchedByMembershipId: string | null;
  receivingDoctor: string | null;
  accompanyingNurse: string | null;
  dispatchedAt: Date | null;
  receivedAt: Date | null;
  completedAt: Date | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  sourceTenant?: {
    id: string;
    name: string;
    slug: string;
    phone: string | null;
    email: string | null;
  };
  destinationTenant?: {
    id: string;
    name: string;
    slug: string;
    phone: string | null;
    email: string | null;
  } | null;
  sourceLocation?: {
    id: string;
    name: string;
  };
  destinationLocation?: {
    id: string;
    name: string;
  } | null;
  patient?: {
    id: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    email: string | null;
    bloodGroup: string | null;
    genotype: string | null;
  } | null;
  destinationPatient?: {
    id: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
  } | null;
  dispatchedByMembership?: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
    };
  } | null;
}

const LOCATION_INCLUDE = {
  sourceLocation: { select: { id: true, name: true } },
  destinationLocation: { select: { id: true, name: true } },
  destinationPatient: {
    select: {
      id: true,
      medicalRecordNo: true,
      firstName: true,
      lastName: true,
    },
  },
} as const;

export class PrismaPatientTransferRepository {
  async findById(id: string): Promise<PatientTransferRecord | null> {
    return db().patientTransfer.findFirst({
      where: { id, deletedAt: null },
      include: {
        sourceTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            phone: true,
            email: true,
          },
        },
        destinationTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            phone: true,
            email: true,
          },
        },
        ...LOCATION_INCLUDE,
        patient: {
          select: {
            id: true,
            medicalRecordNo: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
            bloodGroup: true,
            genotype: true,
          },
        },
        dispatchedByMembership: {
          select: {
            user: { select: { firstName: true, lastName: true, email: true } },
          },
        },
        tenantConnection: true,
      },
    }) as unknown as Promise<PatientTransferRecord | null>;
  }

  async getPaginatedTransfers(
    tenantId: string,
    query: {
      page: number;
      limit: number;
      direction?: "sent" | "received" | "all";
      status?: PatientTransferStatus;
      urgency?: TransferUrgency;
      search?: string;
    },
  ): Promise<PaginatedResult<PatientTransferRecord[]>> {
    const { page, limit, direction = "all", status, urgency, search } = query;

    let where: Prisma.PatientTransferWhereInput = {
      deletedAt: null,
    };

    if (direction === "sent") {
      where.sourceTenantId = tenantId;
    } else if (direction === "received") {
      where.destinationTenantId = tenantId;
    } else {
      where.OR = [
        { sourceTenantId: tenantId },
        { destinationTenantId: tenantId },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (urgency) {
      where.urgency = urgency;
    }

    if (search) {
      where.AND = [
        {
          OR: [
            { patientName: { contains: search } },
            { mrn: { contains: search } },
            { destinationFacility: { contains: search } },
            { transferReason: { contains: search } },
            { receivingDoctor: { contains: search } },
          ],
        },
      ];
    }

    const include: Prisma.PatientTransferInclude = {
      sourceTenant: {
        select: { id: true, name: true, slug: true, phone: true, email: true },
      },
      destinationTenant: {
        select: { id: true, name: true, slug: true, phone: true, email: true },
      },
      ...LOCATION_INCLUDE,
      patient: {
        select: {
          id: true,
          medicalRecordNo: true,
          firstName: true,
          lastName: true,
          phone: true,
          email: true,
          bloodGroup: true,
          genotype: true,
        },
      },
      dispatchedByMembership: {
        select: {
          user: { select: { firstName: true, lastName: true, email: true } },
        },
      },
    };

    return paginate("patientTransfer", {
      page,
      limit,
      where,
      include,
      orderBy: { createdAt: "desc" },
    });
  }

  async create(data: {
    sourceTenantId: string;
    sourceLocationId: string;
    destinationTenantId?: string | null;
    tenantConnectionId?: string | null;
    destinationFacility: string;
    patientId?: string | null;
    patientName: string;
    mrn: string;
    gender?: any;
    dateOfBirth?: Date | null;
    bloodGroup?: string | null;
    transferReason: string;
    clinicalSummary?: string | null;
    transportMode?: TransportMode;
    urgency?: TransferUrgency;
    status?: PatientTransferStatus;
    dispatchedByMembershipId?: string | null;
    receivingDoctor?: string | null;
    accompanyingNurse?: string | null;
    notes?: string | null;
  }) {
    console.log({ data });
    return db().patientTransfer.create({
      data: {
        sourceTenantId: data.sourceTenantId,
        sourceLocationId: data.sourceLocationId,
        destinationTenantId: data.destinationTenantId ?? null,
        tenantConnectionId: data.tenantConnectionId ?? null,
        destinationFacility: data.destinationFacility,
        patientId: data.patientId ?? null,
        patientName: data.patientName,
        mrn: data.mrn,
        gender: data.gender ?? "UNKNOWN",
        dateOfBirth: data.dateOfBirth ?? null,
        bloodGroup: data.bloodGroup ?? null,
        transferReason: data.transferReason,
        clinicalSummary: data.clinicalSummary ?? null,
        transportMode: data.transportMode ?? "ALS_AMBULANCE",
        urgency: data.urgency ?? "HIGH",
        status: data.status ?? "PENDING",
        dispatchedByMembershipId: data.dispatchedByMembershipId ?? null,
        receivingDoctor: data.receivingDoctor ?? null,
        accompanyingNurse: data.accompanyingNurse ?? null,
        notes: data.notes ?? null,
        dispatchedAt: data.status === "IN_TRANSIT" ? new Date() : null,
      },
      include: {
        sourceTenant: { select: { id: true, name: true, slug: true } },
        destinationTenant: { select: { id: true, name: true, slug: true } },
        ...LOCATION_INCLUDE,
      },
    });
  }

  async update(id: string, data: Partial<Prisma.PatientTransferUpdateInput>) {
    return db().patientTransfer.update({
      where: { id },
      data,
      include: {
        sourceTenant: { select: { id: true, name: true, slug: true } },
        destinationTenant: { select: { id: true, name: true, slug: true } },
        ...LOCATION_INCLUDE,
      },
    });
  }

  async softDelete(id: string) {
    return db().patientTransfer.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  /**
   * Accepting a transfer needs to create the destination-tenant Patient row
   * AND update the transfer record together — wrapped in a transaction so
   * we never end up with an orphaned Patient if the transfer update fails,
   * or a transfer marked accepted with no linked patient.
   */
  async acceptWithNewPatient(
    transferId: string,
    destinationLocationId: string,
    acceptedByMembershipId: string | null | undefined,
    patientData: {
      tenantId: string;
      medicalRecordNo: string;
      firstName: string;
      lastName: string;
      gender: string;
      dateOfBirth: Date | null;
      bloodGroup: string | null;
      primaryLocationId: string;
      registeredByMembershipId?: string | null;
    },
    transferStatusUpdate: {
      status: PatientTransferStatus;
      dispatchedAt?: Date | null;
      receivedAt?: Date;
    },
  ) {
    return db().$transaction(async (tx) => {
      const patient = await tx.patient.create({
        data: {
          tenantId: patientData.tenantId,
          medicalRecordNo: patientData.medicalRecordNo,
          firstName: patientData.firstName,
          lastName: patientData.lastName,
          gender: patientData.gender as any,
          dateOfBirth: patientData.dateOfBirth,
          bloodGroup: patientData.bloodGroup,
          primaryLocationId: patientData.primaryLocationId,
          registeredByMembershipId:
            patientData.registeredByMembershipId ?? null,
        },
      });

      // The source row remains as an auditable historical record, but the
      // sending tenant must no longer be able to act on it after acceptance.
      // Scope the update to the transfer's source patient so external
      // transfers (which have no local Patient row) remain supported.
      const transfer = await tx.patientTransfer.findUniqueOrThrow({
        where: { id: transferId },
        select: { patientId: true, sourceTenantId: true },
      });
      if (transfer.patientId) {
        await tx.patient.updateMany({
          where: {
            id: transfer.patientId,
            tenantId: transfer.sourceTenantId,
            deletedAt: null,
          },
          data: { status: "TRANSFERRED_OUT" },
        });
      }

      return tx.patientTransfer.update({
        where: { id: transferId },
        data: {
          acceptedByMembershipId: acceptedByMembershipId ?? null,
          destinationLocationId,
          destinationPatientId: patient.id,
          ...transferStatusUpdate,
        },
        include: {
          sourceTenant: { select: { id: true, name: true, slug: true } },
          destinationTenant: { select: { id: true, name: true, slug: true } },
          ...LOCATION_INCLUDE,
        },
      });
    });
  }
}
