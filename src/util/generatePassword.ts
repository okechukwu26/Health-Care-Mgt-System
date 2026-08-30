// src/shared/utils/generatePassword.ts
import crypto from "crypto";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*";

export function generateSecurePassword(length = 12): string {
  const all = UPPERCASE + LOWERCASE + DIGITS + SYMBOLS;
  const randomBytes = crypto.randomBytes(length);

  // Guarantee at least one of each character class
  const chars = [
    UPPERCASE[randomBytes[0]! % UPPERCASE.length],
    LOWERCASE[randomBytes[1]! % LOWERCASE.length],
    DIGITS[randomBytes[2]! % DIGITS.length],
    SYMBOLS[randomBytes[3]! % SYMBOLS.length],
    ...Array.from(
      { length: length - 4 },
      (_, i) => all[randomBytes[i + 4]! % all.length],
    ),
  ];

  // Shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomBytes(1)[0]! % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}
