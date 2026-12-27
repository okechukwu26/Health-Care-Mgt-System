import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import {
  AuditAction,
  BreachSeverity,
  BreachStatus,
  DataSubjectRequestType,
} from "../../generated/prisma/enums";
import { AuthContext } from "../../types/express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import { successHandler } from "../../shared/middleware/successHandler";
import { tenantScope } from "../../shared/middleware/tenantScope.middleware";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { mfaService } from "./mfa.service";
import { auditService } from "./audit.service";
import { buildRbacContext, rbacPolicyService } from "./rbac-policy.service";
import { complianceCrypto } from "./crypto.service";
import { createPresignedS3GetUrl } from "./s3-private.service";
import { consentAndDsrService } from "./consent-dsr.service";
import { retentionAndBreachService } from "./retention-breach.service";

const router = Router();
router.use(authenticate, tenantScope);

const mfaCodeSchema = z.object({
  code: z.string().trim().min(6).max(16),
});

const breakGlassSchema = z.object({
  patientId: z.string().uuid(),
  reason: z.string().trim().min(10).max(1000),
  durationMinutes: z.number().int().min(15).max(240).optional(),
});

const consentSchema = z.object({
  patientId: z.string().uuid(),
  purpose: z.string().trim().min(2).max(255),
  scope: z.string().trim().min(2).max(255),
  notes: z.string().trim().max(1000).optional(),
});

const dsrCreateSchema = z.object({
  patientId: z.string().uuid(),
  type: z.nativeEnum(DataSubjectRequestType),
  requestedByEmail: z.string().email().optional(),
  details: z.string().trim().max(2000).optional(),
});

const dsrResolveSchema = z.object({
  action: z.enum(["COMPLETE", "REJECT"]),
  responseSummary: z.string().trim().max(2000).optional(),
  legalBasis: z.string().trim().max(1000).optional(),
});

const retentionPolicySchema = z.object({
  recordType: z.string().trim().min(2).max(100),
  retentionDays: z.number().int().min(1).max(36500),
  autoPurge: z.boolean().default(false),
  anonymizeOnErasure: z.boolean().default(true),
});

const legalHoldSchema = z.object({
  legalHold: z.boolean(),
  reason: z.string().trim().max(1000).optional(),
});

const breachReportSchema = z.object({
  title: z.string().trim().min(3).max(255),
  severity: z.nativeEnum(BreachSeverity),
  description: z.string().trim().min(10).max(5000),
  affectedRecordCount: z.number().int().min(0).optional(),
});

const breachUpdateSchema = z.object({
  status: z.nativeEnum(BreachStatus),
  containmentNotes: z.string().trim().max(5000).optional(),
});

const presignQuerySchema = z.object({
  key: z.string().min(1),
  expiresIn: z.coerce.number().int().min(60).max(900).optional(),
});

const mfaPasswordSchema = z.object({
  password: z.string().trim().min(6, "Must be at least 6 characters").max(128),
});

const passkeyRegisterOptionsSchema = z.object({
  mode: z.enum(["BIOMETRIC", "PASSKEY"]),
});

const passkeyRegisterVerifySchema = z.object({
  credentialId: z.string().min(1).max(512),
  publicKeySpki: z.string().min(1),
  algorithm: z.number().int(),
  clientDataJSON: z.string().min(1),
  mode: z.enum(["BIOMETRIC", "PASSKEY"]),
  label: z.string().trim().min(1).max(120).optional(),
});

const mfaAssertionSchema = z.object({
  credentialId: z.string().min(1).max(512),
  clientDataJSON: z.string().min(1),
  authenticatorData: z.string().min(1),
  signature: z.string().min(1),
});

const mfaDisableSchema = z.object({
  code: z.string().trim().min(6).max(16).optional(),
  mfaPassword: z.string().trim().min(1).max(128).optional(),
  mfaAssertion: mfaAssertionSchema.optional(),
});

