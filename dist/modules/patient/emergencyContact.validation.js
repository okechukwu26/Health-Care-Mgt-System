import { z } from "zod";
export const addEmergencyContactSchema = z.object({
    fullName: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    relationship: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    email: z.string().email("is invalid").trim().toLowerCase().optional(),
    address: z.string().trim().optional(),
    isPrimary: z.boolean().optional(),
});
export const updateEmergencyContactSchema = z.object({
    fullName: z.string().min(1, "cannot be empty").trim().optional(),
    relationship: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    email: z.string().email("is invalid").trim().toLowerCase().optional(),
    address: z.string().trim().optional(),
});
//# sourceMappingURL=emergencyContact.validation.js.map