import {
  BadRequestError,
  NotFoundError,
  ForbiddenError,
} from "../../../errors";
import { PrismaPatientTransferRepository } from "../infrastructure/prismaPatientTransfer.repository";
import {
  PatientTransferStatus,
  TransferUrgency,
  TransportMode,
} from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { PatientNotFoundError } from "../../patient/domain/patient.errors";
import { generateMrn } from "../../patient/domain/mrn.generator";

export class PatientTransferUseCases {
  constructor(private repo: PrismaPatientTransferRepository) {}

  async listTransfers(
    tenantId: string,
    query: {
      page?: number;
      limit?: number;
      direction?: "sent" | "received" | "all";
      status?: PatientTransferStatus;
      urgency?: TransferUrgency;
      search?: string;
    },
  ) {
    const opts: {
      page: number;
      limit: number;
      direction: "sent" | "received" | "all";
      status?: PatientTransferStatus;
      urgency?: TransferUrgency;
      search?: string;
    } = {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
      direction: query.direction || "all",
    };
    if (query.status) opts.status = query.status;
    if (query.urgency) opts.urgency = query.urgency;
    if (query.search) opts.search = query.search;

    return this.repo.getPaginatedTransfers(tenantId, opts);
  }

  async getTransferById(id: string, tenantId: string) {
    const transfer = await this.repo.findById(id);
    if (!transfer) throw new NotFoundError("Patient transfer record not found");

    if (
      transfer.sourceTenantId !== tenantId &&
      transfer.destinationTenantId !== tenantId
    ) {
      throw new ForbiddenError(
        "You are not authorized to view this transfer record",
      );
    }

    return transfer;
  }

  async createTransfer(
    sourceTenantId: string,
    membershipId: string | undefined,
    input: {
      patientId: string;
      destinationFacility: string;
      destinationTenantId?: string;
      tenantConnectionId?: string;
      transferReason: string;
      clinicalSummary?: string;
      transportMode?: TransportMode;
      urgency?: TransferUrgency;
      receivingDoctor?: string;
      accompanyingNurse?: string;
      notes?: string;
    },
  ) {
    const patientData = await db().patient.findFirst({
      where: {
        id: input.patientId,
        tenantId: sourceTenantId,
        deletedAt: null,
      },
    });
    if (!patientData) {
      throw new PatientNotFoundError();
    }
    if (patientData.status === "TRANSFERRED_OUT") {
      throw new BadRequestError(
        "This patient has been transferred to another facility and cannot be transferred again",
      );
    }
    if (!patientData.primaryLocationId) {
      throw new BadRequestError(
        "The selected patient must have a primary location before transfer",
      );
    }

    const finalMrn = patientData.medicalRecordNo;
    const finalPatientName = `${patientData.firstName} ${patientData.lastName}`;

    // If tenantConnectionId is supplied, verify it exists and is accepted
    let finalDestinationTenantId: string | null = null;
    if (input.tenantConnectionId) {
      const conn = await db().tenantConnection.findUnique({
        where: { id: input.tenantConnectionId },
      });
      if (!conn || conn.status !== "ACCEPTED") {
        throw new BadRequestError("An accepted facility connection is required");
      }
      if (
        conn.requesterTenantId !== sourceTenantId &&
        conn.receiverTenantId !== sourceTenantId
      ) {
        throw new ForbiddenError("This facility connection does not belong to your organization");
      }
      finalDestinationTenantId =
        conn.requesterTenantId === sourceTenantId
          ? conn.receiverTenantId
          : conn.requesterTenantId;
      if (
        input.destinationTenantId &&
        input.destinationTenantId !== finalDestinationTenantId
      ) {
        throw new BadRequestError("Destination facility does not match the selected connection");
      }
    } else if (input.destinationTenantId) {
      throw new BadRequestError("A tenant destination requires an accepted facility connection");
    }

    if (
      (finalDestinationTenantId && finalDestinationTenantId === sourceTenantId) ||
      (input.destinationTenantId && input.destinationTenantId === sourceTenantId)
    ) {
      throw new BadRequestError("Cannot transfer a patient to your own facility/tenant");
    }

    const sourceTenant = await db().tenant.findUnique({
      where: { id: sourceTenantId },
      select: { id: true, name: true, slug: true },
    });

    if (
      sourceTenant &&
      (input.destinationFacility.trim().toLowerCase() === sourceTenant.name.trim().toLowerCase() ||
       input.destinationFacility.trim().toLowerCase() === sourceTenant.slug.trim().toLowerCase())
    ) {
      throw new BadRequestError("Cannot transfer a patient to your own facility");
    }

    return this.repo.create({
      sourceTenantId,
      sourceLocationId: patientData.primaryLocationId,
      destinationTenantId: finalDestinationTenantId,
      tenantConnectionId: input.tenantConnectionId ?? null,
      destinationFacility: input.destinationFacility,
      patientId: input.patientId ?? null,
      patientName: finalPatientName,
      mrn: finalMrn,
      gender: patientData?.gender || "UNKNOWN",
      dateOfBirth: patientData?.dateOfBirth ?? null,
      bloodGroup: patientData?.bloodGroup ?? null,
      transferReason: input.transferReason,
      clinicalSummary: input.clinicalSummary ?? null,
      transportMode: input.transportMode || "ALS_AMBULANCE",
      urgency: input.urgency || "HIGH",
      status: "PENDING",
      dispatchedByMembershipId: membershipId ?? null,
      receivingDoctor: input.receivingDoctor ?? null,
      accompanyingNurse: input.accompanyingNurse ?? null,
      notes: input.notes ?? null,
    });
  }

