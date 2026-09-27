import { z } from "zod";

export const createPatientAccountSchema = z.object({
  patientId: z.string({ error: "is required" }).min(1),
  email: z.email({ error: "is required" }),
});

export const patientAccountLoginSchema = z.object({
  tenantId: z.string({ error: "is required" }).min(1),
  email: z.email({ error: "is required" }),
  password: z.string({ error: "is required" }).min(1),
});

export const patientAccountIdentifySchema = z.object({
  email: z.email({ error: "is required" }),
  password: z.string({ error: "is required" }).min(1),
});

export const patientRefreshTokenSchema = z.object({
  refreshToken: z.string({ error: "is required" }).trim(),
});

export const updateAccountStatusSchema = z.object({
  action: z.enum(["suspend", "reactivate", "unlock", "disable"]).optional(),
  status: z.enum(["ACTIVE", "PENDING", "SUSPENDED", "LOCKED", "DISABLED"]).optional(),
}).refine((data) => !!data.action || !!data.status, {
  message: "Either action or status must be provided",
});
export const changePassword = z.object({
  oldPassword: z.string({ error: "is required" }).trim(),
  newPassword: z.string({ error: "is required" }).trim(),
});

export const patientSelfRegisterSchema = z.object({
  tenantId: z.string().min(1, "Healthcare organization is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  otherNames: z.string().optional(),
  email: z.string().email("Valid email address is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNDISCLOSED"]),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  stateProvince: z.string().optional(),
  country: z.string().optional(),
  bloodGroup: z.string().optional(),
  genotype: z.string().optional(),
});
