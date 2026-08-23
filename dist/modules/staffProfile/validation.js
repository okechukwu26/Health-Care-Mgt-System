import { z } from "zod";
export const createStaffProfileSchema = z
    .object({
    membershipId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
    jobTitle: z.string().trim().optional(),
    specialty: z.string().trim().optional(),
    licenseNumber: z.string().trim().optional(),
    employmentType: z.string().trim().optional(),
    hireDate: z.coerce.date().optional(),
})
    .refine((data) => !data.departmentId || !!data.locationId, {
    message: "locationId is required when departmentId is provided",
    path: ["locationId"],
});
export const updateStaffProfileSchema = z.object({
    jobTitle: z.string().trim().optional(),
    specialty: z.string().trim().optional(),
    licenseNumber: z.string().trim().optional(),
    employmentType: z.string().trim().optional(),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
});
export const terminateStaffProfileSchema = z.object({
    terminationDate: z.coerce.date().optional(),
});
export const getStaffQuerySchema = z.object({
    page: z.coerce.number().int().optional(),
    limit: z.coerce.number().int().optional(),
    isActive: z.enum(["true", "false"]).optional(),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
});
//# sourceMappingURL=validation.js.map