import { z } from "zod";

export const registerPatientSchema = z.object({
  firstName: z
    .string({ error: "is required" })
    .min(1, "cannot be empty")
    .trim(),

  lastName: z.string({ error: "is required" }).min(1, "cannot be empty").trim(),

  otherNames: z.string().trim().optional(),

  dateOfBirth: z.coerce.date().max(new Date(), "cannot be in the future"),

  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNDISCLOSED"], {
    error: "is required or invalid",
  }),

  maritalStatus: z.string().trim().optional(),

  bloodGroup: z.string().trim().optional(),

  genotype: z.string().trim().optional(),

  phone: z.string().trim().optional(),

  email: z.string().email("is invalid").trim().toLowerCase().optional(),

  address: z.string().trim().optional(),

  nationality: z.string().trim().optional(),

  language: z.string().trim().optional(),

  religion: z.string().trim().optional(),

  city: z.string().trim().optional(),

  stateProvince: z.string().trim().optional(),

  postalCode: z.string().trim().optional(),

  country: z.string().trim().optional(),

  primaryLocationId: z
    .string({ error: "is required" })
    .min(1, "cannot be empty"),
});
export const updatePatientSchema = z.object({
  firstName: z.string().min(1, "cannot be empty").trim().optional(),

  lastName: z.string().min(1, "cannot be empty").trim().optional(),

  dateOfBirth: z.coerce.date().optional(),

  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNDISCLOSED"]).optional(),

  bloodGroup: z.string().trim().optional(),

  phone: z.string().trim().optional(),

  email: z.string().email("is invalid").trim().toLowerCase().optional(),

  address: z.string().trim().optional(),

  addressLine2: z.string().trim().optional(),

  city: z.string().trim().optional(),

  stateProvince: z.string().trim().optional(),

  postalCode: z.string().trim().optional(),

  country: z.string().trim().optional(),

  nationality: z.string().trim().optional(),

  language: z.string().trim().optional(),

  religion: z.string().trim().optional(),

  primaryLocationId: z.string().min(1, "cannot be empty").optional(),

  otherNames: z.string().trim().optional(),

  maritalStatus: z.string().trim().optional(),

  genotype: z.string().trim().optional(),

  status: z.enum(["ACTIVE", "INACTIVE", "DECEASED"]).optional(),
});

export const updatePatientStatusSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "DECEASED"]),
});

