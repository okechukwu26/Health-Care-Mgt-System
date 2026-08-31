import z from "zod";
import { LocationStatus, LocationType } from "../../generated/prisma/enums";

export const createLocationSchema = z.object({
  parentLocationId: z
    .string()

    .optional(),

  name: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),

  status: z
    .enum(LocationStatus, {
      error: "is required or invalid",
    })
    .optional(),

  type: z.enum(LocationType, {
    error: "is required or invalid",
  }),

  isOperational: z.boolean({ error: "is required" }),

  countryId: z
    .string({ error: "is required" })
    .min(1, "cannot be empty")
    .trim(),

  stateId: z.string().trim().optional(),

  cityId: z.string().trim().optional(),
  countryName: z.string().optional(),
  stateName: z.string().optional(),
  cityName: z.string().optional(),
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
  type: z.enum(LocationType).optional(),

  addressLine2: z.string().min(1, "cannot be empty").trim().optional(),
  phone: z.string().min(1, "cannot be empty").trim().optional(),
  email: z.email("invalid email").trim().optional(),

  countryId: z.string().uuid().optional(),
  stateId: z.string().uuid().optional(),
  cityId: z.string().uuid().optional(),
  cityName: z.string().min(1, "cannot be empty").trim().optional(),

  // latitude: z
  //   .number()
  //   .min(-90, "must be between -90 and 90")
  //   .max(90, "must be between -90 and 90")
  //   .optional(),

  // longitude: z
  //   .number()
  //   .min(-180, "must be between -180 and 180")
  //   .max(180, "must be between -180 and 180")
  //   .optional(),

  postalCode: z.string().min(1, "cannot be empty").trim().optional(),

  timeZone: z.string().min(1, "cannot be empty").trim().optional(),

  stateProvince: z.string().min(1, "cannot be empty").trim().optional(),

  country: z.string().min(1, "cannot be empty").trim().optional(),

  name: z.string().min(1, "cannot be empty").trim().optional(),

  isOperational: z.string().optional(),
});

export const updateLocationStatusSchema = z.object({
  status: z.enum(LocationStatus, {
    error: "is required or invalid",
  }),
});
