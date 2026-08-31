// validation/schemas/department.schema.ts
import { z } from "zod";
export const createDepartmentSchema = z.object({
  name: z
    .string({ error: "is required" })
    .trim()
    .min(1, "is required")
    .max(100, "must be at most 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "description must be at most 500 characters")
    .optional(),
  isActive: z.boolean({ error: "is required" }),

  locationId: z.uuid({ error: "is required" }),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
export const updateDepartmentSchema = z.object({
  name: z.string().trim().min(2).optional(),
  description: z.string().trim().nullable().optional(),
  locationId: z.string().uuid().nullable().optional(),
  isActive: z.boolean().optional(),
});
export type UpdateDepartmentBody = z.infer<typeof updateDepartmentSchema>;
