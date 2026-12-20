import crypto from "node:crypto";
import { db, runInTransaction } from "../../shared/kernel/prisma";

const SENSITIVE_KEYS = new Set([
  "password",
  "passwordHash",
  "token",
  "accessToken",
  "refreshToken",
  "mfaSecretEnc",
  "nationalId",
  "nationalIdEnc",
  "phone",
  "email",
  "address",
  "chiefComplaint",
  "history",
  "examinationNotes",
  "assessment",
  "plan",
  "notes",
  "authorizationCode",
]);

/**
 * Redacts PII / sensitive clinical / secret keys recursively before writing
 * to application logs or audit `before`/`after` snapshots.
 */
export function redactPii<T>(value: T): T {
  if (value === null || value === undefined) return value;
  if (typeof value !== "object") return value;
  if (Array.isArray(value)) {
    return value.map((item) => redactPii(item)) as unknown as T;
  }

  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (SENSITIVE_KEYS.has(k)) {
      if (typeof v === "string" && v.length > 0) {
        out[k] = `[REDACTED:${crypto.createHash("sha256").update(v).digest("hex").slice(0, 8)}]`;
      } else {
        out[k] = "[REDACTED]";
      }
    } else if (v && typeof v === "object") {
      out[k] = redactPii(v);
    } else {
      out[k] = v;
    }
  }
  return out as T;
}

function getMasterWrappingKey(): Buffer {
  const secret =
    process.env.COMPLIANCE_MASTER_KEY ||
    process.env.JWT_AUTH_SECRET ||
    "dev-only-local-master-key-32bytes!";
  return crypto.createHash("sha256").update(secret).digest();
}

function wrapDekLocal(dek: Buffer): string {
  const key = getMasterWrappingKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(dek), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `local:${iv.toString("base64")}:${tag.toString("base64")}:${enc.toString("base64")}`;
}

function unwrapDekLocal(wrapped: string): Buffer {
  const parts = wrapped.split(":");
  if (parts.length !== 4 || parts[0] !== "local") {
    throw new Error("Unsupported DEK wrapping format");
  }
  const key = getMasterWrappingKey();
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(parts[1]!, "base64"),
  );
  decipher.setAuthTag(Buffer.from(parts[2]!, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(parts[3]!, "base64")),
    decipher.final(),
  ]);
}

export class ComplianceCryptoService {
  private dekCache = new Map<string, Buffer>();

  /**
   * Computes a deterministic HMAC-SHA256 blind index for exact-match lookups
   * on encrypted columns (e.g. phone, email, nationalId).
   */
  computeBlindIndex(tenantId: string, value: string | null | undefined): string | null {
    if (!value) return null;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return null;
    const hmacKey =
      process.env.BLIND_INDEX_KEY ||
      process.env.COMPLIANCE_MASTER_KEY ||
      "dev-only-blind-index-key";
    return crypto
      .createHmac("sha256", hmacKey)
      .update(`${tenantId}:${normalized}`)
      .digest("hex");
  }

  async getOrCreateActiveDek(
    tenantId: string,
  ): Promise<{ keyVersion: number; dek: Buffer }> {
    const active = await db().tenantEncryptionKey.findFirst({
      where: { tenantId, isActive: true },
      orderBy: { keyVersion: "desc" },
    });

    if (active) {
      const cacheKey = `${tenantId}:${active.keyVersion}`;
      const cached = this.dekCache.get(cacheKey);
      if (cached) return { keyVersion: active.keyVersion, dek: cached };

      const dek = unwrapDekLocal(active.encryptedDek);
      this.dekCache.set(cacheKey, dek);
      return { keyVersion: active.keyVersion, dek };
    }

    const dek = crypto.randomBytes(32);
    const created = await db().tenantEncryptionKey.create({
      data: {
        tenantId,
        keyVersion: 1,
        encryptedDek: wrapDekLocal(dek),
        kmsKeyId: process.env.AWS_KMS_KEY_ID || "local-master-key",
        algorithm: "aes-256-gcm",
        isActive: true,
      },
    });
    this.dekCache.set(`${tenantId}:1`, dek);
    return { keyVersion: created.keyVersion, dek };
  }

