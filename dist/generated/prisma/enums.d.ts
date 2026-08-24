export declare const MembershipType: {
    readonly OWNER: 'OWNER';
    readonly STANDARD: 'STANDARD';
};
export type MembershipType = (typeof MembershipType)[keyof typeof MembershipType];
export declare const MembershipStatus: {
    readonly INVITED: 'INVITED';
    readonly ACTIVE: 'ACTIVE';
    readonly SUSPENDED: 'SUSPENDED';
    readonly DEACTIVATED: 'DEACTIVATED';
};
export type MembershipStatus = (typeof MembershipStatus)[keyof typeof MembershipStatus];
export declare const InviteStatus: {
    readonly PENDING: 'PENDING';
    readonly ACCEPTED: 'ACCEPTED';
    readonly EXPIRED: 'EXPIRED';
    readonly REVOKED: 'REVOKED';
};
export type InviteStatus = (typeof InviteStatus)[keyof typeof InviteStatus];
export declare const OtpPurpose: {
    readonly EMAIL_VERIFICATION: 'EMAIL_VERIFICATION';
    readonly LOGIN_2FA: 'LOGIN_2FA';
    readonly PASSWORD_RESET: 'PASSWORD_RESET';
};
export type OtpPurpose = (typeof OtpPurpose)[keyof typeof OtpPurpose];
export declare const UserStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly SUSPENDED: 'SUSPENDED';
    readonly DEACTIVATED: 'DEACTIVATED';
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const SessionRevokedReason: {
    readonly LOGOUT: 'LOGOUT';
    readonly EVICTED_OLDEST: 'EVICTED_OLDEST';
    readonly EXPIRED: 'EXPIRED';
    readonly ADMIN_REVOKED: 'ADMIN_REVOKED';
    readonly PASSWORD_CHANGED: 'PASSWORD_CHANGED';
    readonly TOKEN_REUSE_DETECTED: 'TOKEN_REUSE_DETECTED';
    readonly SUSPENDED: 'SUSPENDED';
};
export type SessionRevokedReason = (typeof SessionRevokedReason)[keyof typeof SessionRevokedReason];
export declare const AdmissionStatus: {
    readonly ADMITTED: 'ADMITTED';
    readonly DISCHARGED: 'DISCHARGED';
    readonly TRANSFERRED: 'TRANSFERRED';
};
export type AdmissionStatus = (typeof AdmissionStatus)[keyof typeof AdmissionStatus];
export declare const AppointmentStatus: {
    readonly PENDING: 'PENDING';
    readonly CONFIRMED: 'CONFIRMED';
    readonly CHECKED_IN: 'CHECKED_IN';
    readonly IN_PROGRESS: 'IN_PROGRESS';
    readonly COMPLETED: 'COMPLETED';
    readonly CANCELLED: 'CANCELLED';
    readonly NO_SHOW: 'NO_SHOW';
};
export type AppointmentStatus = (typeof AppointmentStatus)[keyof typeof AppointmentStatus];
export declare const DiagnosesType: {
    readonly PROVISIONAL: 'PROVISIONAL';
    readonly FINAL: 'FINAL';
};
export type DiagnosesType = (typeof DiagnosesType)[keyof typeof DiagnosesType];
export declare const EncounterType: {
    readonly OUTPATIENT: 'OUTPATIENT';
    readonly INPATIENT: 'INPATIENT';
    readonly EMERGENCY: 'EMERGENCY';
    readonly FOLLOW_UP: 'FOLLOW_UP';
    readonly TELEMEDICINE: 'TELEMEDICINE';
};
export type EncounterType = (typeof EncounterType)[keyof typeof EncounterType];
export declare const EncounterStatus: {
    readonly OPEN: 'OPEN';
    readonly CLOSED: 'CLOSED';
};
export type EncounterStatus = (typeof EncounterStatus)[keyof typeof EncounterStatus];
export declare const InvoiceStatus: {
    readonly DRAFT: 'DRAFT';
    readonly PENDING: 'PENDING';
    readonly PARTIALLY_PAID: 'PARTIALLY_PAID';
    readonly PAID: 'PAID';
    readonly VOID: 'VOID';
    readonly OVERDUE: 'OVERDUE';
};
export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus];
export declare const PaymentStatus: {
    readonly PENDING: 'PENDING';
    readonly PROCESSING: 'PROCESSING';
    readonly SUCCEEDED: 'SUCCEEDED';
    readonly FAILED: 'FAILED';
    readonly CANCELED: 'CANCELED';
    readonly REFUNDED: 'REFUNDED';
    readonly PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED';
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const PaymentMethod: {
    readonly CARD: 'CARD';
    readonly BANK_TRANSFER: 'BANK_TRANSFER';
    readonly USSD: 'USSD';
    readonly WALLET: 'WALLET';
    readonly MOBILE_MONEY: 'MOBILE_MONEY';
    readonly CASH: 'CASH';
    readonly OTHER: 'OTHER';
};
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
export declare const InventoryItemType: {
    readonly CONSUMABLE: 'CONSUMABLE';
    readonly MEDICINE: 'MEDICINE';
    readonly EQUIPMENT: 'EQUIPMENT';
    readonly ASSET: 'ASSET';
    readonly SPARE_PART: 'SPARE_PART';
    readonly OTHER: 'OTHER';
};
export type InventoryItemType = (typeof InventoryItemType)[keyof typeof InventoryItemType];
export declare const StockMovementType: {
    readonly IN: 'IN';
    readonly OUT: 'OUT';
    readonly TRANSFER: 'TRANSFER';
    readonly ADJUSTMENT: 'ADJUSTMENT';
    readonly DAMAGE: 'DAMAGE';
    readonly EXPIRY: 'EXPIRY';
    readonly RETURN: 'RETURN';
};
export type StockMovementType = (typeof StockMovementType)[keyof typeof StockMovementType];
export declare const LocationType: {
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
};
export type LocationType = (typeof LocationType)[keyof typeof LocationType];
export declare const LocationStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly INACTIVE: 'INACTIVE';
    readonly SUSPENDED: 'SUSPENDED';
    readonly UNDER_MAINTENANCE: 'UNDER_MAINTENANCE';
    readonly PENDING: 'PENDING';
    readonly CLOSED: 'CLOSED';
    readonly ARCHIVED: 'ARCHIVED';
};
export type LocationStatus = (typeof LocationStatus)[keyof typeof LocationStatus];
export declare const BedStatus: {
    readonly AVAILABLE: 'AVAILABLE';
    readonly OCCUPIED: 'OCCUPIED';
    readonly MAINTENANCE: 'MAINTENANCE';
    readonly RESERVED: 'RESERVED';
};
export type BedStatus = (typeof BedStatus)[keyof typeof BedStatus];
export declare const AllergySeverity: {
    readonly MILD: 'MILD';
    readonly MODERATE: 'MODERATE';
    readonly SEVERE: 'SEVERE';
    readonly LIFE_THREATENING: 'LIFE_THREATENING';
};
export type AllergySeverity = (typeof AllergySeverity)[keyof typeof AllergySeverity];
export declare const Sex: {
    readonly MALE: 'MALE';
    readonly FEMALE: 'FEMALE';
    readonly INTERSEX: 'INTERSEX';
    readonly UNKNOWN: 'UNKNOWN';
};
export type Sex = (typeof Sex)[keyof typeof Sex];
export declare const Gender: {
    readonly MALE: 'MALE';
    readonly FEMALE: 'FEMALE';
    readonly OTHER: 'OTHER';
    readonly UNKNOWN: 'UNKNOWN';
};
export type Gender = (typeof Gender)[keyof typeof Gender];
export declare const PatientStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly INACTIVE: 'INACTIVE';
    readonly DECEASED: 'DECEASED';
};
export type PatientStatus = (typeof PatientStatus)[keyof typeof PatientStatus];
export declare const DispenseStatus: {
    readonly PENDING: 'PENDING';
    readonly PARTIAL: 'PARTIAL';
    readonly COMPLETED: 'COMPLETED';
    readonly CANCELLED: 'CANCELLED';
};
export type DispenseStatus = (typeof DispenseStatus)[keyof typeof DispenseStatus];
export declare const AuditAction: {
    readonly CREATE: 'CREATE';
    readonly UPDATE: 'UPDATE';
    readonly DELETE: 'DELETE';
    readonly LOGIN: 'LOGIN';
    readonly LOGOUT: 'LOGOUT';
    readonly EXPORT: 'EXPORT';
    readonly APPROVE: 'APPROVE';
    readonly REJECT: 'REJECT';
    readonly VIEW: 'VIEW';
};
export type AuditAction = (typeof AuditAction)[keyof typeof AuditAction];
export declare const NotificationChannel: {
    readonly EMAIL: 'EMAIL';
    readonly SMS: 'SMS';
    readonly WHATSAPP: 'WHATSAPP';
    readonly PUSH: 'PUSH';
    readonly IN_APP: 'IN_APP';
};
export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel];
export declare const PlanTier: {
    readonly BASIC: 'BASIC';
    readonly STANDARD: 'STANDARD';
    readonly PROFESSIONAL: 'PROFESSIONAL';
    readonly ENTERPRISE: 'ENTERPRISE';
};
export type PlanTier = (typeof PlanTier)[keyof typeof PlanTier];
export declare const BillingInterval: {
    readonly MONTH: 'MONTH';
    readonly YEAR: 'YEAR';
};
export type BillingInterval = (typeof BillingInterval)[keyof typeof BillingInterval];
export declare const Currency: {
    readonly NGN: 'NGN';
    readonly USD: 'USD';
    readonly EUR: 'EUR';
    readonly GBP: 'GBP';
    readonly CAD: 'CAD';
    readonly AUD: 'AUD';
    readonly ZAR: 'ZAR';
    readonly GHS: 'GHS';
    readonly KES: 'KES';
};
export type Currency = (typeof Currency)[keyof typeof Currency];
export declare const PaymentProvider: {
    readonly PAYSTACK: 'PAYSTACK';
    readonly FLUTTERWAVE: 'FLUTTERWAVE';
    readonly STRIPE: 'STRIPE';
};
export type PaymentProvider = (typeof PaymentProvider)[keyof typeof PaymentProvider];
export declare const PaymentProviderStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly INACTIVE: 'INACTIVE';
};
export type PaymentProviderStatus = (typeof PaymentProviderStatus)[keyof typeof PaymentProviderStatus];
export declare const SubscriptionStatus: {
    readonly TRIALING: 'TRIALING';
    readonly ACTIVE: 'ACTIVE';
    readonly PAST_DUE: 'PAST_DUE';
    readonly INCOMPLETE: 'INCOMPLETE';
    readonly CANCELED: 'CANCELED';
    readonly DEACTIVATED: 'DEACTIVATED';
};
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];
export declare const WebhookStatus: {
    readonly RECEIVED: 'RECEIVED';
    readonly PROCESSING: 'PROCESSING';
    readonly PROCESSED: 'PROCESSED';
    readonly FAILED: 'FAILED';
};
export type WebhookStatus = (typeof WebhookStatus)[keyof typeof WebhookStatus];
export declare const LimitKey: {
    readonly MAX_STAFF: 'MAX_STAFF';
    readonly MAX_LOCATIONS: 'MAX_LOCATIONS';
    readonly MAX_DEPARTMENTS: 'MAX_DEPARTMENTS';
    readonly MAX_PATIENTS: 'MAX_PATIENTS';
    readonly MAX_APPOINTMENTS_PER_MONTH: 'MAX_APPOINTMENTS_PER_MONTH';
    readonly MAX_STORAGE_GB: 'MAX_STORAGE_GB';
    readonly MAX_API_REQUESTS_PER_MONTH: 'MAX_API_REQUESTS_PER_MONTH';
    readonly MAX_EMAILS_PER_MONTH: 'MAX_EMAILS_PER_MONTH';
    readonly MAX_SMS_PER_MONTH: 'MAX_SMS_PER_MONTH';
    readonly MAX_INVENTORY_ITEMS: 'MAX_INVENTORY_ITEMS';
    readonly MAX_LAB_TESTS_PER_MONTH: 'MAX_LAB_TESTS_PER_MONTH';
    readonly MAX_RADIOLOGY_ORDERS_PER_MONTH: 'MAX_RADIOLOGY_ORDERS_PER_MONTH';
};
export type LimitKey = (typeof LimitKey)[keyof typeof LimitKey];
export declare const FeatureKey: {
    readonly APPOINTMENTS: 'APPOINTMENTS';
    readonly QUEUE_MANAGEMENT: 'QUEUE_MANAGEMENT';
    readonly EMR: 'EMR';
    readonly BILLING: 'BILLING';
    readonly MULTI_LOCATION: 'MULTI_LOCATION';
    readonly ADVANCED_REPORTS: 'ADVANCED_REPORTS';
    readonly API_ACCESS: 'API_ACCESS';
    readonly PRIORITY_SUPPORT: 'PRIORITY_SUPPORT';
    readonly CUSTOM_BRANDING: 'CUSTOM_BRANDING';
    readonly INVENTORY_MANAGEMENT: 'INVENTORY_MANAGEMENT';
    readonly LABORATORY: 'LABORATORY';
    readonly RADIOLOGY: 'RADIOLOGY';
};
export type FeatureKey = (typeof FeatureKey)[keyof typeof FeatureKey];
export declare const PendingChangeType: {
    readonly NONE: 'NONE';
    readonly RENEWAL: 'RENEWAL';
    readonly UPGRADE: 'UPGRADE';
    readonly DOWNGRADE: 'DOWNGRADE';
};
export type PendingChangeType = (typeof PendingChangeType)[keyof typeof PendingChangeType];
export declare const SubscriptionEventType: {
    readonly CREATED: 'CREATED';
    readonly RENEWED: 'RENEWED';
    readonly UPGRADED: 'UPGRADED';
    readonly DOWNGRADED: 'DOWNGRADED';
    readonly PLAN_CHANGE_QUEUED: 'PLAN_CHANGE_QUEUED';
    readonly PLAN_CHANGE_CANCELED: 'PLAN_CHANGE_CANCELED';
    readonly CANCELED: 'CANCELED';
    readonly REACTIVATED: 'REACTIVATED';
    readonly PAST_DUE: 'PAST_DUE';
    readonly DEACTIVATED: 'DEACTIVATED';
    readonly ENDED: 'ENDED';
    readonly TRIAL_PLAN_CHANGE: 'TRIAL_PLAN_CHANGE';
};
export type SubscriptionEventType = (typeof SubscriptionEventType)[keyof typeof SubscriptionEventType];
export declare const TenantStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly SUSPENDED: 'SUSPENDED';
    readonly PENDING: 'PENDING';
    readonly CLOSED: 'CLOSED';
};
export type TenantStatus = (typeof TenantStatus)[keyof typeof TenantStatus];
//# sourceMappingURL=enums.d.ts.map