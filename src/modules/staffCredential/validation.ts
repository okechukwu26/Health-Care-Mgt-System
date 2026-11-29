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
  title: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  fileUrl: z.string().url(),
  fileKey: z.string().optional(),
  issuedBy: z.string().max(255).optional(),
  issuedDate: z.string().datetime().optional(),
  expiryDate: z.string().datetime().optional(),
});

export const reviewCredentialSchema = z.object({
  action: z.enum(["approve", "reject"]),
  rejectionReason: z.string().max(1000).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
