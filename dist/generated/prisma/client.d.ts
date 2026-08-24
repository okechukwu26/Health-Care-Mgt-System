import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Memberships
 * const memberships = await prisma.membership.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model Membership
 * Links a global User to a Tenant. This is what makes "the same email can
 * belong to two hospitals" possible: User is the identity, Membership is
 * the (tenant, access-level) pair — a person can have many.
 */
export type Membership = Prisma.MembershipModel;
/**
 * Model MembershipRole
 *
 */
export type MembershipRole = Prisma.MembershipRoleModel;
/**
 * Model MembershipInvite
 *
 */
export type MembershipInvite = Prisma.MembershipInviteModel;
/**
 * Model MembershipInviteRole
 *
 */
export type MembershipInviteRole = Prisma.MembershipInviteRoleModel;
/**
 * Model Otp
 *
 */
export type Otp = Prisma.OtpModel;
/**
 * Model RolePermission
 *
 */
export type RolePermission = Prisma.RolePermissionModel;
/**
 * Model Permission
 *
 */
export type Permission = Prisma.PermissionModel;
/**
 * Model Role
 *
 */
export type Role = Prisma.RoleModel;
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Session
 *
 */
export type Session = Prisma.SessionModel;
/**
 * Model Admission
 *
 */
export type Admission = Prisma.AdmissionModel;
/**
 * Model Appointment
 *
 */
export type Appointment = Prisma.AppointmentModel;
/**
 * Model Diagnoses
 *
 */
export type Diagnoses = Prisma.DiagnosesModel;
/**
 * Model Encounter
 *
 */
export type Encounter = Prisma.EncounterModel;
/**
 * Model Prescription
 *
 */
export type Prescription = Prisma.PrescriptionModel;
/**
 * Model PrescriptionItem
 *
 */
export type PrescriptionItem = Prisma.PrescriptionItemModel;
/**
 * Model QueueSequence
 *
 */
export type QueueSequence = Prisma.QueueSequenceModel;
/**
 * Model VitalSign
 *
 */
export type VitalSign = Prisma.VitalSignModel;
/**
 * Model Invoice
 *
 */
export type Invoice = Prisma.InvoiceModel;
/**
 * Model InvoiceItem
 *
 */
export type InvoiceItem = Prisma.InvoiceItemModel;
/**
 * Model Payment
 *
 */
export type Payment = Prisma.PaymentModel;
/**
 * Model InventoryItem
 *
 */
export type InventoryItem = Prisma.InventoryItemModel;
/**
 * Model StockMovement
 *
 */
export type StockMovement = Prisma.StockMovementModel;
/**
 * Model LabOrder
 *
 */
export type LabOrder = Prisma.LabOrderModel;
/**
 * Model LabOrderItem
 *
 */
export type LabOrderItem = Prisma.LabOrderItemModel;
/**
 * Model LabTestCatalog
 *
 */
export type LabTestCatalog = Prisma.LabTestCatalogModel;
/**
 * Model Department
 *
 */
export type Department = Prisma.DepartmentModel;
/**
 * Model Location
 *
 */
export type Location = Prisma.LocationModel;
/**
 * Model Room
 *
 */
export type Room = Prisma.RoomModel;
/**
 * Model Bed
 *
 */
export type Bed = Prisma.BedModel;
/**
 * Model StaffProfile
 *
 */
export type StaffProfile = Prisma.StaffProfileModel;
/**
 * Model StaffAssignment
 *
 */
export type StaffAssignment = Prisma.StaffAssignmentModel;
/**
 * Model Ward
 *
 */
export type Ward = Prisma.WardModel;
/**
 * Model Allergy
 * Not present in the original schema. Flagging this as a real gap: any
 * system that writes prescriptions without a structured allergy list has
 * no way to warn a clinician "this patient is allergic to penicillin"
 * before Diagnosis/Prescription gets built out further.
 */