  /**
   * Called by the RECEIVING tenant when they accept an incoming transfer —
   * this is where they pick which of their own locations the patient is
   * going to, and a new Patient record gets created under the destination
   * tenant (Patient is tenant-scoped, so the source tenant's Patient row
   * can't just be reused/repointed).
   *
   */
  async acceptTransfer(
    id: string,
    destinationTenantId: string,
    destinationLocationId: string,
    acceptedByMembershipId: string | undefined,
  ) {
    const transfer = await this.repo.findById(id);
    if (!transfer) throw new NotFoundError("Transfer record not found");

    if (transfer.destinationTenantId !== destinationTenantId) {
      throw new ForbiddenError(
        "You are not authorized to accept this transfer",
      );
    }

    if (transfer.status !== "PENDING") {
      throw new BadRequestError(
        `Cannot accept a transfer that is already ${transfer.status.toLowerCase()}`,
      );
    }

    if (transfer.destinationPatientId) {
      throw new BadRequestError(
        "A destination patient record already exists for this transfer",
      );
    }

    // The chosen destination location must actually belong to the
    // accepting/receiving tenant.
    const destinationLocation = await db().location.findFirst({
      where: {
        id: destinationLocationId,
        tenantId: destinationTenantId,
        deletedAt: null,
      },
    });
    if (!destinationLocation) {
      throw new BadRequestError(
        "Destination location does not belong to this tenant",
      );
    }

    // Snapshot fields on the transfer are the source of truth here — the
    // original source-tenant Patient row (transfer.patient) may not even
    // exist if this came from an external, non-VitalCore facility.
    const [firstName, ...rest] = transfer.patientName.trim().split(/\s+/);
    const lastName = rest.length > 0 ? rest.join(" ") : "Unknown";

    return this.repo.acceptWithNewPatient(
      id,
      destinationLocationId,
      acceptedByMembershipId,
      {
        tenantId: destinationTenantId,
        // Each tenant owns its MRN namespace. The original MRN remains on
        // the transfer as a handover identifier; the receiving patient gets
        // a local MRN.
        medicalRecordNo: await generateMrn(destinationTenantId),
        firstName: firstName || "Unknown",
        lastName,
        gender: transfer.gender ?? "UNKNOWN",
        dateOfBirth: transfer.dateOfBirth,
        bloodGroup: transfer.bloodGroup,
        primaryLocationId: destinationLocationId,
        registeredByMembershipId: acceptedByMembershipId ?? null,
      },
      {
        status: "APPROVED",
      },
    );
  }

