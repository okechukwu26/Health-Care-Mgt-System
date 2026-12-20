import crypto from "node:crypto";
import { db } from "../../shared/kernel/prisma";
import { BadRequestError, UnauthorizedError } from "../../errors";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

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

export function generateTotpCode(secretBase32: string, timestampMs = Date.now(), stepSec = 30): string {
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

export function verifyTotpCode(secretBase32: string, code: string, windowSteps = 2): boolean {
  const cleanCode = code.replace(/\s+/g, "").trim();
  if (!/^\d{6}$/.test(cleanCode)) return false;
  const now = Date.now();
  for (let offset = -windowSteps; offset <= windowSteps; offset++) {
    const expected = generateTotpCode(secretBase32, now + offset * 30_000);
    if (
      crypto.timingSafeEqual(Buffer.from(cleanCode), Buffer.from(expected))
    ) {
      return true;
    }
  }
  return false;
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
      data: { mfaEnabled: true },
    });
    return { mfaEnabled: true };
  }

  async disableMfa(userId: string, code: string) {
    const valid = await this.verifyUserMfaCode(userId, code);
    if (!valid) {
      throw new UnauthorizedError("Invalid MFA verification code");
    }
    await db().user.update({
      where: { id: userId },
      data: { mfaEnabled: false, mfaSecretEnc: null, mfaBackupCodesHash: [] },
    });
    return { mfaEnabled: false };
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
