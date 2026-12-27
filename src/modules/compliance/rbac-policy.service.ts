import { AuditAction, SensitivityCategory } from "../../generated/prisma/enums";
import { db } from "../../shared/kernel/prisma";
import { ForbiddenError } from "../../errors";
import { AuthContext } from "../../types/express";
import { PermissionCode } from "../role/permission.enum";
import { eventBus } from "../../shared/kernel/eventBus";
import { auditService } from "./audit.service";
import { getRequestContext } from "../../shared/kernel/tenantContext";

export interface RbacContext {
  tenantId: string;
  userId: string;
  membershipId: string;
  isSuperAdmin: boolean;
  assignedLocationId: string | null;
  permissions: Set<string>;
}

class RbacCache {
  private cache = new Map<string, { permissions: Set<string>; expiresAt: number }>();

  get(tenantId: string, membershipId: string): Set<string> | null {
    const entry = this.cache.get(`${tenantId}:${membershipId}`);
    if (!entry || entry.expiresAt <= Date.now()) {
      this.cache.delete(`${tenantId}:${membershipId}`);
      return null;
    }
    return entry.permissions;
  }

  set(tenantId: string, membershipId: string, permissions: Set<string>) {
    this.cache.set(`${tenantId}:${membershipId}`, {
      permissions,
      expiresAt: Date.now() + 60_000,
    });
  }

  invalidate(tenantId: string, membershipId: string) {
    this.cache.delete(`${tenantId}:${membershipId}`);
  }
}

export const rbacCache = new RbacCache();

export async function buildRbacContext(auth: AuthContext): Promise<RbacContext> {
  let permissions = rbacCache.get(auth.tenantId, auth.membershipId);
  if (!permissions) {
    const roles = await db().role.findMany({
      where: {
        tenantId: auth.tenantId,
        membershipRoles: { some: { membershipId: auth.membershipId } },
      },
      select: {
        rolePermissions: {
          select: { permission: { select: { code: true } } },
        },
      },
    });
    permissions = new Set(
      roles.flatMap((r) => r.rolePermissions).map((rp) => rp.permission.code),
    );
    rbacCache.set(auth.tenantId, auth.membershipId, permissions);
  }

  return {
    tenantId: auth.tenantId,
    userId: auth.userId,
    membershipId: auth.membershipId,
    isSuperAdmin: auth.isSuperAdmin,
    assignedLocationId: auth.assignedLocationId ?? null,
    permissions,
  };
}

export class RbacPolicyService {
  assertPermission(ctx: RbacContext, required: PermissionCode | PermissionCode[]) {
    if (ctx.isSuperAdmin) return;
    const list = Array.isArray(required) ? required : [required];
    if (!list.some((p) => ctx.permissions.has(p))) {
      throw new ForbiddenError(
        `Missing required permission: ${list.join(" or ")}`,
      );
    }
  }

  assertLocationAccess(ctx: RbacContext, resourceLocationId?: string | null) {
    if (ctx.isSuperAdmin || !ctx.assignedLocationId || !resourceLocationId) return;
    if (ctx.assignedLocationId !== resourceLocationId) {
      throw new ForbiddenError(
        "Access denied: record belongs to a different facility location",
      );
    }
  }

  async hasActiveBreakGlass(
    tenantId: string,
    userId: string,
    patientId: string,
  ): Promise<boolean> {
    const grant = await db().breakGlassAccess.findFirst({
      where: {
        tenantId,
        userId,
        patientId,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      select: { id: true },
    });
    return Boolean(grant);
  }

  async assertSensitiveCategoryAccess(
    ctx: RbacContext,
    category: SensitivityCategory,
    patientId: string,
  ) {
    if (category === SensitivityCategory.STANDARD || ctx.isSuperAdmin) return;
    if (ctx.permissions.has(PermissionCode.PatientMedicalRecordRead)) {
      const hasBreakGlass = await this.hasActiveBreakGlass(
        ctx.tenantId,
        ctx.userId,
        patientId,
      );
      if (hasBreakGlass) return;
    }
    if (ctx.permissions.has("compliance:sensitive:read")) return;
    if (await this.hasActiveBreakGlass(ctx.tenantId, ctx.userId, patientId)) {
      return;
    }
    throw new ForbiddenError(
      `Access to ${category} clinical records requires explicit authorization or break-glass emergency access`,
    );
  }

  async grantBreakGlass(input: {
    ctx: RbacContext;
    patientId: string;
    reason: string;
    durationMinutes?: number;
  }) {
    const reqCtx = getRequestContext();
    const duration = Math.min(240, Math.max(15, input.durationMinutes ?? 60));
    const expiresAt = new Date(Date.now() + duration * 60_000);

    const grant = await db().breakGlassAccess.create({
      data: {
        tenantId: input.ctx.tenantId,
        userId: input.ctx.userId,
        membershipId: input.ctx.membershipId,
        patientId: input.patientId,
        locationId: input.ctx.assignedLocationId,
        reason: input.reason,
        expiresAt,
        ipAddress: reqCtx?.ipAddress ?? null,
        requestId: reqCtx?.requestId ?? null,
      },
    });

    await auditService.record({
      tenantId: input.ctx.tenantId,
      actorUserId: input.ctx.userId,
      action: AuditAction.BREAK_GLASS,
      entityType: "Patient",
      entityId: input.patientId,
      summary: `Emergency break-glass access granted for ${duration} minutes`,
      reason: input.reason,
    });

    eventBus.emit("compliance.break_glass.granted", {
      tenantId: input.ctx.tenantId,
      breakGlassId: grant.id,
      userId: input.ctx.userId,
      patientId: input.patientId,
      reason: input.reason,
      expiresAt: expiresAt.toISOString(),
    });

    return grant;
  }

  async revokeBreakGlass(tenantId: string, grantId: string) {
    return db().breakGlassAccess.updateMany({
      where: { id: grantId, tenantId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

export const rbacPolicyService = new RbacPolicyService();