// ── MFA (self-service for authenticated staff) ─────────────────────────────
router.get("/mfa/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const data = await mfaService.getStatus(auth.userId);
    successHandler(res, { data, message: "MFA status retrieved", statusCode: 200 });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/mfa/password",
  validate({ body: mfaPasswordSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.enablePasswordMfa(
        auth.userId,
        req.body.password,
      );
      successHandler(res, {
        data,
        message: "Security password MFA enabled",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/mfa/passkey/register/options",
  validate({ body: passkeyRegisterOptionsSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.createPasskeyRegistrationOptions(
        auth.userId,
        req.body.mode,
        req.header("origin"),
      );
      successHandler(res, {
        data,
        message: "Passkey registration options generated",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/mfa/passkey/register/verify",
  validate({ body: passkeyRegisterVerifySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.verifyPasskeyRegistration(
        auth.userId,
        req.body,
        req.header("origin"),
      );
      successHandler(res, {
        data,
        message:
          req.body.mode === "BIOMETRIC"
            ? "Device biometric MFA enabled"
            : "Passkey MFA enabled",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

router.delete(
  "/mfa/passkey/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.removePasskey(
        auth.userId,
        String(req.params.id),
      );
      successHandler(res, { data, message: "Passkey removed", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.post("/mfa/setup", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = req.auth as AuthContext;
    const data = await mfaService.setupMfa(auth.userId, auth.tenantName);
    successHandler(res, { data, message: "MFA setup initialized", statusCode: 200 });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/mfa/enable",
  validate({ body: mfaCodeSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.enableMfa(auth.userId, req.body.code);
      successHandler(res, { data, message: "MFA enabled", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/mfa/disable",
  validate({ body: mfaDisableSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await mfaService.disableMfa(auth.userId, {
        code: req.body.code,
        mfaPassword: req.body.mfaPassword,
        mfaAssertion: req.body.mfaAssertion,
        originHeader: req.header("origin"),
      });
      successHandler(res, { data, message: "MFA disabled", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

// ── Break-glass emergency access ───────────────────────────────────────────
router.post(
  "/break-glass",
  validatePermission([
    PermissionCode.PatientRead,
    PermissionCode.PatientMedicalRecordRead,
    PermissionCode.EncounterRead,
  ]),
  validate({ body: breakGlassSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ctx = await buildRbacContext(req.auth as AuthContext);
      const data = await rbacPolicyService.grantBreakGlass({
        ctx,
        patientId: req.body.patientId,
        reason: req.body.reason,
        durationMinutes: req.body.durationMinutes,
      });
      successHandler(res, { data, message: "Break-glass access granted", statusCode: 201 });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/break-glass/:id/revoke",
  validatePermission(PermissionCode.AuditLogRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await rbacPolicyService.revokeBreakGlass(
        tenantId,
        String(req.params.id),
      );
      successHandler(res, { data, message: "Break-glass access revoked", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

// ── Audit logs & patient access history ────────────────────────────────────
router.get(
  "/audit-logs",
  validatePermission(PermissionCode.AuditLogRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await auditService.queryLogs(tenantId, {
        ...(req.query.entityType ? { entityType: String(req.query.entityType) } : {}),
        ...(req.query.entityId ? { entityId: String(req.query.entityId) } : {}),
        ...(req.query.actorUserId ? { actorUserId: String(req.query.actorUserId) } : {}),
        ...(req.query.action ? { action: String(req.query.action) as AuditAction } : {}),
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 25,
      });
      successHandler(res, { data, message: "Audit logs retrieved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/patients/:patientId/access-history",
  validatePermission(PermissionCode.AuditLogRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await auditService.getPatientAccessHistory(
        tenantId,
        String(req.params.patientId),
        req.query.page ? Number(req.query.page) : 1,
        req.query.limit ? Number(req.query.limit) : 25,
      );
      successHandler(res, {
        data,
        message: "Patient access history retrieved",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/audit-logs/verify",
  validatePermission(PermissionCode.AuditLogRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await auditService.verifyHashChain(tenantId);
      successHandler(res, { data, message: "Audit hash chain verified", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

// ── Encryption key rotation & S3 pre-signed download ───────────────────────
router.post(
  "/encryption/rotate",
  validatePermission(PermissionCode.SystemSettingsManage),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const rotated = await complianceCrypto.rotateTenantKey(tenantId);
      const batch = await complianceCrypto.reencryptPatientBatch(tenantId, 100);
      successHandler(res, {
        data: { rotated, batch },
        message: "Tenant encryption key rotated",
        statusCode: 200,
      });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/files/presigned",
  validate({ query: presignQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const key = String(req.query.key);
      const expiresIn = req.query.expiresIn ? Number(req.query.expiresIn) : 300;
      const url = createPresignedS3GetUrl(tenantId, key, expiresIn);
      await auditService.record({
        tenantId,
        actorUserId: userId,
        action: AuditAction.VIEW,
        entityType: "FileAttachment",
        entityId: key,
        summary: "Generated short-lived pre-signed S3 download URL",
      });
      successHandler(res, { data: { url, expiresIn }, message: "Pre-signed URL issued", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

// ── Consents & Data Subject Rights ─────────────────────────────────────────
router.post(
  "/consents",
  validatePermission(PermissionCode.ConsentCreate),
  validate({ body: consentSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await consentAndDsrService.captureConsent({
        tenantId,
        patientId: req.body.patientId,
        purpose: req.body.purpose,
        scope: req.body.scope,
        capturedByUserId: userId,
        notes: req.body.notes,
      });
      successHandler(res, { data, message: "Consent captured", statusCode: 201 });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/consents/:id/withdraw",
  validatePermission(PermissionCode.ConsentRevoke),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await consentAndDsrService.withdrawConsent(
        tenantId,
        String(req.params.id),
        userId,
      );
      successHandler(res, { data, message: "Consent withdrawn", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/patients/:patientId/consents",
  validatePermission(PermissionCode.ConsentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await consentAndDsrService.listPatientConsents(
        tenantId,
        String(req.params.patientId),
      );
      successHandler(res, { data, message: "Consents retrieved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/dsr",
  validatePermission(PermissionCode.PatientRead),
  validate({ body: dsrCreateSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await consentAndDsrService.createDsr({
        tenantId,
        patientId: req.body.patientId,
        type: req.body.type,
        requestedByEmail: req.body.requestedByEmail,
        details: req.body.details,
        actorUserId: userId,
      });
      successHandler(res, { data, message: "DSR created", statusCode: 201 });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/dsr",
  validatePermission(PermissionCode.SystemSettingsRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await consentAndDsrService.listDsrs(tenantId);
      successHandler(res, { data, message: "DSRs retrieved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/dsr/:id/resolve",
  validatePermission(PermissionCode.SystemSettingsManage),
  validate({ body: dsrResolveSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await consentAndDsrService.processDsr({
        tenantId,
        dsrId: String(req.params.id),
        actorUserId: userId,
        action: req.body.action,
        responseSummary: req.body.responseSummary,
        legalBasis: req.body.legalBasis,
      });
      successHandler(res, { data, message: "DSR resolved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

// ── Retention, Legal Hold, Breach Response & Dashboard ─────────────────────
router.put(
  "/retention-policies",
  validatePermission(PermissionCode.SystemSettingsManage),
  validate({ body: retentionPolicySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.upsertRetentionPolicy({
        tenantId,
        recordType: req.body.recordType,
        retentionDays: req.body.retentionDays,
        autoPurge: req.body.autoPurge,
        anonymizeOnErasure: req.body.anonymizeOnErasure,
        actorUserId: userId,
      });
      successHandler(res, { data, message: "Retention policy saved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/patients/:patientId/legal-hold",
  validatePermission(PermissionCode.SystemSettingsManage),
  validate({ body: legalHoldSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.setPatientLegalHold({
        tenantId,
        patientId: String(req.params.patientId),
        legalHold: req.body.legalHold,
        reason: req.body.reason,
        actorUserId: userId,
      });
      successHandler(res, { data, message: "Legal hold updated", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/retention/purge",
  validatePermission(PermissionCode.SystemSettingsManage),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.runRetentionPurge(tenantId);
      successHandler(res, { data, message: "Retention purge completed", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/breaches",
  validatePermission(PermissionCode.SystemSettingsManage),
  validate({ body: breachReportSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.reportBreachIncident({
        tenantId,
        title: req.body.title,
        severity: req.body.severity,
        description: req.body.description,
        affectedRecordCount: req.body.affectedRecordCount,
        reportedByUserId: userId,
      });
      successHandler(res, { data, message: "Breach incident logged", statusCode: 201 });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/breaches/:id",
  validatePermission(PermissionCode.SystemSettingsManage),
  validate({ body: breachUpdateSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.updateBreachIncident({
        tenantId,
        incidentId: String(req.params.id),
        status: req.body.status,
        containmentNotes: req.body.containmentNotes,
        actorUserId: userId,
      });
      successHandler(res, { data, message: "Breach incident updated", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/breaches",
  validatePermission(PermissionCode.SystemSettingsRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.listBreachIncidents(tenantId);
      successHandler(res, { data, message: "Breach incidents retrieved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

router.get(
  "/dashboard",
  validatePermission(PermissionCode.SystemSettingsRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await retentionAndBreachService.getComplianceDashboard(tenantId);
      successHandler(res, { data, message: "Compliance dashboard retrieved", statusCode: 200 });
    } catch (err) {
      next(err);
    }
  },
);

export { router as ComplianceRouter };
