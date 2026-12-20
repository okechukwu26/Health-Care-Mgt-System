import {
  AuditAction,
  ConsentStatus,
  DataSubjectRequestStatus,
  DataSubjectRequestType,
} from "../../generated/prisma/enums";
import { db, runInTransaction } from "../../shared/kernel/prisma";
import { NotFoundError, BadRequestError } from "../../errors";
import { auditService } from "./audit.service";

const DEFAULT_ADULT_RETENTION_DAYS = 7 * 365; // 7 years clinical minimum

export class ConsentAndDsrService {
  async captureConsent(input: {
    tenantId: string;
    patientId: string;
    purpose: string;
    scope: string;
    capturedByUserId: string;
    notes?: string;
  }) {
    const patient = await db().patient.findFirst({
      where: { id: input.patientId, tenantId: input.tenantId, deletedAt: null },
      select: { id: true },
    });
    if (!patient) throw new NotFoundError("Patient not found");

    return runInTransaction(async () => {
      const consent = await db().patientConsent.create({
        data: {
          tenantId: input.tenantId,
          patientId: input.patientId,
          purpose: input.purpose,
          scope: input.scope,
          status: ConsentStatus.GRANTED,
          capturedByUserId: input.capturedByUserId,
          notes: input.notes ?? null,
        },
      });
      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.capturedByUserId,
        action: AuditAction.CREATE,
        entityType: "PatientConsent",
        entityId: consent.id,
        summary: `Consent granted for ${input.purpose}`,
        after: { purpose: input.purpose, scope: input.scope },
      });
      return consent;
    });
  }

  async withdrawConsent(tenantId: string, consentId: string, actorUserId: string) {
    const existing = await db().patientConsent.findFirst({
      where: { id: consentId, tenantId },
    });
    if (!existing) throw new NotFoundError("Consent record not found");

    return runInTransaction(async () => {
      const updated = await db().patientConsent.update({
        where: { id: consentId },
        data: { status: ConsentStatus.WITHDRAWN, withdrawnAt: new Date() },
      });
      await auditService.record({
        tenantId,
        actorUserId,
        action: AuditAction.UPDATE,
        entityType: "PatientConsent",
        entityId: consentId,
        summary: `Consent withdrawn for ${existing.purpose}`,
        before: { status: existing.status },
        after: { status: ConsentStatus.WITHDRAWN },
      });
      return updated;
    });
  }

  async listPatientConsents(tenantId: string, patientId: string) {
    return db().patientConsent.findMany({
      where: { tenantId, patientId },
      orderBy: { createdAt: "desc" },
    });
  }

  async createDsr(input: {
    tenantId: string;
    patientId: string;
    type: DataSubjectRequestType;
    requestedByEmail?: string;
    details?: string;
    actorUserId: string;
  }) {
    const patient = await db().patient.findFirst({
      where: { id: input.patientId, tenantId: input.tenantId },
      select: { id: true },
    });
    if (!patient) throw new NotFoundError("Patient not found");

    const dueAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // NDPA 30-day window
    const dsr = await db().dataSubjectRequest.create({
      data: {
        tenantId: input.tenantId,
        patientId: input.patientId,
        type: input.type,
        status: DataSubjectRequestStatus.PENDING,
        requestedByEmail: input.requestedByEmail ?? null,
        details: input.details ?? null,
        dueAt,
      },
    });

    await auditService.record({
      tenantId: input.tenantId,
      actorUserId: input.actorUserId,
      action: AuditAction.CREATE,
      entityType: "DataSubjectRequest",
      entityId: dsr.id,
      summary: `DSR (${input.type}) created for patient ${input.patientId}`,
    });

    return dsr;
  }

  async listDsrs(tenantId: string, status?: DataSubjectRequestStatus) {
    return db().dataSubjectRequest.findMany({
      where: { tenantId, ...(status ? { status } : {}) },
      orderBy: [{ dueAt: "asc" }, { createdAt: "desc" }],
    });
  }

  /**
   * Processes a DSR. For ERASURE: checks legal hold and clinical retention;
   * if clinical retention overrides full deletion, anonymizes PII and marks
   * status RESTRICTED_CLINICAL with legal basis recorded.
   */
  async processDsr(input: {
    tenantId: string;
    dsrId: string;
    actorUserId: string;
    action: "COMPLETE" | "REJECT";
    responseSummary?: string;
    legalBasis?: string;
  }) {
    const dsr = await db().dataSubjectRequest.findFirst({
      where: { id: input.dsrId, tenantId: input.tenantId },
    });
    if (!dsr) throw new NotFoundError("Data subject request not found");
    if (
      dsr.status === DataSubjectRequestStatus.COMPLETED ||
      dsr.status === DataSubjectRequestStatus.REJECTED ||
      dsr.status === DataSubjectRequestStatus.RESTRICTED_CLINICAL
    ) {
      throw new BadRequestError("Data subject request is already resolved");
    }

    return runInTransaction(async () => {
      let nextStatus: DataSubjectRequestStatus =
        input.action === "REJECT"
          ? DataSubjectRequestStatus.REJECTED
          : DataSubjectRequestStatus.COMPLETED;
      let legalBasis = input.legalBasis ?? null;

      if (input.action === "COMPLETE" && dsr.type === DataSubjectRequestType.ERASURE) {
        const patient = await db().patient.findFirst({
          where: { id: dsr.patientId, tenantId: input.tenantId },
          select: { id: true, legalHold: true, createdAt: true },
        });
        if (!patient) throw new NotFoundError("Patient not found");
        if (patient.legalHold) {
          throw new BadRequestError(
            "Cannot erase or anonymize patient record while legal hold is active",
          );
        }

        const policy = await db().retentionPolicy.findUnique({
          where: {
            tenantId_recordType: {
              tenantId: input.tenantId,
              recordType: "CLINICAL_RECORD",
            },
          },
        });
        const retentionDays = policy?.retentionDays ?? DEFAULT_ADULT_RETENTION_DAYS;
        const retentionExpiry = new Date(
          patient.createdAt.getTime() + retentionDays * 86_400_000,
        );

        const encounterCount = await db().encounter.count({
          where: { tenantId: input.tenantId, patientId: patient.id },
        });

        if (encounterCount > 0 && retentionExpiry > new Date()) {
          await db().patient.update({
            where: { id: patient.id },
            data: {
              firstName: "Anonymized",
              lastName: "Patient",
              otherNames: null,
              email: null,
              phone: null,
              address: null,
              nationalIdEnc: null,
              nationalIdHash: null,
              phoneHash: null,
              emailHash: null,
              patientImage: null,
              anonymizedAt: new Date(),
              status: "INACTIVE",
            },
          });
          nextStatus = DataSubjectRequestStatus.RESTRICTED_CLINICAL;
          legalBasis =
            legalBasis ||
            `NDPA 2023 statutory clinical retention (${retentionDays} days); direct PII anonymized while preserving clinical history.`;

          await auditService.record({
            tenantId: input.tenantId,
            actorUserId: input.actorUserId,
            action: AuditAction.ANONYMIZE,
            entityType: "Patient",
            entityId: patient.id,
            summary: "Patient PII anonymized under clinical retention override",
            reason: legalBasis,
          });
        }
      }

      const updated = await db().dataSubjectRequest.update({
        where: { id: dsr.id },
        data: {
          status: nextStatus,
          legalBasis,
          responseSummary: input.responseSummary ?? null,
          completedAt: new Date(),
          handledByUserId: input.actorUserId,
        },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.actorUserId,
        action: AuditAction.UPDATE,
        entityType: "DataSubjectRequest",
        entityId: dsr.id,
        summary: `DSR resolved with status ${nextStatus}`,
      });

      return updated;
    });
  }
}

export const consentAndDsrService = new ConsentAndDsrService();
