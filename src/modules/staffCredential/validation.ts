import { z } from "zod";

const credentialTypes = [
  "DEGREE",
  "MASTERS",
  "DOCTORATE",
  "O_LEVEL",
  "PROFESSIONAL_CERT",
  "LICENSE",
  "FELLOWSHIP",
  "RESIDENCY_CERT",
  "OTHER",
] as const;

export const uploadCredentialSchema = z.object({
  staffProfileId: z.string().uuid(),
  type: z.enum(credentialTypes),
  title: z.string().trim().min(1).max(255),
  description: z.string().trim().max(1000).optional(),
  fileUrl: z.string().url(),
  fileKey: z.string().optional(),
  issuedBy: z.string().trim().max(255).optional(),
  issuedDate: z.coerce.date().optional(),
  expiryDate: z.coerce.date().optional(),
});

export const uploadMyCredentialSchema = uploadCredentialSchema.omit({
  staffProfileId: true,
});

export const reviewCredentialSchema = z.object({
  action: z.enum(["approve", "reject"]),
  rejectionReason: z.string().trim().max(1000).optional(),
});

export const listCredentialsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "ALL"]).default("PENDING"),
});
