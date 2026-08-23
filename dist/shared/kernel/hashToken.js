import { createHash, randomBytes } from "node:crypto";
/**
 * Deterministic hash for token lookups (session.currentTokenHash, jti
 * pairing). NOT for passwords — this is intentionally fast, since tokens
 * are already high-entropy random values, not something to slow-hash
 * against brute force. Use PasswordHasher for passwords.
 */
export function hashToken(token) {
    return createHash("sha256").update(token).digest("hex");
}
export function generateInviteToken() {
    return randomBytes(32).toString("hex");
}
//# sourceMappingURL=hashToken.js.map