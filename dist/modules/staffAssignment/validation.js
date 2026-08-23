import { z } from "zod";
export const assignStaffSchema = z.object({
    staffProfileId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    locationId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    departmentId: z.string().optional(),
    isPrimary: z.boolean().optional(),
    startDate: z.coerce.date().optional(),
});
export const endStaffAssignmentSchema = z.object({
    endDate: z.coerce.date().optional(),
});
export const getAssignmentsQuerySchema = z.object({
    page: z.coerce.number().int().optional(),
    limit: z.coerce.number().int().optional(),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
    isActive: z.enum(["true", "false"]).optional(),
    isPrimary: z.enum(["true", "false"]).optional(),
});
//# sourceMappingURL=validation.js.map