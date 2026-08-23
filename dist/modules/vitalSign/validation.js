import z from "zod";
export const recordVitalSignSchema = z.object({
    temperature: z.coerce.number().min(25).max(45).optional(),
    pulse: z.coerce.number().int().min(20).max(300).optional(),
    respiration: z.coerce.number().int().min(5).max(80).optional(),
    systolic: z.coerce.number().int().min(40).max(300).optional(),
    diastolic: z.coerce.number().int().min(20).max(200).optional(),
    spo2: z.coerce.number().int().min(0).max(100).optional(),
    weightKg: z.coerce.number().min(0).max(500).optional(),
    heightCm: z.coerce.number().min(0).max(300).optional(),
});
//# sourceMappingURL=validation.js.map