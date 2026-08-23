import z from "zod";
export declare const recordDiagnosesSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    notes: z.ZodOptional<z.ZodString>;
    isPrimary: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodOptional<z.ZodEnum<{
        FINAL: "FINAL";
        PROVISIONAL: "PROVISIONAL";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map