export type Allergy = Prisma.AllergyModel;
/**
 * Model EmergencyContact
 *
 */
export type EmergencyContact = Prisma.EmergencyContactModel;
/**
 * Model InsurancePolicy
 *
 */
export type InsurancePolicy = Prisma.InsurancePolicyModel;
/**
 * Model Patient
 *
 */
export type Patient = Prisma.PatientModel;
/**
 * Model DispenseRecord
 * One dispensing event against a Prescription — a pharmacist handing over
 * some or all of the prescribed items. Kept separate from Prescription
 * itself because a prescription can be partially filled across multiple
 * visits (e.g. patient collects half now, rest next week).
 */
export type DispenseRecord = Prisma.DispenseRecordModel;
/**
 * Model DispenseItem
 *
 */
export type DispenseItem = Prisma.DispenseItemModel;
/**
 * Model Medication
 * Tenant-scoped formulary (hospitals commonly manage their own approved
 * drug list and pricing) rather than a single global catalog. If you
 * later want a shared base catalog that tenants customize from, add a
 * separate global GlobalMedicationCatalog and seed Medication from it —
 * don't try to retrofit that distinction into this table later.
 */
export type Medication = Prisma.MedicationModel;
/**
 * Model RadiologyOrder
 *
 */
export type RadiologyOrder = Prisma.RadiologyOrderModel;
/**
 * Model RadiologyOrderItem
 *
 */
export type RadiologyOrderItem = Prisma.RadiologyOrderItemModel;
/**
 * Model RadiologyTestCatalog
 *
 */
export type RadiologyTestCatalog = Prisma.RadiologyTestCatalogModel;
/**
 * Model AuditLog
 * Append-only. Never soft-delete or mutate rows here — that defeats the
 * point of an audit trail. If you need to "undo" something, write a new
 * row describing the correction, don't touch the old one.
 */
export type AuditLog = Prisma.AuditLogModel;
/**
 * Model Notification
 *
 */
export type Notification = Prisma.NotificationModel;
/**
 * Model FileAttachment
 *
 */
export type FileAttachment = Prisma.FileAttachmentModel;
/**
 * Model TenantSetting
 * Free-form per-tenant configuration (feature flags, branding overrides,
 * notification defaults, etc.) that doesn't warrant its own typed column
 * on Tenant. Keep genuinely structural/queried-often fields (currency,
 * timezone, locale) on Tenant itself — this table is for the long tail.
 */
export type TenantSetting = Prisma.TenantSettingModel;
/**
 * Model SubscriptionPlan
 *
 */
export type SubscriptionPlan = Prisma.SubscriptionPlanModel;
/**
 * Model PlanPrice
 *
 */
export type PlanPrice = Prisma.PlanPriceModel;
/**
 * Model PlanPriceProvider
 *
 */
export type PlanPriceProvider = Prisma.PlanPriceProviderModel;
/**
 * Model PlanLimit
 *
 */
export type PlanLimit = Prisma.PlanLimitModel;
/**
 * Model PlanFeature
 *
 */
export type PlanFeature = Prisma.PlanFeatureModel;
/**
 * Model TenantSubscription
 *
 */
export type TenantSubscription = Prisma.TenantSubscriptionModel;
/**
 * Model SubscriptionProvider
 *
 */
export type SubscriptionProvider = Prisma.SubscriptionProviderModel;
/**
 * Model PaymentWebhookEvent
 *
 */
export type PaymentWebhookEvent = Prisma.PaymentWebhookEventModel;
/**
 * Model TenantSubscriptionEvent
 *
 */
export type TenantSubscriptionEvent = Prisma.TenantSubscriptionEventModel;
/**
 * Model Tenant
 *
 */
export type Tenant = Prisma.TenantModel;
/**
 * Model MrnSequence
 *
 */
export type MrnSequence = Prisma.MrnSequenceModel;
//# sourceMappingURL=client.d.ts.map