  async getDekByVersion(tenantId: string, keyVersion: number): Promise<Buffer> {
    const cacheKey = `${tenantId}:${keyVersion}`;
    const cached = this.dekCache.get(cacheKey);
    if (cached) return cached;

    const row = await db().tenantEncryptionKey.findUnique({
      where: { tenantId_keyVersion: { tenantId, keyVersion } },
    });
    if (!row) {
      throw new Error(`Encryption key v${keyVersion} not found for tenant ${tenantId}`);
    }
    const dek = unwrapDekLocal(row.encryptedDek);
    this.dekCache.set(cacheKey, dek);
    return dek;
  }

  async encryptField(
    tenantId: string,
    plaintext: string | null | undefined,
  ): Promise<{ ciphertext: string | null; keyVersion: number | null }> {
    if (!plaintext) return { ciphertext: null, keyVersion: null };
    const { keyVersion, dek } = await this.getOrCreateActiveDek(tenantId);
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv("aes-256-gcm", dek, iv);
    const enc = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();
    return {
      ciphertext: `v${keyVersion}:${iv.toString("base64")}:${tag.toString("base64")}:${enc.toString("base64")}`,
      keyVersion,
    };
  }

  async decryptField(
    tenantId: string,
    ciphertext: string | null | undefined,
  ): Promise<string | null> {
    if (!ciphertext) return null;
    if (!ciphertext.startsWith("v")) return ciphertext;
    const parts = ciphertext.split(":");
    if (parts.length !== 4) return ciphertext;

    const version = Number(parts[0]!.slice(1));
    if (!Number.isFinite(version)) return ciphertext;

    const dek = await this.getDekByVersion(tenantId, version);
    const decipher = crypto.createDecipheriv(
      "aes-256-gcm",
      dek,
      Buffer.from(parts[1]!, "base64"),
    );
    decipher.setAuthTag(Buffer.from(parts[2]!, "base64"));
    return Buffer.concat([
      decipher.update(Buffer.from(parts[3]!, "base64")),
      decipher.final(),
    ]).toString("utf8");
  }

  /**
   * Rotates a tenant's DEK by creating a new active key version while keeping
   * older versions available for decrypting historical rows until re-encrypted.
   */
  async rotateTenantKey(tenantId: string) {
    return runInTransaction(async () => {
      const latest = await db().tenantEncryptionKey.findFirst({
        where: { tenantId },
        orderBy: { keyVersion: "desc" },
      });
      const nextVersion = (latest?.keyVersion ?? 0) + 1;

      await db().tenantEncryptionKey.updateMany({
        where: { tenantId, isActive: true },
        data: { isActive: false, rotatedAt: new Date() },
      });

      const newDek = crypto.randomBytes(32);
      const created = await db().tenantEncryptionKey.create({
        data: {
          tenantId,
          keyVersion: nextVersion,
          encryptedDek: wrapDekLocal(newDek),
          kmsKeyId: process.env.AWS_KMS_KEY_ID || "local-master-key",
          algorithm: "aes-256-gcm",
          isActive: true,
        },
      });
      this.dekCache.set(`${tenantId}:${nextVersion}`, newDek);
      return { keyVersion: created.keyVersion, kmsKeyId: created.kmsKeyId };
    });
  }

  /**
   * Re-encrypts patient blind indexes and nationalIdEnc to the latest active DEK.
   */
  async reencryptPatientBatch(tenantId: string, batchSize = 100) {
    const { keyVersion } = await this.getOrCreateActiveDek(tenantId);
    const candidates = await db().patient.findMany({
      where: {
        tenantId,
        deletedAt: null,
        OR: [
          { encryptionKeyVersion: null },
          { encryptionKeyVersion: { lt: keyVersion } },
        ],
      },
      take: batchSize,
      select: {
        id: true,
        phone: true,
        email: true,
        nationalIdEnc: true,
        encryptionKeyVersion: true,
      },
    });

    let updated = 0;
    for (const p of candidates) {
      let nextNationalIdEnc = p.nationalIdEnc;
      if (p.nationalIdEnc) {
        const plain = await this.decryptField(tenantId, p.nationalIdEnc);
        const reenc = await this.encryptField(tenantId, plain);
        nextNationalIdEnc = reenc.ciphertext;
      }
      await db().patient.update({
        where: { id: p.id },
        data: {
          phoneHash: this.computeBlindIndex(tenantId, p.phone),
          emailHash: this.computeBlindIndex(tenantId, p.email),
          nationalIdEnc: nextNationalIdEnc,
          encryptionKeyVersion: keyVersion,
        },
      });
      updated += 1;
    }

    return { processed: updated, targetKeyVersion: keyVersion };
  }
}

export const complianceCrypto = new ComplianceCryptoService();
