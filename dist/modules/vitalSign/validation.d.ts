import z from "zod";
export declare const recordVitalSignSchema: z.ZodObject<{
    temperature: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    pulse: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    respiration: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    systolic: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    diastolic: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    spo2: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    weightKg: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    heightCm: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map