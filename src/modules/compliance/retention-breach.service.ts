import {
  AuditAction,
  BreachSeverity,
  BreachStatus,
  DataSubjectRequestStatus,
} from "../../generated/prisma/enums";
import { db, runInTransaction } from "../../shared/kernel/prisma";
import { NotFoundError } from "../../errors";
import { eventBus } from "../../shared/kernel/eventBus";
import { auditService } from "./audit.service";

export class RetentionAndBreachService {
  async upsertRetentionPolicy(input: {
    tenantId: string;
    recordType: string;
    retentionDays: number;
    autoPurge: boolean;
    anonymizeOnErasure: boolean;
    actorUserId: string;
  }) {
    const policy = await db().retentionPolicy.upsert({
      where: {
        tenantId_recordType: {
          tenantId: input.tenantId,
          recordType: input.recordType,
        },
      },
      create: {
        tenantId: input.tenantId,
        recordType: input.recordType,
        retentionDays: input.retentionDays,
        autoPurge: input.autoPurge,
        anonymizeOnErasure: input.anonymizeOnErasure,
      },
      update: {
        retentionDays: input.retentionDays,
        autoPurge: input.autoPurge,
        anonymizeOnErasure: input.anonymizeOnErasure,
      },
    });

    await auditService.record({
      tenantId: input.tenantId,
      actorUserId: input.actorUserId,
      action: AuditAction.UPDATE,
      entityType: "RetentionPolicy",
      entityId: policy.id,
      summary: `Retention policy updated for ${input.recordType}: ${input.retentionDays} days`,
    });

    return policy;
  }

  async setPatientLegalHold(input: {
    tenantId: string;
    patientId: string;
    legalHold: boolean;
    reason?: string;
    actorUserId: string;
  }) {
    const patient = await db().patient.findFirst({
      where: { id: input.patientId, tenantId: input.tenantId },
      select: { id: true },
    });
    if (!patient) throw new NotFoundError("Patient not found");

    const updated = await db().patient.update({
      where: { id: patient.id },
      data: {
        legalHold: input.legalHold,
        legalHoldReason: input.legalHold ? (input.reason ?? "Legal hold active") : null,
      },
      select: { id: true, legalHold: true, legalHoldReason: true },
    });

    await auditService.record({
      tenantId: input.tenantId,
      actorUserId: input.actorUserId,
      action: AuditAction.UPDATE,
      entityType: "Patient",
      entityId: patient.id,
      summary: `Patient legal hold set to ${input.legalHold}`,
      reason: input.reason ?? null,
    });

    return updated;
  }

  /**
   * Executes scheduled soft-deleted record retention purge (respecting legalHold).
   */
  async runRetentionPurge(tenantId: string) {
    const policies = await db().retentionPolicy.findMany({
      where: { tenantId, autoPurge: true },
    });

    let purgedPatients = 0;
    for (const p of policies) {
      if (p.recordType !== "PATIENT") continue;
      const cutoff = new Date(Date.now() - p.retentionDays * 86_400_000);
      const res = await db().patient.updateMany({
        where: {
          tenantId,
          deletedAt: { lt: cutoff },
          legalHold: false,
          anonymizedAt: null,
        },
        data: {
          firstName: "Purged",
          lastName: "Record",
          otherNames: null,
          email: null,
          phone: null,
          address: null,
          nationalIdEnc: null,
          nationalIdHash: null,
          phoneHash: null,
          emailHash: null,
          anonymizedAt: new Date(),
        },
      });
      purgedPatients += res.count;
    }

    return { purgedPatients };
  }

