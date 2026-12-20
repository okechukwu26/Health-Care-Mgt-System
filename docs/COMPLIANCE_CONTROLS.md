# VitalCore Compliance & Patient Data Security Controls

## 1. Architecture & Data-Flow Map
- **API Entry**: Express 5 (`src/app.ts`) -> `helmet` (TLS/HSTS/CSP) -> `createRateLimiter` (auth/public) -> `authenticate` (HS256 JWT + `Session` revocation check) -> `tenantScope` (`AsyncLocalStorage` tenant/user/location/requestId).
- **Database**: MySQL via Prisma Client (`src/shared/kernel/prisma.ts`) with `$extends` central tenant scoping (`TENANT_SCOPED_MODELS`) + `runInTransaction` atomic transactions.
- **Storage**: Private S3 uploads prefixed by `tenants/<tenantId>/documents/...` (`src/config/upload/s3Upload.ts`) accessed via short-lived SigV4 pre-signed URLs (`GET /api/v1/compliance/files/presigned`).

## 2. Field Sensitivity Classification
- **Unencrypted Searchable Names**: `Patient.firstName`, `lastName`, `otherNames` (per product decision to preserve partial-match search).
- **Encrypted / Blind-Indexed Fields**: `Patient.nationalIdEnc`, `nationalIdHash`, `phoneHash`, `emailHash`, `encryptionKeyVersion` (`TenantEncryptionKey` per-tenant AES-256-GCM DEKs).
- **Clinical Free Text & Sensitive Categories**: `Encounter` (`chiefComplaint`, `history`, `examinationNotes`, `assessment`, `plan`), `Diagnoses`, `LabOrder` tagged with `SensitivityCategory` (`STANDARD`, `MENTAL_HEALTH`, `HIV_STATUS`, `REPRODUCTIVE`).

## 3. NDPA 2023 & HIPAA Security Rule Controls Matrix

| Control Area | NDPA 2023 Reference | HIPAA Security Rule | Implementation |
|---|---|---|---|
| **Tenant Isolation** | Sec. 24(1)(d), Sec. 39 | §164.312(a)(1) Access Control | Central Prisma `$extends` (`applyTenantFilterToArgs`) + `tenantScope` ALS |
| **Access Control & Break-Glass** | Sec. 30 (Sensitive Personal Data) | §164.312(a)(2)(ii) Emergency Access | `RbacPolicyService`, `rbacCache`, location check, time-limited `BreakGlassAccess` + `eventBus` alert |
| **Encryption & Blind Indexing** | Sec. 39(2)(a) | §164.312(a)(2)(iv), (e)(1) | Per-tenant AES-256-GCM DEKs (`ComplianceCryptoService`), HMAC blind indexes, `POST /api/v1/compliance/encryption/rotate` |
| **Audit Controls & Integrity** | Sec. 39(2) | §164.312(b), (c)(1) | Append-only `AuditLog` with SHA-256 hash chain (`prevHash`/`entryHash`), PII redaction (`redactPii`), `GET /api/v1/compliance/audit-logs/verify` |
| **Consent & DSR** | Sec. 25, Sec. 34–36 | §164.524 / §164.526 | `PatientConsent` & `DataSubjectRequest` (30-day SLA, clinical retention anonymization override) |
| **Retention & Legal Hold** | Sec. 24(1)(e) | §164.530(j) | `RetentionPolicy`, `Patient.legalHold`, `POST /api/v1/compliance/retention/purge` |
| **Auth & Breach Notification** | Sec. 40 (72-hr NDPC notification) | §164.308(a)(5)–(6), §164.312(d) | TOTP MFA (`mfaService`), 5-attempt lockout, session revocation on role change, `DataBreachIncident` |

## 4. Operations & Residual Risks
- **DB Immutability**: Run `REVOKE UPDATE, DELETE ON healthcare_mgt_system.AuditLog FROM '<app_db_user>'@'%';` in production MySQL so the database enforces append-only audit logs.
- **KMS**: Set `AWS_KMS_KEY_ID`, `COMPLIANCE_MASTER_KEY`, and `BLIND_INDEX_KEY` in production secrets manager (dev uses deterministic local wrapping fallback).
- **Residual Risks**: In-memory `rbacCache` and `readBurstCounter` are per-process (back with Redis for multi-instance Lambda/container deployments); `Patient.phone` / `email` existing rows require running `POST /api/v1/compliance/encryption/rotate` or batch re-encryption to populate blind indexes.
