/**
 * Deterministic hash for OTP code lookups — same reasoning as
 * shared/kernel/hashToken.ts for session tokens. NOT for passwords:
 * this is intentionally fast, since an OTP's brute-force resistance
 * comes from maxAttempts + expiresAt, not from slow hashing.
 */
export declare function hashOtpCode(code: string): string;
/**
 * Cryptographically secure numeric code generator. Uses crypto.randomInt
 * rather than Math.random(), which is NOT safe for anything
 * security-sensitive (predictable PRNG, not suitable for auth codes).
 */
export declare function generateOtpCode(length?: number): string;
//# sourceMappingURL=hashOtp.d.ts.map