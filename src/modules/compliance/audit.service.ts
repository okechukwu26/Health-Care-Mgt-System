import crypto from "node:crypto";
import { AuditAction } from "../../generated/prisma/enums";
import { db } from "../../shared/kernel/prisma";
import { getRequestContext } from "../../shared/kernel/tenantContext";
import { eventBus } from "../../shared/kernel/eventBus";
import { redactPii } from "./crypto.service";

export interface AuditEntryInput {
  tenantId?: string;
  actorUserId?: string | null;
  action: AuditAction;
  entityType: string;
  entityId?: string | null;
  summary?: string;
  before?: unknown;
  after?: unknown;
  reason?: string | null;
  locationId?: string | null;
  requestId?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export function computeAuditEntryHash(input: {
  prevHash: string;
  tenantId: string;
  actorUserId: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  createdAtIso: string;
  summary: string | null;
}): string {
  const payload = JSON.stringify([
    input.prevHash,
    input.tenantId,
    input.actorUserId,
    input.action,
    input.entityType,
    input.entityId,
    input.createdAtIso,
    input.summary,
  ]);
  return crypto.createHash("sha256").update(payload).digest("hex");
}

export class AuditService {
  private readBurstCounter = new Map<string, { count: number; windowStart: number }>();

  async record(input: AuditEntryInput) {
    const ctx = getRequestContext();
    const tenantId = input.tenantId ?? ctx?.tenantId;
    if (!tenantId) {
      throw new Error("AuditService.record requires tenantId");
    }

    const rawActorUserId = input.actorUserId ?? ctx?.userId ?? null;
    const actorUser = rawActorUserId
      ? await db().user.findUnique({
          where: { id: rawActorUserId },
          select: { id: true },
        })
      : null;
    const actorUserId = actorUser?.id ?? null;
    const locationId = input.locationId ?? ctx?.locationId ?? null;
    const requestId = input.requestId ?? ctx?.requestId ?? null;
    const ipAddress = input.ipAddress ?? ctx?.ipAddress ?? null;
    const userAgent = input.userAgent ?? ctx?.userAgent ?? null;
    const createdAt = new Date();

    const latest = await db().auditLog.findFirst({
      where: { tenantId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: { entryHash: true },
    });
    const prevHash = latest?.entryHash ?? "GENESIS";

    const entryHash = computeAuditEntryHash({
      prevHash,
      tenantId,
      actorUserId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId ?? null,
      createdAtIso: createdAt.toISOString(),
      summary: input.summary ?? null,
    });

    const row = await db().auditLog.create({
      data: {
        tenantId,
        actorUserId,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        summary: input.summary ?? null,
        before: input.before ? (redactPii(input.before) as any) : undefined,
        after: input.after ? (redactPii(input.after) as any) : undefined,
        locationId,
        requestId,
        reason: input.reason ?? null,
        ipAddress,
        userAgent,
        prevHash,
        entryHash,
        createdAt,
      },
    });

    if (input.action === AuditAction.VIEW || input.action === AuditAction.EXPORT) {
      this.trackBulkRead(tenantId, actorUserId, input.entityType);
    }

    return row;
  }

  private trackBulkRead(
    tenantId: string,
    actorUserId: string | null,
    entityType: string,
  ) {
    if (!actorUserId) return;
    const key = `${tenantId}:${actorUserId}:${entityType}`;
    const now = Date.now();
    const current = this.readBurstCounter.get(key);
    if (!current || now - current.windowStart > 60_000) {
      this.readBurstCounter.set(key, { count: 1, windowStart: now });
      return;
    }
    current.count += 1;
    if (current.count === 50) {
      eventBus.emit("compliance.bulk_read.alert", {
        tenantId,
        userId: actorUserId,
        entityType,
        recordCount: current.count,
      });
    }
  }

  async queryLogs(
    tenantId: string,
    filters: {
      entityType?: string;
      entityId?: string;
      actorUserId?: string;
      action?: AuditAction;
      from?: Date;
      to?: Date;
      page?: number;
      limit?: number;
    },
  ) {
    const page = Math.max(1, filters.page ?? 1);
    const limit = Math.min(100, Math.max(1, filters.limit ?? 25));
    const where: any = {
      tenantId,
      // Exclude PlatformAdmin/system actions (actorUserId: null) from tenant-facing audit logs
      actorUserId: filters.actorUserId ?? { not: null },
      ...(filters.entityType ? { entityType: filters.entityType } : {}),
      ...(filters.entityId ? { entityId: filters.entityId } : {}),
      ...(filters.action ? { action: filters.action } : {}),
      ...(filters.from || filters.to
        ? {
            createdAt: {
              ...(filters.from ? { gte: filters.from } : {}),
              ...(filters.to ? { lte: filters.to } : {}),
            },
          }
        : {}),
    };

    const [total, items] = await Promise.all([
      db().auditLog.count({ where }),
      db().auditLog.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          actorUser: {
            select: { id: true, firstName: true, lastName: true, email: true },
          },
        },
      }),
    ]);

    return {
      result: items,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  async getPatientAccessHistory(tenantId: string, patientId: string, page = 1, limit = 25) {
    return this.queryLogs(tenantId, {
      entityType: "Patient",
      entityId: patientId,
      page,
      limit,
    });
  }

  async verifyHashChain(tenantId: string, limit = 500) {
    const rows = await db().auditLog.findMany({
      where: { tenantId, entryHash: { not: null } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      take: limit,
    });

    let valid = true;
    let brokenAtId: string | null = null;
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i]!;
      const expectedPrev = i === 0 ? row.prevHash ?? "GENESIS" : rows[i - 1]!.entryHash ?? "GENESIS";
      const expectedHash = computeAuditEntryHash({
        prevHash: expectedPrev,
        tenantId: row.tenantId,
        actorUserId: row.actorUserId,
        action: row.action,
        entityType: row.entityType,
        entityId: row.entityId,
        createdAtIso: row.createdAt.toISOString(),
        summary: row.summary,
      });
      if (row.prevHash !== expectedPrev || row.entryHash !== expectedHash) {
        valid = false;
        brokenAtId = row.id;
        break;
      }
    }

    return { valid, checkedCount: rows.length, brokenAtId };
  }
}

export const auditService = new AuditService();