  async reportBreachIncident(input: {
    tenantId: string;
    title: string;
    severity: BreachSeverity;
    description: string;
    affectedRecordCount?: number;
    reportedByUserId: string;
  }) {
    const detectedAt = new Date();
    const ndpcNotificationDueAt = new Date(detectedAt.getTime() + 72 * 3_600_000);

    const incident = await runInTransaction(async () => {
      const created = await db().dataBreachIncident.create({
        data: {
          tenantId: input.tenantId,
          title: input.title,
          severity: input.severity,
          status: BreachStatus.DETECTED,
          description: input.description,
          affectedRecordCount: input.affectedRecordCount ?? null,
          detectedAt,
          ndpcNotificationDueAt,
          reportedByUserId: input.reportedByUserId,
        },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.reportedByUserId,
        action: AuditAction.CREATE,
        entityType: "DataBreachIncident",
        entityId: created.id,
        summary: `Breach incident reported: ${input.title} (${input.severity})`,
      });

      return created;
    });

    eventBus.emit("compliance.breach.reported", {
      tenantId: input.tenantId,
      incidentId: incident.id,
      title: incident.title,
      severity: incident.severity,
      ndpcNotificationDueAt: ndpcNotificationDueAt.toISOString(),
    });

    return incident;
  }

  async updateBreachIncident(input: {
    tenantId: string;
    incidentId: string;
    status: BreachStatus;
    containmentNotes?: string;
    actorUserId: string;
  }) {
    const existing = await db().dataBreachIncident.findFirst({
      where: { id: input.incidentId, tenantId: input.tenantId },
    });
    if (!existing) throw new NotFoundError("Breach incident not found");

    return db().dataBreachIncident.update({
      where: { id: existing.id },
      data: {
        status: input.status,
        ...(input.containmentNotes !== undefined
          ? { containmentNotes: input.containmentNotes }
          : {}),
        ...(input.status === BreachStatus.NOTIFIED_NDPC && !existing.ndpcNotifiedAt
          ? { ndpcNotifiedAt: new Date() }
          : {}),
      },
    });
  }

  async listBreachIncidents(tenantId: string) {
    return db().dataBreachIncident.findMany({
      where: { tenantId },
      orderBy: { detectedAt: "desc" },
    });
  }

  async getComplianceDashboard(tenantId: string) {
    const [
      activeKey,
      totalPatients,
      encryptedPatients,
      totalActiveStaff,
      mfaEnabledStaff,
      pendingDsrs,
      overdueDsrs,
      activeBreakGlassCount,
      openBreaches,
      auditIntegrity,
    ] = await Promise.all([
      db().tenantEncryptionKey.findFirst({
        where: { tenantId, isActive: true },
        select: { keyVersion: true, kmsKeyId: true, createdAt: true },
      }),
      db().patient.count({ where: { tenantId, deletedAt: null } }),
      db().patient.count({
        where: { tenantId, deletedAt: null, encryptionKeyVersion: { not: null } },
      }),
      db().membership.count({
        where: { tenantId, status: "ACTIVE", deletedAt: null },
      }),
      db().membership.count({
        where: {
          tenantId,
          status: "ACTIVE",
          deletedAt: null,
          user: { mfaEnabled: true },
        },
      }),
      db().dataSubjectRequest.count({
        where: {
          tenantId,
          status: { in: [DataSubjectRequestStatus.PENDING, DataSubjectRequestStatus.IN_PROGRESS] },
        },
      }),
      db().dataSubjectRequest.count({
        where: {
          tenantId,
          status: { in: [DataSubjectRequestStatus.PENDING, DataSubjectRequestStatus.IN_PROGRESS] },
          dueAt: { lt: new Date() },
        },
      }),
      db().breakGlassAccess.count({
        where: { tenantId, revokedAt: null, expiresAt: { gt: new Date() } },
      }),
      db().dataBreachIncident.count({
        where: { tenantId, status: { not: BreachStatus.CLOSED } },
      }),
      auditService.verifyHashChain(tenantId, 250),
    ]);

    return {
      encryption: {
        activeKeyVersion: activeKey?.keyVersion ?? null,
        kmsKeyId: activeKey?.kmsKeyId ?? null,
        totalPatients,
        encryptedPatients,
      },
      mfaCoverage: {
        totalActiveStaff,
        mfaEnabledStaff,
        coveragePercent:
          totalActiveStaff > 0
            ? Math.round((mfaEnabledStaff / totalActiveStaff) * 100)
            : 0,
      },
      dataSubjectRequests: { pendingDsrs, overdueDsrs },
      activeBreakGlassCount,
      openBreaches,
      auditIntegrity,
    };
  }
}

export const retentionAndBreachService = new RetentionAndBreachService();
