import {
  BadRequestError,
  NotFoundError,
  ForbiddenError,
} from "../../../errors";
import { PrismaTenantConnectionRepository } from "../infrastructure/prismaTenantConnection.repository";
import { TenantConnectionStatus } from "../../../generated/prisma/client";

export class TenantConnectionUseCases {
  constructor(private repo: PrismaTenantConnectionRepository) {}

  async listConnections(
    tenantId: string,
    query: {
      page?: number;
      limit?: number;
      type?: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    },
  ) {
    const opts: {
      page: number;
      limit: number;
      type: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    } = {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
      type: query.type || "all",
    };
    if (query.status) opts.status = query.status;
    if (query.search) opts.search = query.search;

    return this.repo.getPaginatedConnections(tenantId, opts);
  }
  async listTenantWithoutConnections(
    tenantId: string,
    query: {
      page?: number;
      limit?: number;
      type?: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    },
  ) {
    const opts: {
      page: number;
      limit: number;
      type: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    } = {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
      type: query.type || "all",
    };
    if (query.status) opts.status = query.status;
    if (query.search) opts.search = query.search;

    return this.repo.getPaginatedTenantWithNoConnections(tenantId, opts);
  }

  async getActiveAcceptedConnections(tenantId: string) {
    return this.repo.getActiveAcceptedConnections(tenantId);
  }

  async listAvailableDirectory(tenantId: string, search?: string) {
    return this.repo.listAvailableDirectory(tenantId, search);
  }

  async getConnectionById(id: string, tenantId: string) {
    const connection = await this.repo.findById(id);
    if (!connection) throw new NotFoundError("Facility connection not found");

    if (
      connection.requesterTenantId !== tenantId &&
      connection.receiverTenantId !== tenantId
    ) {
      throw new ForbiddenError(
        "You are not authorized to view this connection",
      );
    }

    return connection;
  }

  async requestConnection(
    requesterTenantId: string,
    membershipId: string | undefined,
    input: {
      receiverTenantId?: string;
      receiverTenantSlug?: string;
      notes?: string;
    },
  ) {
    const targetIdentifier = input.receiverTenantId || input.receiverTenantSlug;
    if (!targetIdentifier)
      throw new BadRequestError("Destination healthcare facility is required");

    const targetTenant = await this.repo.findTenantByIdOrSlug(targetIdentifier);
    if (!targetTenant)
      throw new NotFoundError("Target healthcare facility could not be found");

    if (targetTenant.id === requesterTenantId) {
      throw new BadRequestError(
        "Cannot create a facility connection with your own organization",
      );
    }

    const existing = await this.repo.findExisting(
      requesterTenantId,
      targetTenant.id,
    );
    if (existing) {
      if (existing.status === "ACCEPTED") {
        throw new BadRequestError(
          "Your facility is already connected to this healthcare organization",
        );
      }
      if (existing.status === "PENDING") {
        throw new BadRequestError(
          "A pending connection request between your facilities already exists",
        );
      }
      // Keep a single bilateral relationship regardless of which facility
      // sends the next request. Creating the reverse row would bypass the
      // directional database unique key and leave ambiguous connections.
      return this.repo.reopen(
        existing.id,
        requesterTenantId,
        targetTenant.id,
        membershipId,
        input.notes,
      );
    }

    return this.repo.create({
      requesterTenantId,
      receiverTenantId: targetTenant.id,
      notes: input.notes ?? null,
      initiatedByMembershipId: membershipId ?? null,
    });
  }

  async respondToConnection(
    id: string,
    tenantId: string,
    membershipId: string | undefined,
    input: {
      action: "accept" | "reject" | "disconnect";
      notes?: string;
    },
  ) {
    const connection = await this.repo.findById(id);
    if (!connection)
      throw new NotFoundError("Facility connection request not found");

    if (input.action === "accept" || input.action === "reject") {
      if (connection.receiverTenantId !== tenantId) {
        throw new ForbiddenError(
          "Only the recipient facility can accept or reject this request",
        );
      }
      if (connection.status !== "PENDING") {
        throw new BadRequestError(
          `Cannot ${input.action} a connection that is already ${connection.status.toLowerCase()}`,
        );
      }

      const newStatus: TenantConnectionStatus =
        input.action === "accept" ? "ACCEPTED" : "REJECTED";
      return this.repo.updateStatus(id, newStatus, membershipId, input.notes);
    }

    if (input.action === "disconnect") {
      if (
        connection.requesterTenantId !== tenantId &&
        connection.receiverTenantId !== tenantId
      ) {
        throw new ForbiddenError(
          "You are not a member of either connected facility",
        );
      }
      return this.repo.updateStatus(
        id,
        "DISCONNECTED",
        membershipId,
        input.notes,
      );
    }

    throw new BadRequestError("Invalid connection action");
  }

  async cancelOrDeleteConnection(id: string, tenantId: string) {
    const connection = await this.repo.findById(id);
    if (!connection) throw new NotFoundError("Facility connection not found");

    if (
      connection.requesterTenantId !== tenantId &&
      connection.receiverTenantId !== tenantId
    ) {
      throw new ForbiddenError("Not authorized to remove this connection");
    }

    return this.repo.delete(id);
  }
}
