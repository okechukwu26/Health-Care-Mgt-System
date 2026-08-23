/**
 * Deterministic hash for token lookups (session.currentTokenHash, jti
 * pairing). NOT for passwords — this is intentionally fast, since tokens
 * are already high-entropy random values, not something to slow-hash
 * against brute force. Use PasswordHasher for passwords.
 */
export declare function hashToken(token: string): string;
export declare function generateInviteToken(): string;
//# sourceMappingURL=hashToken.d.ts.map