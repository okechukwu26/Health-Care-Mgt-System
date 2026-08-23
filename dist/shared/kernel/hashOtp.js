import { createHash, randomInt } from "node:crypto";
/**
 * Deterministic hash for OTP code lookups — same reasoning as
 * shared/kernel/hashToken.ts for session tokens. NOT for passwords:
 * this is intentionally fast, since an OTP's brute-force resistance
 * comes from maxAttempts + expiresAt, not from slow hashing.
 */
export function hashOtpCode(code) {
    return createHash("sha256").update(code).digest("hex");
}
/**
 * Cryptographically secure numeric code generator. Uses crypto.randomInt
 * rather than Math.random(), which is NOT safe for anything
 * security-sensitive (predictable PRNG, not suitable for auth codes).
 */
export function generateOtpCode(length = 6) {
    const max = 10 ** length;
    return randomInt(0, max).toString().padStart(length, "0");
}
//# sourceMappingURL=hashOtp.js.map