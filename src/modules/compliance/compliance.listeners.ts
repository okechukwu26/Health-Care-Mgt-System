import { SessionRevokedReason } from "../../generated/prisma/enums";
import { eventBus } from "../../shared/kernel/eventBus";
import { db } from "../../shared/kernel/prisma";
import { rbacCache } from "./rbac-policy.service";

export function registerComplianceEventListeners(): void {
  eventBus.on("member.role.changed", async ({ membershipId, tenantId }) => {
    rbacCache.invalidate(tenantId, membershipId);
    await db().session.updateMany({
      where: { membershipId, revokedAt: null },
      data: {
        revokedAt: new Date(),
        revokedReason: SessionRevokedReason.ADMIN_REVOKED,
      },
    });
  });

  eventBus.on("compliance.break_glass.granted", async (payload) => {
    console.warn(
      `[COMPLIANCE ALERT] Break-glass access granted: tenant=${payload.tenantId} user=${payload.userId} patient=${payload.patientId}`,
    );
  });

  eventBus.on("compliance.bulk_read.alert", async (payload) => {
    console.warn(
      `[COMPLIANCE ALERT] Bulk read threshold reached: tenant=${payload.tenantId} user=${payload.userId} entity=${payload.entityType} count=${payload.recordCount}`,
    );
  });

  eventBus.on("compliance.breach.reported", async (payload) => {
    console.warn(
      `[COMPLIANCE ALERT] Breach reported: tenant=${payload.tenantId} incident=${payload.incidentId} due=${payload.ndpcNotificationDueAt}`,
    );
  });
}
