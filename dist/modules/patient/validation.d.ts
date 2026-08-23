import { z } from "zod";
export declare const registerPatientSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    otherNames: z.ZodOptional<z.ZodString>;
    dateOfBirth: z.ZodCoercedDate<unknown>;
    gender: z.ZodEnum<{
        FEMALE: "FEMALE";
        MALE: "MALE";
        OTHER: "OTHER";
        UNDISCLOSED: "UNDISCLOSED";
    }>;
    maritalStatus: z.ZodOptional<z.ZodString>;
    bloodGroup: z.ZodOptional<z.ZodString>;
    genotype: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    nationality: z.ZodOptional<z.ZodString>;
    language: z.ZodOptional<z.ZodString>;
    religion: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    stateProvince: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    primaryLocationId: z.ZodString;
}, z.core.$strip>;
export declare const updatePatientSchema: z.ZodObject<{
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
    dateOfBirth: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    gender: z.ZodOptional<z.ZodEnum<{
        FEMALE: "FEMALE";
        MALE: "MALE";
        OTHER: "OTHER";
        UNDISCLOSED: "UNDISCLOSED";
    }>>;
    bloodGroup: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    addressLine2: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    stateProvince: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    nationality: z.ZodOptional<z.ZodString>;
    language: z.ZodOptional<z.ZodString>;
    religion: z.ZodOptional<z.ZodString>;
    primaryLocationId: z.ZodOptional<z.ZodString>;
    otherNames: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map