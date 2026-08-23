import z from "zod";
export const recordDiagnosesSchema = z.object({
    code: z.string().trim().optional(),
    name: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    notes: z.string().trim().optional(),
    isPrimary: z.boolean().optional(),
    type: z.enum(["PROVISIONAL", "FINAL"]).optional(),
});
//# sourceMappingURL=validation.js.map