  async updateTransfer(
    id: string,
    tenantId: string,
    input: {
      destinationFacility?: string;
      transferReason?: string;
      clinicalSummary?: string;
      transportMode?: TransportMode;
      urgency?: TransferUrgency;
      receivingDoctor?: string;
      accompanyingNurse?: string;
      notes?: string;
    },
  ) {
    const transfer = await this.repo.findById(id);
    if (!transfer) throw new NotFoundError("Transfer not found");

    if (transfer.sourceTenantId !== tenantId) {
      throw new ForbiddenError(
        "Only the initiating facility can edit transfer details",
      );
    }

    if (transfer.status === "COMPLETED" || transfer.status === "CANCELLED") {
      throw new BadRequestError(
        `Cannot edit a transfer that has already been ${transfer.status.toLowerCase()}`,
      );
    }

    if (input.destinationFacility) {
      const sourceTenant = await db().tenant.findUnique({
        where: { id: tenantId },
        select: { id: true, name: true, slug: true },
      });
      if (
        sourceTenant &&
        (input.destinationFacility.trim().toLowerCase() === sourceTenant.name.trim().toLowerCase() ||
         input.destinationFacility.trim().toLowerCase() === sourceTenant.slug.trim().toLowerCase())
      ) {
        throw new BadRequestError("Cannot transfer a patient to your own facility");
      }
    }

    return this.repo.update(id, input);
  }

  async updateTransferStatus(
    id: string,
    tenantId: string,
    membershipId: string | undefined,
    status: PatientTransferStatus,
    input: { notes?: string; destinationLocationId?: string },
  ) {
    const transfer = await this.repo.findById(id);
    if (!transfer) throw new NotFoundError("Transfer record not found");

    const isSource = transfer.sourceTenantId === tenantId;
    const isDestination = transfer.destinationTenantId === tenantId;
    if (!isSource && !isDestination) {
      throw new ForbiddenError("Not authorized to update this transfer status");
    }

    if (status === "APPROVED") {
      if (!isDestination || !transfer.destinationTenantId) {
        throw new ForbiddenError("Only the receiving facility can approve a transfer");
      }
      if (!input.destinationLocationId) {
        throw new BadRequestError("A destination location is required to approve a transfer");
      }
      return this.acceptTransfer(
        id,
        tenantId,
        input.destinationLocationId,
        membershipId,
      );
    }

    const allowedPrevious: Partial<Record<PatientTransferStatus, PatientTransferStatus[]>> = {
      IN_TRANSIT: ["APPROVED"],
      COMPLETED: ["IN_TRANSIT"],
      REJECTED: ["PENDING"],
      CANCELLED: ["PENDING", "APPROVED"],
    };
    const validPrevious = allowedPrevious[status];
    if (!validPrevious?.includes(transfer.status)) {
      throw new BadRequestError(`Cannot change a ${transfer.status.toLowerCase()} transfer to ${status.toLowerCase()}`);
    }
    if (status === "IN_TRANSIT" && !isSource) {
      throw new ForbiddenError("Only the sending facility can dispatch a transfer");
    }
    if ((status === "COMPLETED" || status === "REJECTED") && !isDestination) {
      throw new ForbiddenError("Only the receiving facility can update this transfer status");
    }
    if (status === "CANCELLED" && !isSource) {
      throw new ForbiddenError("Only the sending facility can cancel a transfer");
    }

    const updates: any = { status };
    if (input.notes !== undefined) updates.notes = input.notes;

    const now = new Date();
    if (status === "IN_TRANSIT" && !transfer.dispatchedAt) {
      updates.dispatchedAt = now;
    } else if (status === "COMPLETED") {
      if (!transfer.receivedAt) updates.receivedAt = now;
      updates.completedAt = now;
    }

    return this.repo.update(id, updates);
  }

  async deleteTransfer(id: string, tenantId: string) {
    const transfer = await this.repo.findById(id);
    if (!transfer) throw new NotFoundError("Transfer record not found");

    if (transfer.sourceTenantId !== tenantId) {
      throw new ForbiddenError(
        "Only the initiating facility can delete this transfer record",
      );
    }

    if (transfer.status !== "REJECTED" && transfer.status !== "CANCELLED") {
      throw new BadRequestError(
        "Active transfers cannot be deleted. Cancel the transfer first.",
      );
    }

    return this.repo.softDelete(id);
  }
}
