import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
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
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.Subset<Options, Prisma.PrismaClientOptions>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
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
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = undefined, in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.membership`: Exposes CRUD operations for the **Membership** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more Memberships
  * const memberships = await prisma.membership.findMany()
  * ```
  */
    get membership(): Prisma.MembershipDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.membershipRole`: Exposes CRUD operations for the **MembershipRole** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MembershipRoles
      * const membershipRoles = await prisma.membershipRole.findMany()
      * ```
      */
    get membershipRole(): Prisma.MembershipRoleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.membershipInvite`: Exposes CRUD operations for the **MembershipInvite** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MembershipInvites
      * const membershipInvites = await prisma.membershipInvite.findMany()
      * ```
      */
    get membershipInvite(): Prisma.MembershipInviteDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.membershipInviteRole`: Exposes CRUD operations for the **MembershipInviteRole** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MembershipInviteRoles
      * const membershipInviteRoles = await prisma.membershipInviteRole.findMany()
      * ```
      */
    get membershipInviteRole(): Prisma.MembershipInviteRoleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.otp`: Exposes CRUD operations for the **Otp** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Otps
      * const otps = await prisma.otp.findMany()
      * ```
      */
    get otp(): Prisma.OtpDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.rolePermission`: Exposes CRUD operations for the **RolePermission** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RolePermissions
      * const rolePermissions = await prisma.rolePermission.findMany()
      * ```
      */
    get rolePermission(): Prisma.RolePermissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.permission`: Exposes CRUD operations for the **Permission** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Permissions
      * const permissions = await prisma.permission.findMany()
      * ```
      */
    get permission(): Prisma.PermissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.role`: Exposes CRUD operations for the **Role** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Roles
      * const roles = await prisma.role.findMany()
      * ```
      */
    get role(): Prisma.RoleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.user`: Exposes CRUD operations for the **User** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Users
      * const users = await prisma.user.findMany()
      * ```
      */
    get user(): Prisma.UserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.session`: Exposes CRUD operations for the **Session** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Sessions
      * const sessions = await prisma.session.findMany()
      * ```
      */
    get session(): Prisma.SessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.admission`: Exposes CRUD operations for the **Admission** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Admissions
      * const admissions = await prisma.admission.findMany()
      * ```
      */
    get admission(): Prisma.AdmissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.appointment`: Exposes CRUD operations for the **Appointment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Appointments
      * const appointments = await prisma.appointment.findMany()
      * ```
      */
    get appointment(): Prisma.AppointmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.diagnoses`: Exposes CRUD operations for the **Diagnoses** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Diagnoses
      * const diagnoses = await prisma.diagnoses.findMany()
      * ```
      */
    get diagnoses(): Prisma.DiagnosesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.encounter`: Exposes CRUD operations for the **Encounter** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Encounters
      * const encounters = await prisma.encounter.findMany()
      * ```
      */
    get encounter(): Prisma.EncounterDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.prescription`: Exposes CRUD operations for the **Prescription** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Prescriptions
      * const prescriptions = await prisma.prescription.findMany()
      * ```
      */
    get prescription(): Prisma.PrescriptionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.prescriptionItem`: Exposes CRUD operations for the **PrescriptionItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PrescriptionItems
      * const prescriptionItems = await prisma.prescriptionItem.findMany()
      * ```
      */
    get prescriptionItem(): Prisma.PrescriptionItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.queueSequence`: Exposes CRUD operations for the **QueueSequence** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more QueueSequences
      * const queueSequences = await prisma.queueSequence.findMany()
      * ```
      */
    get queueSequence(): Prisma.QueueSequenceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.vitalSign`: Exposes CRUD operations for the **VitalSign** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more VitalSigns
      * const vitalSigns = await prisma.vitalSign.findMany()
      * ```
      */
    get vitalSign(): Prisma.VitalSignDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.invoice`: Exposes CRUD operations for the **Invoice** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Invoices
      * const invoices = await prisma.invoice.findMany()
      * ```
      */
    get invoice(): Prisma.InvoiceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.invoiceItem`: Exposes CRUD operations for the **InvoiceItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more InvoiceItems
      * const invoiceItems = await prisma.invoiceItem.findMany()
      * ```
      */
    get invoiceItem(): Prisma.InvoiceItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Payments
      * const payments = await prisma.payment.findMany()
      * ```
      */
    get payment(): Prisma.PaymentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.inventoryItem`: Exposes CRUD operations for the **InventoryItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more InventoryItems
      * const inventoryItems = await prisma.inventoryItem.findMany()
      * ```
      */
    get inventoryItem(): Prisma.InventoryItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.stockMovement`: Exposes CRUD operations for the **StockMovement** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more StockMovements
      * const stockMovements = await prisma.stockMovement.findMany()
      * ```
      */
    get stockMovement(): Prisma.StockMovementDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.labOrder`: Exposes CRUD operations for the **LabOrder** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more LabOrders
      * const labOrders = await prisma.labOrder.findMany()
      * ```
      */
    get labOrder(): Prisma.LabOrderDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.labOrderItem`: Exposes CRUD operations for the **LabOrderItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more LabOrderItems
      * const labOrderItems = await prisma.labOrderItem.findMany()
      * ```
      */
    get labOrderItem(): Prisma.LabOrderItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.labTestCatalog`: Exposes CRUD operations for the **LabTestCatalog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more LabTestCatalogs
      * const labTestCatalogs = await prisma.labTestCatalog.findMany()
      * ```
      */
    get labTestCatalog(): Prisma.LabTestCatalogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.department`: Exposes CRUD operations for the **Department** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Departments
      * const departments = await prisma.department.findMany()
      * ```
      */
    get department(): Prisma.DepartmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.location`: Exposes CRUD operations for the **Location** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Locations
      * const locations = await prisma.location.findMany()
      * ```
      */
    get location(): Prisma.LocationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.room`: Exposes CRUD operations for the **Room** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Rooms
      * const rooms = await prisma.room.findMany()
      * ```
      */
    get room(): Prisma.RoomDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.bed`: Exposes CRUD operations for the **Bed** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Beds
      * const beds = await prisma.bed.findMany()
      * ```
      */
    get bed(): Prisma.BedDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.staffProfile`: Exposes CRUD operations for the **StaffProfile** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more StaffProfiles
      * const staffProfiles = await prisma.staffProfile.findMany()
      * ```
      */
    get staffProfile(): Prisma.StaffProfileDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.staffAssignment`: Exposes CRUD operations for the **StaffAssignment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more StaffAssignments
      * const staffAssignments = await prisma.staffAssignment.findMany()
      * ```
      */
    get staffAssignment(): Prisma.StaffAssignmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ward`: Exposes CRUD operations for the **Ward** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Wards
      * const wards = await prisma.ward.findMany()
      * ```
      */
    get ward(): Prisma.WardDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.allergy`: Exposes CRUD operations for the **Allergy** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Allergies
      * const allergies = await prisma.allergy.findMany()
      * ```
      */
    get allergy(): Prisma.AllergyDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.emergencyContact`: Exposes CRUD operations for the **EmergencyContact** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more EmergencyContacts
      * const emergencyContacts = await prisma.emergencyContact.findMany()
      * ```
      */
    get emergencyContact(): Prisma.EmergencyContactDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.insurancePolicy`: Exposes CRUD operations for the **InsurancePolicy** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more InsurancePolicies
      * const insurancePolicies = await prisma.insurancePolicy.findMany()
      * ```
      */
    get insurancePolicy(): Prisma.InsurancePolicyDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.patient`: Exposes CRUD operations for the **Patient** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Patients
      * const patients = await prisma.patient.findMany()
      * ```
      */
    get patient(): Prisma.PatientDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.dispenseRecord`: Exposes CRUD operations for the **DispenseRecord** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more DispenseRecords
      * const dispenseRecords = await prisma.dispenseRecord.findMany()
      * ```
      */
    get dispenseRecord(): Prisma.DispenseRecordDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.dispenseItem`: Exposes CRUD operations for the **DispenseItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more DispenseItems
      * const dispenseItems = await prisma.dispenseItem.findMany()
      * ```
      */
    get dispenseItem(): Prisma.DispenseItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.medication`: Exposes CRUD operations for the **Medication** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Medications
      * const medications = await prisma.medication.findMany()
      * ```
      */
    get medication(): Prisma.MedicationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.radiologyOrder`: Exposes CRUD operations for the **RadiologyOrder** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RadiologyOrders
      * const radiologyOrders = await prisma.radiologyOrder.findMany()
      * ```
      */
    get radiologyOrder(): Prisma.RadiologyOrderDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.radiologyOrderItem`: Exposes CRUD operations for the **RadiologyOrderItem** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RadiologyOrderItems
      * const radiologyOrderItems = await prisma.radiologyOrderItem.findMany()
      * ```
      */
    get radiologyOrderItem(): Prisma.RadiologyOrderItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.radiologyTestCatalog`: Exposes CRUD operations for the **RadiologyTestCatalog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RadiologyTestCatalogs
      * const radiologyTestCatalogs = await prisma.radiologyTestCatalog.findMany()
      * ```
      */
    get radiologyTestCatalog(): Prisma.RadiologyTestCatalogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AuditLogs
      * const auditLogs = await prisma.auditLog.findMany()
      * ```
      */
    get auditLog(): Prisma.AuditLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.notification`: Exposes CRUD operations for the **Notification** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Notifications
      * const notifications = await prisma.notification.findMany()
      * ```
      */
    get notification(): Prisma.NotificationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.fileAttachment`: Exposes CRUD operations for the **FileAttachment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more FileAttachments
      * const fileAttachments = await prisma.fileAttachment.findMany()
      * ```
      */
    get fileAttachment(): Prisma.FileAttachmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tenantSetting`: Exposes CRUD operations for the **TenantSetting** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TenantSettings
      * const tenantSettings = await prisma.tenantSetting.findMany()
      * ```
      */
    get tenantSetting(): Prisma.TenantSettingDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.subscriptionPlan`: Exposes CRUD operations for the **SubscriptionPlan** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SubscriptionPlans
      * const subscriptionPlans = await prisma.subscriptionPlan.findMany()
      * ```
      */
    get subscriptionPlan(): Prisma.SubscriptionPlanDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.planPrice`: Exposes CRUD operations for the **PlanPrice** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PlanPrices
      * const planPrices = await prisma.planPrice.findMany()
      * ```
      */
    get planPrice(): Prisma.PlanPriceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.planPriceProvider`: Exposes CRUD operations for the **PlanPriceProvider** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PlanPriceProviders
      * const planPriceProviders = await prisma.planPriceProvider.findMany()
      * ```
      */
    get planPriceProvider(): Prisma.PlanPriceProviderDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.planLimit`: Exposes CRUD operations for the **PlanLimit** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PlanLimits
      * const planLimits = await prisma.planLimit.findMany()
      * ```
      */
    get planLimit(): Prisma.PlanLimitDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.planFeature`: Exposes CRUD operations for the **PlanFeature** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PlanFeatures
      * const planFeatures = await prisma.planFeature.findMany()
      * ```
      */
    get planFeature(): Prisma.PlanFeatureDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tenantSubscription`: Exposes CRUD operations for the **TenantSubscription** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TenantSubscriptions
      * const tenantSubscriptions = await prisma.tenantSubscription.findMany()
      * ```
      */
    get tenantSubscription(): Prisma.TenantSubscriptionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.subscriptionProvider`: Exposes CRUD operations for the **SubscriptionProvider** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SubscriptionProviders
      * const subscriptionProviders = await prisma.subscriptionProvider.findMany()
      * ```
      */
    get subscriptionProvider(): Prisma.SubscriptionProviderDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.paymentWebhookEvent`: Exposes CRUD operations for the **PaymentWebhookEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PaymentWebhookEvents
      * const paymentWebhookEvents = await prisma.paymentWebhookEvent.findMany()
      * ```
      */
    get paymentWebhookEvent(): Prisma.PaymentWebhookEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tenantSubscriptionEvent`: Exposes CRUD operations for the **TenantSubscriptionEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TenantSubscriptionEvents
      * const tenantSubscriptionEvents = await prisma.tenantSubscriptionEvent.findMany()
      * ```
      */
    get tenantSubscriptionEvent(): Prisma.TenantSubscriptionEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tenant`: Exposes CRUD operations for the **Tenant** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Tenants
      * const tenants = await prisma.tenant.findMany()
      * ```
      */
    get tenant(): Prisma.TenantDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mrnSequence`: Exposes CRUD operations for the **MrnSequence** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MrnSequences
      * const mrnSequences = await prisma.mrnSequence.findMany()
      * ```
      */
    get mrnSequence(): Prisma.MrnSequenceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
//# sourceMappingURL=class.d.ts.map