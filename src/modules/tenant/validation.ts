// validation/schemas/tenant.schema.ts
import { z } from "zod";

const slugSchema = z
  .string({ error: "is required" })
  .trim()
  .toLowerCase()
  .min(3, "slug must be at least 3 characters")
  .max(50, "slug must be at most 50 characters")
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "slug must contain only lowercase letters, numbers, and hyphens (no leading/trailing/double hyphens)",
  );

const nameSchema = z
  .string({ error: "is required" })
  .trim()
  .min(1, "this field is required")
  .max(100, "must be at most 100 characters");

const emailSchema = z
  .string({ error: "is required" })
  .trim()
  .toLowerCase()
  .email("Invalid email address");

const passwordSchema = z
  .string({ error: "is required" })
  .min(8, "password must be at least 8 characters")
  .max(128, "password must be at most 128 characters")
  .regex(/[a-z]/, "password must contain at least one lowercase letter")
  .regex(/[A-Z]/, "password must contain at least one uppercase letter")
  .regex(/[0-9]/, "password must contain at least one number");

export const signupTenantSchema = z.object({
  tenantName: nameSchema,
  ownerFirstName: nameSchema,
  ownerLastName: nameSchema,
  ownerEmail: emailSchema,
  ownerPassword: passwordSchema,
  currency: z
    .enum(["NGN", "USD", "EUR", "GBP", "CAD", "AUD", "ZAR", "GHS", "KES"])
    .optional(),
  country: z.string().optional(),
  timezone: z.string().optional(),
});

export type SignupTenantInputSchema = z.infer<typeof signupTenantSchema>;
