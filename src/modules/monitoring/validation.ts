import { z } from "zod";

export const metricsQuerySchema = z.object({
  minutes: z.coerce.number().int().min(1).max(1440).default(60),
});

export const cleanupMetricsSchema = z.object({
  retentionDays: z.coerce.number().int().min(1).max(365).default(14),
});

export const listErrorsQuerySchema = z.object({
  resolved: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  search: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const errorIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const resolveErrorBodySchema = z.object({
  resolved: z.boolean(),
});
