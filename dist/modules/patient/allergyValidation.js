import { z } from "zod";
import { AllergySeverity } from "../../generated/prisma/enums";
export const recordAllergySchema = z.object({
    substance: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim(),
    reaction: z.string().trim().optional(),
    severity: z
        .enum([
        AllergySeverity.LIFE_THREATENING,
        AllergySeverity.MILD,
        AllergySeverity.MODERATE,
        AllergySeverity.SEVERE,
    ])
        .optional(),
    notedAt: z.coerce.date().optional(),
});
export const updateAllergySchema = z.object({
    substance: z.string().min(1, "cannot be empty").trim().optional(),
    reaction: z.string().trim().optional(),
    severity: z
        .enum([
        AllergySeverity.LIFE_THREATENING,
        AllergySeverity.MILD,
        AllergySeverity.MODERATE,
        AllergySeverity.SEVERE,
    ])
        .optional(),
    notedAt: z.coerce.date().optional(),
});
//# sourceMappingURL=allergyValidation.js.map