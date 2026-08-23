import z from "zod";
export declare const createLocationSchema: z.ZodObject<{
    tenantId: z.ZodString;
    membershipId: z.ZodString;
    code: z.ZodString;
    parentLocationId: z.ZodString;
    name: z.ZodString;
    status: z.ZodEnum<{
        readonly ACTIVE: 'ACTIVE';
        readonly INACTIVE: 'INACTIVE';
        readonly SUSPENDED: 'SUSPENDED';
        readonly UNDER_MAINTENANCE: 'UNDER_MAINTENANCE';
        readonly PENDING: 'PENDING';
        readonly CLOSED: 'CLOSED';
        readonly ARCHIVED: 'ARCHIVED';
    }>;
    type: z.ZodEnum<{
        readonly HEADQUARTERS: 'HEADQUARTERS';
        readonly REGIONAL_OFFICE: 'REGIONAL_OFFICE';
        readonly HOSPITAL: 'HOSPITAL';
        readonly CLINIC: 'CLINIC';
        readonly SPECIALIST_CENTER: 'SPECIALIST_CENTER';
        readonly DIAGNOSTIC_CENTER: 'DIAGNOSTIC_CENTER';
        readonly LABORATORY: 'LABORATORY';
        readonly PHARMACY: 'PHARMACY';
        readonly WAREHOUSE: 'WAREHOUSE';
        readonly ADMIN_OFFICE: 'ADMIN_OFFICE';
        readonly OTHER: 'OTHER';
    }>;
    isOperational: z.ZodBoolean;
    country: z.ZodString;
    stateProvince: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    addressLine1: z.ZodOptional<z.ZodString>;
    addressLine2: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    email: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const updateLocationSchema: z.ZodObject<{
    addressLine1: z.ZodOptional<z.ZodString>;
    addressLine2: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    code: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    postalCode: z.ZodOptional<z.ZodString>;
    timeZone: z.ZodOptional<z.ZodString>;
    stateProvince: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const updateLocationStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        readonly ACTIVE: 'ACTIVE';
        readonly INACTIVE: 'INACTIVE';
        readonly SUSPENDED: 'SUSPENDED';
        readonly UNDER_MAINTENANCE: 'UNDER_MAINTENANCE';
        readonly PENDING: 'PENDING';
        readonly CLOSED: 'CLOSED';
        readonly ARCHIVED: 'ARCHIVED';
    }>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map