import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  TenantConnectionStatus,
  Prisma,
} from "../../../generated/prisma/client";

export interface TenantConnectionListItem {
  id: string;
  requesterTenantId: string;
  receiverTenantId: string;
  status: TenantConnectionStatus;
  notes: string | null;
  respondedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  requesterTenant: {
    id: string;
    name: string;
    slug: string;
    email: string | null;
    phone: string | null;
    logoUrl: string | null;
  };
  receiverTenant: {
    id: string;
    name: string;
    slug: string;
    email: string | null;
    phone: string | null;
    logoUrl: string | null;
  };
  initiatedByMembership?: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
    };
  } | null;
  respondedByMembership?: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
    };
  } | null;
}

export class PrismaTenantConnectionRepository {
  async findById(id: string): Promise<TenantConnectionListItem | null> {
    return db().tenantConnection.findUnique({
      where: { id },
      include: {
        requesterTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            email: true,
            phone: true,
            logoUrl: true,
          },
        },
        receiverTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            email: true,
            phone: true,
            logoUrl: true,
          },
        },
        initiatedByMembership: {
          select: {
            user: { select: { firstName: true, lastName: true, email: true } },
          },
        },
        respondedByMembership: {
          select: {
            user: { select: { firstName: true, lastName: true, email: true } },
          },
        },
      },
    }) as unknown as Promise<TenantConnectionListItem | null>;
  }

  async findExisting(requesterTenantId: string, receiverTenantId: string) {
    return db().tenantConnection.findFirst({
      where: {
        OR: [
          { requesterTenantId, receiverTenantId },
          {
            requesterTenantId: receiverTenantId,
            receiverTenantId: requesterTenantId,
          },
        ],
      },
      include: {
        requesterTenant: { select: { id: true, name: true, slug: true } },
        receiverTenant: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async findTenantByIdOrSlug(idOrSlug: string) {
    return db().tenant.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        email: true,
        phone: true,
        logoUrl: true,
        status: true,
      },
    });
  }

  async listAvailableDirectory(currentTenantId: string, search?: string) {
    const where: Prisma.TenantWhereInput = {
      id: { not: currentTenantId },
      sentConnectionRequests: {
        none: { receiverTenantId: currentTenantId },
      },
      receivedConnectionRequests: {
        none: { requesterTenantId: currentTenantId },
      },

      deletedAt: null,
      status: "ACTIVE",
    };

    if (search) {
      where.OR = [
        { name: { contains: search, } },
        { slug: { contains: search, } },
        { email: { contains: search, } },
      ];
    }

    return db().tenant.findMany({
      where,
      select: {
        id: true,
        name: true,
        slug: true,
        email: true,
        phone: true,
        logoUrl: true,
        website: true,
      },
      take: 20,
    });
  }

  async getPaginatedConnections(
    tenantId: string,
    query: {
      page: number;
      limit: number;
      type?: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    },
  ): Promise<PaginatedResult<TenantConnectionListItem[]>> {
    const { page, limit, type = "all", status, search } = query;

    let where: Prisma.TenantConnectionWhereInput = {};

    if (type === "sent") {
      where.requesterTenantId = tenantId;
    } else if (type === "received") {
      where.receiverTenantId = tenantId;
    } else {
      where.OR = [
        { requesterTenantId: tenantId },
        { receiverTenantId: tenantId },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (search) {
      where.AND = [
        {
          OR: [
            { requesterTenant: { name: { contains: search } } },
            { receiverTenant: { name: { contains: search } } },
            { notes: { contains: search } },
          ],
        },
      ];
    }

    const include: Prisma.TenantConnectionInclude = {
      requesterTenant: {
        select: {
          id: true,
          name: true,
          slug: true,
          email: true,
          phone: true,
          logoUrl: true,
        },
      },
      receiverTenant: {
        select: {
          id: true,
          name: true,
          slug: true,
          email: true,
          phone: true,
          logoUrl: true,
        },
      },
      initiatedByMembership: {
        select: {
          user: { select: { firstName: true, lastName: true, email: true } },
        },
      },
      respondedByMembership: {
        select: {
          user: { select: { firstName: true, lastName: true, email: true } },
        },
      },
    };

    return paginate("tenantConnection", {
      page,
      limit,
      where,
      include,
      orderBy: { updatedAt: "desc" },
    });
  }
  async getPaginatedTenantWithNoConnections(
    tenantId: string,
    query: {
      page: number;
      limit: number;
      type?: "sent" | "received" | "all";
      status?: TenantConnectionStatus;
      search?: string;
    },
  ): Promise<PaginatedResult<TenantConnectionListItem[]>> {
    const { page, limit, type = "all", status, search } = query;

    let where: Prisma.TenantConnectionWhereInput = {
      AND: [
        {
          requesterTenantId: {
            not: tenantId,
          },
        },
        {
          receiverTenantId: {
            not: tenantId,
          },
        },
      ],
    };

    if (type === "sent") {
      where.requesterTenantId = tenantId;
    } else if (type === "received") {
      where.receiverTenantId = tenantId;
    } else {
      where.OR = [
        { requesterTenantId: tenantId },
        { receiverTenantId: tenantId },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (search) {
      where.AND = [
        {
          OR: [
            { requesterTenant: { name: { contains: search } } },
            { receiverTenant: { name: { contains: search } } },
            { notes: { contains: search } },
          ],
        },
      ];
    }

    const include: Prisma.TenantConnectionInclude = {
      requesterTenant: {
        select: {
          id: true,
          name: true,
          slug: true,
          email: true,
          phone: true,
          logoUrl: true,
        },
      },
      receiverTenant: {
        select: {
          id: true,
          name: true,
          slug: true,
          email: true,
          phone: true,
          logoUrl: true,
        },
      },
      initiatedByMembership: {
        select: {
          user: { select: { firstName: true, lastName: true, email: true } },
        },
      },
      respondedByMembership: {
        select: {
          user: { select: { firstName: true, lastName: true, email: true } },
        },
      },
    };

    return paginate("tenantConnection", {
      page,
      limit,
      where,
      include,
      orderBy: { updatedAt: "desc" },
    });
  }

  async getActiveAcceptedConnections(tenantId: string) {
    return db().tenantConnection.findMany({
      where: {
        status: "ACCEPTED",
        OR: [{ requesterTenantId: tenantId }, { receiverTenantId: tenantId }],
        NOT: {
          requesterTenantId: tenantId,
          receiverTenantId: tenantId,
        },
      },
      include: {
        requesterTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            email: true,
            phone: true,
            logoUrl: true,
          },
        },
        receiverTenant: {
          select: {
            id: true,
            name: true,
            slug: true,
            email: true,
            phone: true,
            logoUrl: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });
  }

  async create(data: {
    requesterTenantId: string;
    receiverTenantId: string;
    notes?: string | null;
    initiatedByMembershipId?: string | null;
  }) {
    return db().tenantConnection.create({
      data: {
        requesterTenantId: data.requesterTenantId,
        receiverTenantId: data.receiverTenantId,
        notes: data.notes ?? null,
        initiatedByMembershipId: data.initiatedByMembershipId ?? null,
        status: "PENDING",
      },
      include: {
        requesterTenant: { select: { id: true, name: true, slug: true } },
        receiverTenant: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async reopen(
    id: string,
    requesterTenantId: string,
    receiverTenantId: string,
    initiatedByMembershipId: string | undefined,
    notes: string | undefined,
  ) {
    return db().tenantConnection.update({
      where: { id },
      data: {
        requesterTenantId,
        receiverTenantId,
        status: "PENDING",
        notes: notes ?? null,
        initiatedByMembershipId: initiatedByMembershipId ?? null,
        respondedByMembershipId: null,
        respondedAt: null,
      },
      include: {
        requesterTenant: { select: { id: true, name: true, slug: true } },
        receiverTenant: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async updateStatus(
    id: string,
    status: TenantConnectionStatus,
    respondedByMembershipId?: string | null,
    notes?: string | null,
  ) {
    return db().tenantConnection.update({
      where: { id },
      data: {
        status,
        respondedByMembershipId: respondedByMembershipId ?? null,
        respondedAt: new Date(),
        ...(notes !== undefined ? { notes: notes ?? null } : {}),
      },
      include: {
        requesterTenant: { select: { id: true, name: true, slug: true } },
        receiverTenant: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async delete(id: string) {
    return db().tenantConnection.delete({ where: { id } });
  }
}
