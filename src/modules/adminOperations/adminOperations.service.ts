import { v7 as uuidv7 } from "uuid";
import { NotFoundError } from "../../errors";
import {
  AnnouncementSeverity,
  AuditAction,
  MembershipStatus,
} from "../../generated/prisma/enums";
import { db, prisma as rootPrisma, runInTransaction } from "../../shared/kernel/prisma";
import { paginate } from "../../shared/pagination";
import { auditService } from "../compliance/audit.service";

export class AdminOperationsService {
  async listTenantUsers(input: {
    tenantId: string;
    search?: string | undefined;
    status?: MembershipStatus | undefined;
    page: number;
    limit: number;
  }) {
    const where: Record<string, unknown> = {
      tenantId: input.tenantId,
      deletedAt: null,
      ...(input.status ? { status: input.status } : {}),
      ...(input.search
        ? {
            user: {
              OR: [
                { firstName: { contains: input.search } },
                { lastName: { contains: input.search } },
                { email: { contains: input.search } },
              ],
            },
          }
        : {}),
    };

    return paginate("membership", {
      where,
      page: input.page,
      limit: input.limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        type: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileUrl: true,
            status: true,
            lastLoginAt: true,
            mfaEnabled: true,
          },
        },
        roles: {
          select: {
            locationId: true,
            role: { select: { id: true, name: true, code: true } },
          },
        },
        _count: {
          select: {
            sessions: { where: { revokedAt: null } },
          },
        },
      },
    });
  }

  async getTenantUserDetail(tenantId: string, membershipId: string) {
    const member = await db().membership.findFirst({
      where: { id: membershipId, tenantId, deletedAt: null },
      select: {
        id: true,
        type: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileUrl: true,
            status: true,
            lastLoginAt: true,
            mfaEnabled: true,
          },
        },
        primaryLocation: { select: { id: true, name: true } },
        primaryDepartment: { select: { id: true, name: true } },
        roles: {
          select: {
            location: { select: { id: true, name: true } },
            role: { select: { id: true, name: true, code: true } },
          },
        },
        sessions: {
          where: { revokedAt: null },
          orderBy: { lastUsedAt: "desc" },
          select: {
            id: true,
            userAgent: true,
            ipAddress: true,
            lastUsedAt: true,
            expiresAt: true,
          },
        },
      },
    });
    if (!member) throw new NotFoundError("Tenant member not found");
    return member;
  }

  async suspendMember(input: {
    tenantId: string;
    membershipId: string;
    adminUserId: string;
  }) {
    return runInTransaction(async () => {
      const existing = await db().membership.findFirst({
        where: {
          id: input.membershipId,
          tenantId: input.tenantId,
          deletedAt: null,
        },
      });
      if (!existing) throw new NotFoundError("Tenant member not found");

      const now = new Date();
      const updated = await db().membership.update({
        where: { id: existing.id },
        data: { status: "SUSPENDED" },
      });

      await db().session.updateMany({
        where: { membershipId: existing.id, revokedAt: null },
        data: { revokedAt: now, revokedReason: "SUSPENDED" },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "Membership",
        entityId: existing.id,
        summary: `Suspended membership ${existing.id}`,
        before: { status: existing.status },
        after: { status: updated.status },
      });

      return updated;
    });
  }

  async reactivateMember(input: {
    tenantId: string;
    membershipId: string;
    adminUserId: string;
  }) {
    return runInTransaction(async () => {
      const existing = await db().membership.findFirst({
        where: {
          id: input.membershipId,
          tenantId: input.tenantId,
          deletedAt: null,
        },
      });
      if (!existing) throw new NotFoundError("Tenant member not found");

      const updated = await db().membership.update({
        where: { id: existing.id },
        data: { status: "ACTIVE" },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "Membership",
        entityId: existing.id,
        summary: `Reactivated membership ${existing.id}`,
        before: { status: existing.status },
        after: { status: updated.status },
      });

      return updated;
    });
  }

  async forceLogoutMember(input: {
    tenantId: string;
    membershipId: string;
    adminUserId: string;
  }) {
    return runInTransaction(async () => {
      const existing = await db().membership.findFirst({
        where: {
          id: input.membershipId,
          tenantId: input.tenantId,
          deletedAt: null,
        },
      });
      if (!existing) throw new NotFoundError("Tenant member not found");

      const res = await db().session.updateMany({
        where: { membershipId: existing.id, revokedAt: null },
        data: { revokedAt: new Date(), revokedReason: "ADMIN_REVOKED" },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "LOGOUT",
        entityType: "Membership",
        entityId: existing.id,
        summary: `Forced logout (${res.count} session(s) revoked)`,
        after: { revokedSessions: res.count },
      });

      return { revokedSessions: res.count };
    });
  }

  async listAuditLogs(input: {
    tenantId: string;
    action?: AuditAction | undefined;
    entityType?: string | undefined;
    actorUserId?: string | undefined;
    search?: string | undefined;
    dateFrom?: Date | undefined;
    dateTo?: Date | undefined;
    page: number;
    limit: number;
  }) {
    const where: Record<string, unknown> = {
      tenantId: input.tenantId,
      ...(input.action ? { action: input.action } : {}),
      ...(input.entityType ? { entityType: input.entityType } : {}),
      ...(input.actorUserId ? { actorUserId: input.actorUserId } : {}),
      ...(input.dateFrom || input.dateTo
        ? {
            createdAt: {
              ...(input.dateFrom ? { gte: input.dateFrom } : {}),
              ...(input.dateTo ? { lte: input.dateTo } : {}),
            },
          }
        : {}),
      ...(input.search
        ? {
            OR: [
              { summary: { contains: input.search } },
              { entityType: { contains: input.search } },
              { entityId: { contains: input.search } },
            ],
          }
        : {}),
    };

    return paginate("auditLog", {
      where,
      page: input.page,
      limit: input.limit,
      orderBy: { createdAt: "desc" },
      include: {
        actorUser: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
      },
    });
  }

  async getPublicFlags(tenantId?: string) {
    const flags = await rootPrisma.featureFlag.findMany({
      where: {
        OR: [
          { scope: "PLATFORM" },
          ...(tenantId ? [{ tenantId, scope: tenantId }] : []),
        ],
      },
      orderBy: { key: "asc" },
    });

    const resolved: Record<string, boolean> = {};
    for (const f of flags) {
      if (f.scope === "PLATFORM" || !(f.key in resolved)) {
        resolved[f.key] = f.enabled;
      }
      if (tenantId && f.scope === tenantId) {
        resolved[f.key] = f.enabled;
      }
    }

    return {
      flags: resolved,
      maintenanceMode: Boolean(resolved["maintenance_mode"]),
    };
  }

  async listFeatureFlags(tenantId: string) {
    return rootPrisma.featureFlag.findMany({
      where: {
        OR: [{ scope: "PLATFORM" }, { tenantId, scope: tenantId }],
      },
      orderBy: [{ scope: "asc" }, { key: "asc" }],
    });
  }

  async toggleFeatureFlag(input: {
    tenantId: string;
    adminUserId: string;
    key: string;
    enabled: boolean;
    scope: "TENANT" | "PLATFORM";
    name?: string | undefined;
    description?: string | undefined;
  }) {
    const scopeKey = input.scope === "PLATFORM" ? "PLATFORM" : input.tenantId;
    const tenantIdValue = input.scope === "PLATFORM" ? null : input.tenantId;

    return runInTransaction(async () => {
      const existing = await rootPrisma.featureFlag.findUnique({
        where: { key_scope: { key: input.key, scope: scopeKey } },
      });

      const saved = await rootPrisma.featureFlag.upsert({
        where: { key_scope: { key: input.key, scope: scopeKey } },
        create: {
          id: uuidv7(),
          tenantId: tenantIdValue,
          scope: scopeKey,
          key: input.key,
          name: input.name ?? input.key.replaceAll("_", " "),
          description: input.description ?? null,
          enabled: input.enabled,
          updatedById: input.adminUserId,
        },
        update: {
          enabled: input.enabled,
          ...(input.name ? { name: input.name } : {}),
          ...(input.description !== undefined
            ? { description: input.description }
            : {}),
          updatedById: input.adminUserId,
        },
      });

      if (input.scope === "TENANT") {
        await auditService.record({
          tenantId: input.tenantId,
          actorUserId: input.adminUserId,
          action: "UPDATE",
          entityType: "FeatureFlag",
          entityId: saved.id,
          summary: `Toggled feature flag ${input.key} (${scopeKey}) to ${input.enabled}`,
          before: existing ? { enabled: existing.enabled } : null,
          after: { enabled: saved.enabled, scope: scopeKey },
        });
      }

      return saved;
    });
  }

  async listActiveAnnouncements(tenantId?: string) {
    const now = new Date();
    return rootPrisma.announcement.findMany({
      where: {
        isActive: true,
        startsAt: { lte: now },
        AND: [
          {
            OR: [{ endsAt: null }, { endsAt: { gte: now } }],
          },
          {
            OR: [
              { tenantId: null },
              ...(tenantId ? [{ tenantId }] : []),
            ],
          },
        ],
      },
      orderBy: [{ severity: "desc" }, { startsAt: "desc" }],
    });
  }

  async listAnnouncementsAdmin(tenantId: string) {
    return rootPrisma.announcement.findMany({
      where: {
        OR: [{ tenantId }, { tenantId: null }],
      },
      orderBy: { createdAt: "desc" },
      include: {
        createdBy: {
          select: { id: true, firstName: true, lastName: true },
        },
      },
    });
  }

  async createAnnouncement(input: {
    tenantId: string;
    adminUserId: string;
    isPlatformAdmin?: boolean | undefined;
    title: string;
    message: string;
    severity: AnnouncementSeverity;
    startsAt: Date;
    endsAt?: Date | null | undefined;
    isActive: boolean;
    isPlatformWide?: boolean | undefined;
  }) {
    return runInTransaction(async () => {
      let createdById: string | null = null;
      if (!input.isPlatformAdmin && input.adminUserId) {
        const userRow = await rootPrisma.user.findUnique({
          where: { id: input.adminUserId },
          select: { id: true },
        });
        createdById = userRow?.id ?? null;
      }

      const created = await rootPrisma.announcement.create({
        data: {
          id: uuidv7(),
          tenantId: input.isPlatformWide ? null : input.tenantId,
          createdById,
          title: input.title,
          message: input.message,
          severity: input.severity,
          startsAt: input.startsAt,
          endsAt: input.endsAt ?? null,
          isActive: input.isActive,
        },
      });

      if (!input.isPlatformWide) {
        await auditService.record({
          tenantId: input.tenantId,
          actorUserId: input.adminUserId,
          action: "CREATE",
          entityType: "Announcement",
          entityId: created.id,
          summary: `Created announcement "${created.title}"`,
          after: {
            title: created.title,
            severity: created.severity,
            isActive: created.isActive,
          },
        });
      }

      return created;
    });
  }

  async updateAnnouncement(input: {
    id: string;
    tenantId: string;
    adminUserId: string;
    title?: string | undefined;
    message?: string | undefined;
    severity?: AnnouncementSeverity | undefined;
    startsAt?: Date | undefined;
    endsAt?: Date | null | undefined;
    isActive?: boolean | undefined;
  }) {
    return runInTransaction(async () => {
      const existing = await rootPrisma.announcement.findFirst({
        where: {
          id: input.id,
          OR: [{ tenantId: input.tenantId }, { tenantId: null }],
        },
      });
      if (!existing) throw new NotFoundError("Announcement not found");

      const updated = await rootPrisma.announcement.update({
        where: { id: existing.id },
        data: {
          ...(input.title !== undefined ? { title: input.title } : {}),
          ...(input.message !== undefined ? { message: input.message } : {}),
          ...(input.severity !== undefined ? { severity: input.severity } : {}),
          ...(input.startsAt !== undefined ? { startsAt: input.startsAt } : {}),
          ...(input.endsAt !== undefined ? { endsAt: input.endsAt } : {}),
          ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
        },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "Announcement",
        entityId: updated.id,
        summary: `Updated announcement "${updated.title}"`,
        before: { isActive: existing.isActive, title: existing.title },
        after: { isActive: updated.isActive, title: updated.title },
      });

      return updated;
    });
  }

  async deleteAnnouncement(id: string, tenantId: string, adminUserId: string) {
    return runInTransaction(async () => {
      const existing = await rootPrisma.announcement.findFirst({
        where: {
          id,
          OR: [{ tenantId }, { tenantId: null }],
        },
      });
      if (!existing) throw new NotFoundError("Announcement not found");

      await rootPrisma.announcement.delete({ where: { id: existing.id } });

      await auditService.record({
        tenantId,
        actorUserId: adminUserId,
        action: "DELETE",
        entityType: "Announcement",
        entityId: existing.id,
        summary: `Deleted announcement "${existing.title}"`,
        before: { title: existing.title },
      });

      return { id: existing.id, deleted: true };
    });
  }
}
