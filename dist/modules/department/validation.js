// validation/schemas/department.schema.ts
import { z } from "zod";
export const createDepartmentSchema = z.object({
    name: z
        .string({ error: "is required" })
        .trim()
        .min(1, "is required")
        .max(100, "must be at most 100 characters"),
    code: z
        .string({ error: "is required" })
        .trim()
        .min(1, "is required")
        .max(20, "code must be at most 20 characters")
        .regex(/^[A-Z0-9_-]+$/i, "code must contain only letters, numbers, hyphens, and underscores"),
    description: z
        .string()
        .trim()
        .max(500, "description must be at most 500 characters")
        .optional(),
    isActive: z.boolean({ error: "is required" }),
    locationId: z.uuid({ error: "is required" }),
});
//# sourceMappingURL=validation.js.map