import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { v7 as uuidv7 } from "uuid";
import { db } from "../../shared/kernel/prisma";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../../errors";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const CHALLENGE_TTL_MS = 5 * 60 * 1000;

export type MfaMethod = "BIOMETRIC" | "PASSKEY" | "PASSWORD" | "TOTP";

export interface WebAuthnAssertionInput {
  credentialId: string;
  clientDataJSON: string;
  authenticatorData: string;
  signature: string;
}

export interface PasskeyRegisterVerifyInput {
  credentialId: string;
  publicKeySpki: string;
  algorithm: number;
  clientDataJSON: string;
  mode: "BIOMETRIC" | "PASSKEY";
  label?: string | undefined;
}

export function base32Encode(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of buffer) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

export function base32Decode(input: string): Buffer {
  const clean = input.replace(/=+$/, "").toUpperCase().replace(/\s+/g, "");
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const char of clean) {
    const idx = BASE32_ALPHABET.indexOf(char);
    if (idx === -1) throw new Error("Invalid base32 character");
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

export function generateTotpCode(
  secretBase32: string,
  timestampMs = Date.now(),
  stepSec = 30,
): string {
  const key = base32Decode(secretBase32);
  const counter = Math.floor(timestampMs / 1000 / stepSec);
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeBigUInt64BE(BigInt(counter));
  const hmac = crypto.createHmac("sha1", key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1]! & 0x0f;
  const binary =
    ((hmac[offset]! & 0x7f) << 24) |
    ((hmac[offset + 1]! & 0xff) << 16) |
    ((hmac[offset + 2]! & 0xff) << 8) |
    (hmac[offset + 3]! & 0xff);
  return String(binary % 1_000_000).padStart(6, "0");
}

export function verifyTotpCode(
  secretBase32: string,
  code: string,
  windowSteps = 2,
): boolean {
  const cleanCode = code.replace(/\s+/g, "").trim();
  if (!/^\d{6}$/.test(cleanCode)) return false;
  const now = Date.now();
  for (let offset = -windowSteps; offset <= windowSteps; offset++) {
    const expected = generateTotpCode(secretBase32, now + offset * 30_000);
    if (crypto.timingSafeEqual(Buffer.from(cleanCode), Buffer.from(expected))) {
      return true;
    }
  }
  return false;
}

function fromBase64Url(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64");
}

function toBase64Url(buffer: Buffer): string {
  return buffer
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function resolveRpId(originHeader?: string): string {
  if (originHeader) {
    try {
      return new URL(originHeader).hostname;
    } catch {
      // fall through
    }
  }
  const configured = process.env.WEBAUTHN_RP_ID?.trim();
  if (configured) return configured;
  const corsFirst = process.env.CORS_ORIGIN?.split(",")[0]?.trim();
  if (corsFirst) {
    try {
      return new URL(corsFirst).hostname;
    } catch {
      // fall through
    }
  }
  return "localhost";
}

function isOriginAllowed(clientOrigin: string, expectedRpId: string): boolean {
  try {
    const parsed = new URL(clientOrigin);
    if (parsed.hostname === expectedRpId) return true;
    if (
      process.env.NODE_ENV !== "production" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    const allowedOrigins = (process.env.CORS_ORIGIN ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return allowedOrigins.includes(clientOrigin);
  } catch {
    return false;
  }
}

function encryptMfaSecret(plain: string): string {
  const keySource =
    process.env.COMPLIANCE_MASTER_KEY ||
    process.env.JWT_AUTH_SECRET ||
    "dev-only-local-master-key-32bytes!";
  const key = crypto.createHash("sha256").update(keySource).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}:${tag.toString("base64")}:${enc.toString("base64")}`;
}

export function decryptMfaSecret(cipherText: string): string {
  const [ivB64, tagB64, encB64] = cipherText.split(":");
  if (!ivB64 || !tagB64 || !encB64) throw new Error("Invalid MFA secret format");
  const keySource =
    process.env.COMPLIANCE_MASTER_KEY ||
    process.env.JWT_AUTH_SECRET ||
    "dev-only-local-master-key-32bytes!";
  const key = crypto.createHash("sha256").update(keySource).digest();
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(ivB64, "base64"),
  );
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(encB64, "base64")),
    decipher.final(),
  ]).toString("utf8");
}

export class MfaService {
  async getStatus(userId: string) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        mfaEnabled: true,
        mfaMethod: true,
        mfaPasswordHash: true,
        passkeys: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            label: true,
            deviceType: true,
            createdAt: true,
            lastUsedAt: true,
          },
        },
      },
    });
    if (!user) throw new NotFoundError("User not found");

    const hasBiometric = user.passkeys.some((p) => p.deviceType === "BIOMETRIC");
    const hasPasskey = user.passkeys.some((p) => p.deviceType === "PASSKEY");

    return {
      mfaEnabled: user.mfaEnabled,
      mfaMethod: user.mfaMethod,
      hasMfaPassword: Boolean(user.mfaPasswordHash),
      hasBiometric,
      hasPasskey,
      passkeys: user.passkeys,
    };
  }

  async enablePasswordMfa(userId: string, mfaPassword: string) {
    const cleaned = mfaPassword.trim();
    if (cleaned.length < 6) {
      throw new BadRequestError(
        "Security password/PIN must be at least 6 characters",
      );
    }
    const hash = await bcrypt.hash(cleaned, 10);
    await db().user.update({
      where: { id: userId },
      data: {
        mfaPasswordHash: hash,
        mfaEnabled: true,
        mfaMethod: "PASSWORD",
      },
    });
    return this.getStatus(userId);
  }

  async createPasskeyRegistrationOptions(
    userId: string,
    mode: "BIOMETRIC" | "PASSKEY",
    originHeader?: string,
  ) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        passkeys: { select: { credentialId: true } },
      },
    });
    if (!user) throw new NotFoundError("User not found");

    const challenge = toBase64Url(crypto.randomBytes(32));
    const expiresAt = new Date(Date.now() + CHALLENGE_TTL_MS);

    await db().user.update({
      where: { id: userId },
      data: { mfaChallenge: challenge, mfaChallengeExpiresAt: expiresAt },
    });

    const rpId = resolveRpId(originHeader);
    const displayName = `${user.firstName} ${user.lastName}`.trim() || user.email;

    return {
      challenge,
      rp: { name: "VitalCore HMS", id: rpId },
      user: {
        id: toBase64Url(Buffer.from(user.id, "utf8")),
        name: user.email,
        displayName,
      },
      pubKeyCredParams: [
        { alg: -7, type: "public-key" as const },
        { alg: -257, type: "public-key" as const },
      ],
      timeout: 60_000,
      attestation: "none" as const,
      authenticatorSelection:
        mode === "BIOMETRIC"
          ? {
              authenticatorAttachment: "platform" as const,
              userVerification: "required" as const,
              residentKey: "preferred" as const,
            }
          : {
              userVerification: "preferred" as const,
              residentKey: "preferred" as const,
            },
      excludeCredentials: user.passkeys.map((p) => ({
        id: p.credentialId,
        type: "public-key" as const,
      })),
    };
  }

  async verifyPasskeyRegistration(
    userId: string,
    input: PasskeyRegisterVerifyInput,
    originHeader?: string,
  ) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        mfaChallenge: true,
        mfaChallengeExpiresAt: true,
      },
    });
    if (
      !user?.mfaChallenge ||
      !user.mfaChallengeExpiresAt ||
      user.mfaChallengeExpiresAt < new Date()
    ) {
      throw new BadRequestError(
        "Registration session expired. Please try again.",
      );
    }

    const clientDataRaw = fromBase64Url(input.clientDataJSON);
    let clientData: { type?: string; challenge?: string; origin?: string };
    try {
      clientData = JSON.parse(clientDataRaw.toString("utf8"));
    } catch {
      throw new BadRequestError("Invalid WebAuthn clientDataJSON");
    }

    if (clientData.type !== "webauthn.create") {
      throw new BadRequestError("Invalid WebAuthn registration ceremony");
    }
    if (
      !clientData.challenge ||
      !timingSafeStringEqual(clientData.challenge, user.mfaChallenge)
    ) {
      throw new UnauthorizedError("WebAuthn challenge mismatch");
    }

    const rpId = resolveRpId(originHeader);
    if (!clientData.origin || !isOriginAllowed(clientData.origin, rpId)) {
      throw new UnauthorizedError("WebAuthn origin not allowed");
    }

    // Validate SPKI public key bytes
    try {
      const spkiBuf = fromBase64Url(input.publicKeySpki);
      crypto.createPublicKey({ key: spkiBuf, format: "der", type: "spki" });
    } catch {
      throw new BadRequestError(
        "Could not read passkey public key from your browser",
      );
    }

    const defaultLabel =
      input.mode === "BIOMETRIC" ? "Device Fingerprint / Face ID" : "Saved Passkey";
    const label = input.label?.trim() || defaultLabel;

    await db().$transaction([
      db().userPasskey.create({
        data: {
          id: uuidv7(),
          userId,
          credentialId: input.credentialId,
          publicKeySpki: input.publicKeySpki,
          algorithm: input.algorithm || -7,
          deviceType: input.mode,
          label,
        },
      }),
      db().user.update({
        where: { id: userId },
        data: {
          mfaEnabled: true,
          mfaMethod: input.mode,
          mfaChallenge: null,
          mfaChallengeExpiresAt: null,
        },
      }),
    ]);

    return this.getStatus(userId);
  }

  async removePasskey(userId: string, passkeyId: string) {
    const existing = await db().userPasskey.findFirst({
      where: { id: passkeyId, userId },
      select: { id: true },
    });
    if (!existing) throw new NotFoundError("Passkey not found");

    await db().userPasskey.delete({ where: { id: passkeyId } });

    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        mfaPasswordHash: true,
        passkeys: { select: { deviceType: true } },
      },
    });

    const hasRemainingPasskey = (user?.passkeys.length ?? 0) > 0;
    const hasPassword = Boolean(user?.mfaPasswordHash);
    if (!hasRemainingPasskey && !hasPassword) {
      await db().user.update({
        where: { id: userId },
        data: { mfaEnabled: false, mfaMethod: null },
      });
    } else if (!hasRemainingPasskey && hasPassword) {
      await db().user.update({
        where: { id: userId },
        data: { mfaMethod: "PASSWORD" },
      });
    }

    return this.getStatus(userId);
  }

  async createPasskeyAuthOptions(userId: string, originHeader?: string) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        mfaEnabled: true,
        mfaMethod: true,
        mfaPasswordHash: true,
        passkeys: {
          select: { credentialId: true, deviceType: true },
        },
      },
    });
    if (!user) throw new NotFoundError("User not found");

    const challenge = toBase64Url(crypto.randomBytes(32));
    const expiresAt = new Date(Date.now() + CHALLENGE_TTL_MS);

    await db().user.update({
      where: { id: userId },
      data: { mfaChallenge: challenge, mfaChallengeExpiresAt: expiresAt },
    });

    const rpId = resolveRpId(originHeader);
    const hasBiometric = user.passkeys.some((p) => p.deviceType === "BIOMETRIC");
    const hasPasskey = user.passkeys.some((p) => p.deviceType === "PASSKEY");

    return {
      mfaEnabled: user.mfaEnabled,
      mfaMethod: user.mfaMethod,
      hasMfaPassword: Boolean(user.mfaPasswordHash),
      hasBiometric,
      hasPasskey,
      webauthnOptions:
        user.passkeys.length > 0
          ? {
              challenge,
              rpId,
              timeout: 60_000,
              userVerification: hasBiometric
                ? ("required" as const)
                : ("preferred" as const),
              allowCredentials: user.passkeys.map((p) => ({
                id: p.credentialId,
                type: "public-key" as const,
              })),
            }
          : null,
    };
  }

  async verifyPasskeyAssertion(
    userId: string,
    assertion: WebAuthnAssertionInput,
    originHeader?: string,
  ): Promise<boolean> {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        mfaChallenge: true,
        mfaChallengeExpiresAt: true,
      },
    });
    if (
      !user?.mfaChallenge ||
      !user.mfaChallengeExpiresAt ||
      user.mfaChallengeExpiresAt < new Date()
    ) {
      return false;
    }

    const passkey = await db().userPasskey.findFirst({
      where: { userId, credentialId: assertion.credentialId },
    });
    if (!passkey) return false;

    const clientDataRaw = fromBase64Url(assertion.clientDataJSON);
    let clientData: { type?: string; challenge?: string; origin?: string };
    try {
      clientData = JSON.parse(clientDataRaw.toString("utf8"));
    } catch {
      return false;
    }

    if (clientData.type !== "webauthn.get") return false;
    if (
      !clientData.challenge ||
      !timingSafeStringEqual(clientData.challenge, user.mfaChallenge)
    ) {
      return false;
    }

    const rpId = resolveRpId(originHeader);
    if (!clientData.origin || !isOriginAllowed(clientData.origin, rpId)) {
      return false;
    }

    const authDataBuf = fromBase64Url(assertion.authenticatorData);
    if (authDataBuf.length < 37) return false;

    // User Present (UP) flag must be set
    const flags = authDataBuf[32] ?? 0;
    if ((flags & 0x01) === 0) return false;

    const clientDataHash = crypto
      .createHash("sha256")
      .update(clientDataRaw)
      .digest();
    const signedData = Buffer.concat([authDataBuf, clientDataHash]);
    const signatureBuf = fromBase64Url(assertion.signature);

    let verified = false;
    try {
      const publicKey = crypto.createPublicKey({
        key: fromBase64Url(passkey.publicKeySpki),
        format: "der",
        type: "spki",
      });
      verified = crypto.verify(
        "sha256",
        signedData,
        passkey.algorithm === -7
          ? { key: publicKey, dsaEncoding: "der" }
          : publicKey,
        signatureBuf,
      );
    } catch {
      return false;
    }

    if (!verified) return false;

    const nextCounter = BigInt(authDataBuf.readUInt32BE(33));
    await db().$transaction([
      db().userPasskey.update({
        where: { id: passkey.id },
        data: { counter: nextCounter, lastUsedAt: new Date() },
      }),
      db().user.update({
        where: { id: userId },
        data: { mfaChallenge: null, mfaChallengeExpiresAt: null },
      }),
    ]);

    return true;
  }

  async verifyUserMfaPassword(
    userId: string,
    mfaPassword: string,
  ): Promise<boolean> {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: { mfaPasswordHash: true },
    });
    if (!user?.mfaPasswordHash) return false;
    return bcrypt.compare(mfaPassword.trim(), user.mfaPasswordHash);
  }

  async disableMfa(
    userId: string,
    input: {
      code?: string | undefined;
      mfaPassword?: string | undefined;
      mfaAssertion?: WebAuthnAssertionInput | undefined;
      originHeader?: string | undefined;
    },
  ) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: {
        mfaEnabled: true,
        mfaPasswordHash: true,
        mfaSecretEnc: true,
        passkeys: { select: { id: true } },
      },
    });
    if (!user) throw new NotFoundError("User not found");

    if (user.mfaEnabled) {
      let ok = false;
      if (input.mfaAssertion) {
        ok = await this.verifyPasskeyAssertion(
          userId,
          input.mfaAssertion,
          input.originHeader,
        );
      } else if (input.mfaPassword && user.mfaPasswordHash) {
        ok = await this.verifyUserMfaPassword(userId, input.mfaPassword);
      } else if (input.code && user.mfaSecretEnc) {
        ok = await this.verifyUserMfaCode(userId, input.code);
      } else if (!user.mfaPasswordHash && user.passkeys.length === 0 && !user.mfaSecretEnc) {
        ok = true;
      }

      if (!ok) {
        throw new UnauthorizedError("MFA verification failed");
      }
    }

    await db().$transaction([
      db().userPasskey.deleteMany({ where: { userId } }),
      db().user.update({
        where: { id: userId },
        data: {
          mfaEnabled: false,
          mfaMethod: null,
          mfaPasswordHash: null,
          mfaSecretEnc: null,
          mfaBackupCodesHash: [],
          mfaChallenge: null,
          mfaChallengeExpiresAt: null,
        },
      }),
    ]);
    return this.getStatus(userId);
  }

  // Legacy TOTP methods kept for backward compatibility
  async setupMfa(userId: string, email: string) {
    const secret = base32Encode(crypto.randomBytes(20));
    const backupCodes = Array.from({ length: 8 }, () =>
      crypto.randomBytes(4).toString("hex").toUpperCase(),
    );
    const backupHashes = backupCodes.map((c) =>
      crypto.createHash("sha256").update(c).digest("hex"),
    );

    await db().user.update({
      where: { id: userId },
      data: {
        mfaSecretEnc: encryptMfaSecret(secret),
        mfaBackupCodesHash: backupHashes,
        mfaEnabled: false,
      },
    });

    const issuer = encodeURIComponent("VitalCore");
    const account = encodeURIComponent(email);
    const otpauthUrl = `otpauth://totp/${issuer}:${account}?secret=${secret}&issuer=${issuer}&algorithm=SHA1&digits=6&period=30`;

    return { secret, otpauthUrl, backupCodes };
  }

  async enableMfa(userId: string, code: string) {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: { id: true, mfaSecretEnc: true },
    });
    if (!user?.mfaSecretEnc) {
      throw new BadRequestError("MFA setup has not been initiated");
    }
    const secret = decryptMfaSecret(user.mfaSecretEnc);
    if (!verifyTotpCode(secret, code)) {
      throw new UnauthorizedError("Invalid MFA verification code");
    }
    await db().user.update({
      where: { id: userId },
      data: { mfaEnabled: true, mfaMethod: "TOTP" },
    });
    return { mfaEnabled: true };
  }

  async verifyUserMfaCode(userId: string, code: string): Promise<boolean> {
    const user = await db().user.findUnique({
      where: { id: userId },
      select: { mfaSecretEnc: true, mfaBackupCodesHash: true },
    });
    if (!user?.mfaSecretEnc) return false;

    const secret = decryptMfaSecret(user.mfaSecretEnc);
    if (verifyTotpCode(secret, code)) return true;

    const hashes = Array.isArray(user.mfaBackupCodesHash)
      ? (user.mfaBackupCodesHash as string[])
      : [];
    const candidateHash = crypto
      .createHash("sha256")
      .update(code.trim().toUpperCase())
      .digest("hex");
    const idx = hashes.indexOf(candidateHash);
    if (idx !== -1) {
      const remaining = hashes.filter((_, i) => i !== idx);
      await db().user.update({
        where: { id: userId },
        data: { mfaBackupCodesHash: remaining },
      });
      return true;
    }
    return false;
  }
}

export const mfaService = new MfaService();
