process.env.DATABASE_URL ??= "mysql://test:test@localhost:3306/test";

import test from "node:test";
import assert from "node:assert/strict";
import { toPatientDto, maskPhone, maskEmail } from "../modules/compliance/dto-masking.service";
import {
  buildTenantS3Key,
  createPresignedS3GetUrl,
  scanFileBuffer,
} from "../modules/compliance/s3-private.service";
import { PermissionCode } from "../modules/role/permission.enum";
import { SensitivityCategory } from "../generated/prisma/enums";
import crypto from "node:crypto";

test("Central tenant scoping injects tenantId and blocks cross-tenant reads/writes", async () => {
  const { applyTenantFilterToArgs } = await import("../shared/kernel/prisma");
  const scopedRead = applyTenantFilterToArgs("Patient", "findMany", { where: { status: "ACTIVE" } }, "tenant-a");
  assert.equal(scopedRead.where.tenantId, "tenant-a");

  assert.throws(
    () => applyTenantFilterToArgs("Patient", "findMany", { where: { tenantId: "tenant-b" } }, "tenant-a"),
    /Cross-tenant access denied/,
  );

  assert.throws(
    () => applyTenantFilterToArgs("Encounter", "create", { data: { tenantId: "tenant-b" } }, "tenant-a"),
    /Cross-tenant write denied/,
  );
});

test("TOTP MFA generates valid 6-digit codes and rejects tampered codes", async () => {
  const { base32Encode, generateTotpCode, verifyTotpCode } = await import("../modules/compliance/mfa.service");
  const secret = base32Encode(crypto.randomBytes(20));
  const code = generateTotpCode(secret);
  assert.match(code, /^\d{6}$/);
  assert.equal(verifyTotpCode(secret, code), true);
  assert.equal(verifyTotpCode(secret, "000000"), false);
});

test("Blind index is tenant-isolated and redactPii masks sensitive fields", async () => {
  const { complianceCrypto, redactPii } = await import("../modules/compliance/crypto.service");
  const idxA = complianceCrypto.computeBlindIndex("tenant-a", "+2348012345678");
  const idxB = complianceCrypto.computeBlindIndex("tenant-b", "+2348012345678");
  assert.ok(idxA && idxB);
  assert.notEqual(idxA, idxB);

  const scrubbed = redactPii({
    firstName: "Adaeze",
    phone: "+2348012345678",
    chiefComplaint: "Chest pain",
  });
  assert.equal(scrubbed.firstName, "Adaeze");
  assert.match(scrubbed.phone, /^\[REDACTED:[a-f0-9]{8}\]$/);
  assert.match(scrubbed.chiefComplaint, /^\[REDACTED:[a-f0-9]{8}\]$/);
});

test("Audit hash chain detects record tampering", async () => {
  const { computeAuditEntryHash } = await import("../modules/compliance/audit.service");
  const h1 = computeAuditEntryHash({
    prevHash: "GENESIS",
    tenantId: "t1",
    actorUserId: "u1",
    action: "VIEW",
    entityType: "Patient",
    entityId: "p1",
    createdAtIso: "2026-12-20T10:00:00.000Z",
    summary: "Viewed chart",
  });
  const tampered = computeAuditEntryHash({
    prevHash: "GENESIS",
    tenantId: "t1",
    actorUserId: "u1",
    action: "DELETE",
    entityType: "Patient",
    entityId: "p1",
    createdAtIso: "2026-12-20T10:00:00.000Z",
    summary: "Viewed chart",
  });
  assert.notEqual(h1, tampered);
});

test("RbacPolicyService enforces permissions, location scope, and sensitive categories", async () => {
  const { RbacPolicyService } = await import("../modules/compliance/rbac-policy.service");
  const policy = new RbacPolicyService();
  const ctx = {
    tenantId: "t1",
    userId: "u1",
    membershipId: "m1",
    isSuperAdmin: false,
    assignedLocationId: "loc-1",
    permissions: new Set<string>([PermissionCode.PatientRead]),
  };

  policy.assertPermission(ctx, PermissionCode.PatientRead);
  assert.throws(() => policy.assertPermission(ctx, PermissionCode.PatientExport), /Missing required permission/);

  policy.assertLocationAccess(ctx, "loc-1");
  assert.throws(() => policy.assertLocationAccess(ctx, "loc-2"), /different facility location/);

  // Sensitive category blocked without permission or break-glass
  (policy as any).hasActiveBreakGlass = async () => false;
  await assert.rejects(
    () => policy.assertSensitiveCategoryAccess(ctx, SensitivityCategory.HIV_STATUS, "p1"),
    /requires explicit authorization or break-glass/,
  );

  // Allowed when break-glass is active
  (policy as any).hasActiveBreakGlass = async () => true;
  await policy.assertSensitiveCategoryAccess(ctx, SensitivityCategory.HIV_STATUS, "p1");
});

test("DTO masking hides full PII in list views and omits clinical fields when unauthorized", () => {
  const patient = {
    id: "p1",
    tenantId: "t1",
    medicalRecordNo: "MRN-001",
    firstName: "Adaeze",
    lastName: "Okafor",
    status: "ACTIVE",
    phone: "+2348012345678",
    email: "adaeze@example.com",
    address: "12 Marina Rd",
    bloodGroup: "O+",
    genotype: "AA",
  };
  const frontDeskCtx = {
    tenantId: "t1",
    userId: "u1",
    membershipId: "m1",
    isSuperAdmin: false,
    assignedLocationId: null,
    permissions: new Set<string>([PermissionCode.PatientRead]),
  };

  const masked = toPatientDto(patient, frontDeskCtx, { isList: true });
  assert.equal(masked.firstName, "Adaeze");
  assert.equal(masked.phone, maskPhone(patient.phone));
  assert.equal(masked.email, maskEmail(patient.email));
  assert.equal(masked.address, null);
  assert.equal(masked.bloodGroup, undefined);
});

test("Private S3 enforces tenant key prefixes, short-lived URLs, and AV/magic-byte scanning", async () => {
  const key = buildTenantS3Key("tenant-a", "scans", "xray.pdf");
  assert.ok(key.startsWith("tenants/tenant-a/scans/"));

  const url = createPresignedS3GetUrl("tenant-a", key, 300);
  assert.ok(url.includes("X-Amz-Algorithm=AWS4-HMAC-SHA256"));
  assert.ok(url.includes("X-Amz-Expires=300"));

  assert.throws(
    () => createPresignedS3GetUrl("tenant-b", key, 300),
    /Cross-tenant file key access denied/,
  );

  const eicarScan = await scanFileBuffer(
    Buffer.from("X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*"),
    "application/pdf",
  );
  assert.equal(eicarScan.clean, false);

  const badPdf = await scanFileBuffer(Buffer.from("not-a-pdf"), "application/pdf");
  assert.equal(badPdf.clean, false);

  const goodPdf = await scanFileBuffer(Buffer.from("%PDF-1.7 sample"), "application/pdf");
  assert.equal(goodPdf.clean, true);
});
