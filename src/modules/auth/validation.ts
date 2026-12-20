import { z } from "zod";

export const loginSchema = z.object({
  tenantId: z.string({ error: "is required" }).trim(),
  email: z
    .string({ error: "is required" })
    .trim()
    .toLowerCase()
    .email("address is invalid"),
  password: z.string({ error: "is required" }).trim(),
  mfaCode: z.string().trim().optional(),
});
export const identitySchema = z.object({
  email: z
    .string({ error: "is required" })
    .trim()
    .toLowerCase()
    .email("address is invalid"),
  password: z.string({ error: "is required" }).trim(),
});
export const changePasswordSchema = z.object({
  oldPassword: z.string({ error: "is required" }).trim(),
  newPassword: z.string({ error: "is required" }).trim(),
});
export const resetPasswordSchema = z.object({
  code: z.string({ error: "is required" }).trim(),

  password: z.string({ error: "is required" }).trim(),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string({ error: "is required" }).trim(),
});
export const forgetPasswordSchema = z.object({
  email: z
    .string({ error: "is required" })
    .trim()
    .toLowerCase()
    .email("address is invalid"),
});

export const updateProfileImageSchema = z.object({
  profileUrl: z
    .string({ error: "is required" })
    .trim()
    .url("must be a valid URL")
    .refine(
      (value) => /^https?:\/\//i.test(value),
      "must use http or https protocol",
    ),
});
