import { z } from "zod";
export const createRoleSchema = z.object({
    name: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    code: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim()
        .toUpperCase(),
    description: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim(),
});
export const updateRoleSchema = z.object({
    name: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    description: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim(),
});
export const permissionIdsSchema = z.object({
    permissionIds: z
        .array(z.string({ error: "must be a string" }).min(1, "cannot be empty"))
        .min(1, "at least one permissionId is required"),
});
//# sourceMappingURL=validation.js.map