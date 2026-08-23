import { z } from "zod";
import { MembershipType } from "../../generated/prisma/enums";
export const sendInviteSchema = z
    .object({
    email: z
        .string({ error: "is required" })
        .email("is invalid")
        .trim()
        .toLowerCase(),
    roleId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
    firstName: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim(),
    lastName: z
        .string({ error: "is required" })
        .min(1, "cannot be empty")
        .trim(),
    type: z.enum(MembershipType, {
        error: "is required or invalid",
    }),
})
    .refine((data) => !data.departmentId || !!data.locationId, {
    message: "location is required when department is provided",
    path: ["locationId"],
});
export const resendInviteSchema = z.object({
    inviteId: z.string({ error: "is required" }).min(1, "cannot be empty"),
});
export const acceptInviteSchema = z.object({
    rawToken: z.string({ error: "is required" }).min(1, "cannot be empty"),
    password: z
        .string({ error: "is required" })
        .min(8, "must be at least 8 characters")
        .max(128, "must not exceed 128 characters"),
});
//# sourceMappingURL=validation.js.map