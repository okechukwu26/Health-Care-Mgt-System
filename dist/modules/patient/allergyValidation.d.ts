import { z } from "zod";
export declare const recordAllergySchema: z.ZodObject<{
    substance: z.ZodString;
    reaction: z.ZodOptional<z.ZodString>;
    severity: z.ZodOptional<z.ZodEnum<{
        LIFE_THREATENING: "LIFE_THREATENING";
        MILD: "MILD";
        MODERATE: "MODERATE";
        SEVERE: "SEVERE";
    }>>;
    notedAt: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const updateAllergySchema: z.ZodObject<{
    substance: z.ZodOptional<z.ZodString>;
    reaction: z.ZodOptional<z.ZodString>;
    severity: z.ZodOptional<z.ZodEnum<{
        LIFE_THREATENING: "LIFE_THREATENING";
        MILD: "MILD";
        MODERATE: "MODERATE";
        SEVERE: "SEVERE";
    }>>;
    notedAt: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=allergyValidation.d.ts.map