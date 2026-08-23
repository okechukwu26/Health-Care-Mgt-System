import z from "zod";
import { LocationStatus, LocationType } from "../../generated/prisma/enums";
export const createLocationSchema = z.object({
    tenantId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    membershipId: z.string({ error: "is required" }).min(1, "cannot be empty"),
    code: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    parentLocationId: z
        .string({ error: "is required" })
        .min(1, "cannot be empty"),
    name: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    status: z.enum(LocationStatus, {
        error: "is required or invalid",
    }),
    type: z.enum(LocationType, {
        error: "is required or invalid",
    }),
    isOperational: z.boolean({ error: "is required" }),
    country: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),
    stateProvince: z.string().trim().optional(),
    city: z.string().trim().optional(),
    addressLine1: z.string().trim().optional(),
    addressLine2: z.string().trim().optional(),
    postalCode: z.string().trim().optional(),
    timezone: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    latitude: z
        .number()
        .min(-90, "must be between -90 and 90")
        .max(90, "must be between -90 and 90")
        .optional(),
    longitude: z
        .number()
        .min(-180, "must be between -180 and 180")
        .max(180, "must be between -180 and 180")
        .optional(),
    email: z.string().email("is invalid").trim().toLowerCase().optional(),
});
export const updateLocationSchema = z.object({
    addressLine1: z.string().min(1, "cannot be empty").trim().optional(),
    addressLine2: z.string().min(1, "cannot be empty").trim().optional(),
    city: z.string().min(1, "cannot be empty").trim().optional(),
    code: z.string().min(1, "cannot be empty").trim().optional(),
    latitude: z
        .number()
        .min(-90, "must be between -90 and 90")
        .max(90, "must be between -90 and 90")
        .optional(),
    longitude: z
        .number()
        .min(-180, "must be between -180 and 180")
        .max(180, "must be between -180 and 180")
        .optional(),
    postalCode: z.string().min(1, "cannot be empty").trim().optional(),
    timeZone: z.string().min(1, "cannot be empty").trim().optional(),
    stateProvince: z.string().min(1, "cannot be empty").trim().optional(),
    country: z.string().min(1, "cannot be empty").trim().optional(),
    name: z.string().min(1, "cannot be empty").trim().optional(),
    phone: z.string().min(1, "cannot be empty").trim().optional(),
});
export const updateLocationStatusSchema = z.object({
    status: z.enum(LocationStatus, {
        error: "is required or invalid",
    }),
});
//# sourceMappingURL=validation.js.map