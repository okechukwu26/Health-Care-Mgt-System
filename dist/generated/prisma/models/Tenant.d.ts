import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Tenant
 *
 */
export type TenantModel = runtime.Types.Result.DefaultSelection<Prisma.$TenantPayload>;
export type AggregateTenant = {
    _count: TenantCountAggregateOutputType | null;
    _min: TenantMinAggregateOutputType | null;
    _max: TenantMaxAggregateOutputType | null;
};
export type TenantMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
    legalName: string | null;
    logoUrl: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    status: $Enums.TenantStatus | null;
    defaultCurrency: $Enums.Currency | null;
    defaultTimezone: string | null;
    defaultLocale: string | null;
    currentSubscriptionId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type TenantMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
    legalName: string | null;
    logoUrl: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    status: $Enums.TenantStatus | null;
    defaultCurrency: $Enums.Currency | null;
    defaultTimezone: string | null;
    defaultLocale: string | null;
    currentSubscriptionId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type TenantCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    legalName: number;
    logoUrl: number;
    email: number;
    phone: number;
    website: number;
    status: number;
    defaultCurrency: number;
    defaultTimezone: number;
    defaultLocale: number;
    currentSubscriptionId: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type TenantMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    legalName?: true;
    logoUrl?: true;
    email?: true;
    phone?: true;
    website?: true;
    status?: true;
    defaultCurrency?: true;
    defaultTimezone?: true;
    defaultLocale?: true;
    currentSubscriptionId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type TenantMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    legalName?: true;
    logoUrl?: true;
    email?: true;
    phone?: true;
    website?: true;
    status?: true;
    defaultCurrency?: true;
    defaultTimezone?: true;
    defaultLocale?: true;
    currentSubscriptionId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type TenantCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    legalName?: true;
    logoUrl?: true;
    email?: true;
    phone?: true;
    website?: true;
    status?: true;
    defaultCurrency?: true;
    defaultTimezone?: true;
    defaultLocale?: true;
    currentSubscriptionId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type TenantAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Tenant to aggregate.
     */
    where?: Prisma.TenantWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tenants to fetch.
     */
    orderBy?: Prisma.TenantOrderByWithRelationInput | Prisma.TenantOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TenantWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tenants.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Tenants
    **/
    _count?: true | TenantCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TenantMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TenantMaxAggregateInputType;
};
export type GetTenantAggregateType<T extends TenantAggregateArgs> = {
    [P in keyof T & keyof AggregateTenant]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTenant[P]> : Prisma.GetScalarType<T[P], AggregateTenant[P]>;
};
export type TenantGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantWhereInput;
    orderBy?: Prisma.TenantOrderByWithAggregationInput | Prisma.TenantOrderByWithAggregationInput[];
    by: Prisma.TenantScalarFieldEnum[] | Prisma.TenantScalarFieldEnum;
    having?: Prisma.TenantScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TenantCountAggregateInputType | true;
    _min?: TenantMinAggregateInputType;
    _max?: TenantMaxAggregateInputType;
};
export type TenantGroupByOutputType = {
    id: string;
    name: string;
    slug: string;
    legalName: string | null;
    logoUrl: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    status: $Enums.TenantStatus;
    defaultCurrency: $Enums.Currency;
    defaultTimezone: string;
    defaultLocale: string;
    currentSubscriptionId: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: TenantCountAggregateOutputType | null;
    _min: TenantMinAggregateOutputType | null;
    _max: TenantMaxAggregateOutputType | null;
};
export type GetTenantGroupByPayload<T extends TenantGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TenantGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TenantGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TenantGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TenantGroupByOutputType[P]>;
}>>;
export type TenantWhereInput = {
    AND?: Prisma.TenantWhereInput | Prisma.TenantWhereInput[];
    OR?: Prisma.TenantWhereInput[];
    NOT?: Prisma.TenantWhereInput | Prisma.TenantWhereInput[];
    id?: Prisma.StringFilter<"Tenant"> | string;
    name?: Prisma.StringFilter<"Tenant"> | string;
    slug?: Prisma.StringFilter<"Tenant"> | string;
    legalName?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    logoUrl?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    email?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    phone?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    website?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    status?: Prisma.EnumTenantStatusFilter<"Tenant"> | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFilter<"Tenant"> | $Enums.Currency;
    defaultTimezone?: Prisma.StringFilter<"Tenant"> | string;
    defaultLocale?: Prisma.StringFilter<"Tenant"> | string;
    currentSubscriptionId?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Tenant"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Tenant"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Tenant"> | Date | string | null;
    queueSequence?: Prisma.QueueSequenceListRelationFilter;
    currentSubscription?: Prisma.XOR<Prisma.TenantSubscriptionNullableScalarRelationFilter, Prisma.TenantSubscriptionWhereInput> | null;
    subscriptions?: Prisma.TenantSubscriptionListRelationFilter;
    settings?: Prisma.TenantSettingListRelationFilter;
    memberships?: Prisma.MembershipListRelationFilter;
    membershipInvites?: Prisma.MembershipInviteListRelationFilter;
    roles?: Prisma.RoleListRelationFilter;
    locations?: Prisma.LocationListRelationFilter;
    departments?: Prisma.DepartmentListRelationFilter;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    wards?: Prisma.WardListRelationFilter;
    rooms?: Prisma.RoomListRelationFilter;
    beds?: Prisma.BedListRelationFilter;
    patients?: Prisma.PatientListRelationFilter;
    allergies?: Prisma.AllergyListRelationFilter;
    insurancePolicies?: Prisma.InsurancePolicyListRelationFilter;
    emergencyContacts?: Prisma.EmergencyContactListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    admissions?: Prisma.AdmissionListRelationFilter;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    prescriptions?: Prisma.PrescriptionListRelationFilter;
    prescriptionItems?: Prisma.PrescriptionItemListRelationFilter;
    medications?: Prisma.MedicationListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
    labTestCatalogs?: Prisma.LabTestCatalogListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    labOrderItems?: Prisma.LabOrderItemListRelationFilter;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    radiologyOrderItems?: Prisma.RadiologyOrderItemListRelationFilter;
    inventoryItems?: Prisma.InventoryItemListRelationFilter;
    stockMovements?: Prisma.StockMovementListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    invoiceItems?: Prisma.InvoiceItemListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    files?: Prisma.FileAttachmentListRelationFilter;
    mrnSequences?: Prisma.MrnSequenceListRelationFilter;
};
export type TenantOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    legalName?: Prisma.SortOrderInput | Prisma.SortOrder;
    logoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    website?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    defaultCurrency?: Prisma.SortOrder;
    defaultTimezone?: Prisma.SortOrder;
    defaultLocale?: Prisma.SortOrder;
    currentSubscriptionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    queueSequence?: Prisma.QueueSequenceOrderByRelationAggregateInput;
    currentSubscription?: Prisma.TenantSubscriptionOrderByWithRelationInput;
    subscriptions?: Prisma.TenantSubscriptionOrderByRelationAggregateInput;
    settings?: Prisma.TenantSettingOrderByRelationAggregateInput;
    memberships?: Prisma.MembershipOrderByRelationAggregateInput;
    membershipInvites?: Prisma.MembershipInviteOrderByRelationAggregateInput;
    roles?: Prisma.RoleOrderByRelationAggregateInput;
    locations?: Prisma.LocationOrderByRelationAggregateInput;
    departments?: Prisma.DepartmentOrderByRelationAggregateInput;
    staffProfiles?: Prisma.StaffProfileOrderByRelationAggregateInput;
    staffAssignments?: Prisma.StaffAssignmentOrderByRelationAggregateInput;
    wards?: Prisma.WardOrderByRelationAggregateInput;
    rooms?: Prisma.RoomOrderByRelationAggregateInput;
    beds?: Prisma.BedOrderByRelationAggregateInput;
    patients?: Prisma.PatientOrderByRelationAggregateInput;
    allergies?: Prisma.AllergyOrderByRelationAggregateInput;
    insurancePolicies?: Prisma.InsurancePolicyOrderByRelationAggregateInput;
    emergencyContacts?: Prisma.EmergencyContactOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    encounters?: Prisma.EncounterOrderByRelationAggregateInput;
    admissions?: Prisma.AdmissionOrderByRelationAggregateInput;
    vitalSigns?: Prisma.VitalSignOrderByRelationAggregateInput;
    diagnoses?: Prisma.DiagnosesOrderByRelationAggregateInput;
    prescriptions?: Prisma.PrescriptionOrderByRelationAggregateInput;
    prescriptionItems?: Prisma.PrescriptionItemOrderByRelationAggregateInput;
    medications?: Prisma.MedicationOrderByRelationAggregateInput;
    dispenseRecords?: Prisma.DispenseRecordOrderByRelationAggregateInput;
    dispenseItems?: Prisma.DispenseItemOrderByRelationAggregateInput;
    labTestCatalogs?: Prisma.LabTestCatalogOrderByRelationAggregateInput;
    labOrders?: Prisma.LabOrderOrderByRelationAggregateInput;
    labOrderItems?: Prisma.LabOrderItemOrderByRelationAggregateInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogOrderByRelationAggregateInput;
    radiologyOrders?: Prisma.RadiologyOrderOrderByRelationAggregateInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemOrderByRelationAggregateInput;
    inventoryItems?: Prisma.InventoryItemOrderByRelationAggregateInput;
    stockMovements?: Prisma.StockMovementOrderByRelationAggregateInput;
    invoices?: Prisma.InvoiceOrderByRelationAggregateInput;
    invoiceItems?: Prisma.InvoiceItemOrderByRelationAggregateInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventOrderByRelationAggregateInput;
    auditLogs?: Prisma.AuditLogOrderByRelationAggregateInput;
    notifications?: Prisma.NotificationOrderByRelationAggregateInput;
    files?: Prisma.FileAttachmentOrderByRelationAggregateInput;
    mrnSequences?: Prisma.MrnSequenceOrderByRelationAggregateInput;
    _relevance?: Prisma.TenantOrderByRelevanceInput;
};
export type TenantWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    slug?: string;
    currentSubscriptionId?: string;
    AND?: Prisma.TenantWhereInput | Prisma.TenantWhereInput[];
    OR?: Prisma.TenantWhereInput[];
    NOT?: Prisma.TenantWhereInput | Prisma.TenantWhereInput[];
    name?: Prisma.StringFilter<"Tenant"> | string;
    legalName?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    logoUrl?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    email?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    phone?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    website?: Prisma.StringNullableFilter<"Tenant"> | string | null;
    status?: Prisma.EnumTenantStatusFilter<"Tenant"> | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFilter<"Tenant"> | $Enums.Currency;
    defaultTimezone?: Prisma.StringFilter<"Tenant"> | string;
    defaultLocale?: Prisma.StringFilter<"Tenant"> | string;
    createdAt?: Prisma.DateTimeFilter<"Tenant"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Tenant"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Tenant"> | Date | string | null;
    queueSequence?: Prisma.QueueSequenceListRelationFilter;
    currentSubscription?: Prisma.XOR<Prisma.TenantSubscriptionNullableScalarRelationFilter, Prisma.TenantSubscriptionWhereInput> | null;
    subscriptions?: Prisma.TenantSubscriptionListRelationFilter;
    settings?: Prisma.TenantSettingListRelationFilter;
    memberships?: Prisma.MembershipListRelationFilter;
    membershipInvites?: Prisma.MembershipInviteListRelationFilter;
    roles?: Prisma.RoleListRelationFilter;
    locations?: Prisma.LocationListRelationFilter;
    departments?: Prisma.DepartmentListRelationFilter;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    wards?: Prisma.WardListRelationFilter;
    rooms?: Prisma.RoomListRelationFilter;
    beds?: Prisma.BedListRelationFilter;
    patients?: Prisma.PatientListRelationFilter;
    allergies?: Prisma.AllergyListRelationFilter;
    insurancePolicies?: Prisma.InsurancePolicyListRelationFilter;
    emergencyContacts?: Prisma.EmergencyContactListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    admissions?: Prisma.AdmissionListRelationFilter;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    prescriptions?: Prisma.PrescriptionListRelationFilter;
    prescriptionItems?: Prisma.PrescriptionItemListRelationFilter;
    medications?: Prisma.MedicationListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
    labTestCatalogs?: Prisma.LabTestCatalogListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    labOrderItems?: Prisma.LabOrderItemListRelationFilter;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    radiologyOrderItems?: Prisma.RadiologyOrderItemListRelationFilter;
    inventoryItems?: Prisma.InventoryItemListRelationFilter;
    stockMovements?: Prisma.StockMovementListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    invoiceItems?: Prisma.InvoiceItemListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    files?: Prisma.FileAttachmentListRelationFilter;
    mrnSequences?: Prisma.MrnSequenceListRelationFilter;
}, "id" | "slug" | "currentSubscriptionId">;
export type TenantOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    legalName?: Prisma.SortOrderInput | Prisma.SortOrder;
    logoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    website?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    defaultCurrency?: Prisma.SortOrder;
    defaultTimezone?: Prisma.SortOrder;
    defaultLocale?: Prisma.SortOrder;
    currentSubscriptionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.TenantCountOrderByAggregateInput;
    _max?: Prisma.TenantMaxOrderByAggregateInput;
    _min?: Prisma.TenantMinOrderByAggregateInput;
};
export type TenantScalarWhereWithAggregatesInput = {
    AND?: Prisma.TenantScalarWhereWithAggregatesInput | Prisma.TenantScalarWhereWithAggregatesInput[];
    OR?: Prisma.TenantScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TenantScalarWhereWithAggregatesInput | Prisma.TenantScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Tenant"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Tenant"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Tenant"> | string;
    legalName?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    logoUrl?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    email?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    website?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    status?: Prisma.EnumTenantStatusWithAggregatesFilter<"Tenant"> | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyWithAggregatesFilter<"Tenant"> | $Enums.Currency;
    defaultTimezone?: Prisma.StringWithAggregatesFilter<"Tenant"> | string;
    defaultLocale?: Prisma.StringWithAggregatesFilter<"Tenant"> | string;
    currentSubscriptionId?: Prisma.StringNullableWithAggregatesFilter<"Tenant"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Tenant"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Tenant"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Tenant"> | Date | string | null;
};
export type TenantCreateInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateManyInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type TenantUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TenantUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TenantScalarRelationFilter = {
    is?: Prisma.TenantWhereInput;
    isNot?: Prisma.TenantWhereInput;
};
export type TenantNullableScalarRelationFilter = {
    is?: Prisma.TenantWhereInput | null;
    isNot?: Prisma.TenantWhereInput | null;
};
export type TenantOrderByRelevanceInput = {
    fields: Prisma.TenantOrderByRelevanceFieldEnum | Prisma.TenantOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type TenantCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    legalName?: Prisma.SortOrder;
    logoUrl?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    website?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    defaultCurrency?: Prisma.SortOrder;
    defaultTimezone?: Prisma.SortOrder;
    defaultLocale?: Prisma.SortOrder;
    currentSubscriptionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type TenantMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    legalName?: Prisma.SortOrder;
    logoUrl?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    website?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    defaultCurrency?: Prisma.SortOrder;
    defaultTimezone?: Prisma.SortOrder;
    defaultLocale?: Prisma.SortOrder;
    currentSubscriptionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type TenantMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    legalName?: Prisma.SortOrder;
    logoUrl?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    website?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    defaultCurrency?: Prisma.SortOrder;
    defaultTimezone?: Prisma.SortOrder;
    defaultLocale?: Prisma.SortOrder;
    currentSubscriptionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type TenantCreateNestedOneWithoutMembershipsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMembershipsInput, Prisma.TenantUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMembershipsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMembershipsInput, Prisma.TenantUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMembershipsInput;
    upsert?: Prisma.TenantUpsertWithoutMembershipsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutMembershipsInput, Prisma.TenantUpdateWithoutMembershipsInput>, Prisma.TenantUncheckedUpdateWithoutMembershipsInput>;
};
export type TenantCreateNestedOneWithoutMembershipInvitesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMembershipInvitesInput, Prisma.TenantUncheckedCreateWithoutMembershipInvitesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMembershipInvitesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMembershipInvitesInput, Prisma.TenantUncheckedCreateWithoutMembershipInvitesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMembershipInvitesInput;
    upsert?: Prisma.TenantUpsertWithoutMembershipInvitesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutMembershipInvitesInput, Prisma.TenantUpdateWithoutMembershipInvitesInput>, Prisma.TenantUncheckedUpdateWithoutMembershipInvitesInput>;
};
export type TenantCreateNestedOneWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRolesInput, Prisma.TenantUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRolesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRolesInput, Prisma.TenantUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRolesInput;
    upsert?: Prisma.TenantUpsertWithoutRolesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutRolesInput, Prisma.TenantUpdateWithoutRolesInput>, Prisma.TenantUncheckedUpdateWithoutRolesInput>;
};
export type TenantCreateNestedOneWithoutAdmissionsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAdmissionsInput, Prisma.TenantUncheckedCreateWithoutAdmissionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAdmissionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutAdmissionsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAdmissionsInput, Prisma.TenantUncheckedCreateWithoutAdmissionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAdmissionsInput;
    upsert?: Prisma.TenantUpsertWithoutAdmissionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutAdmissionsInput, Prisma.TenantUpdateWithoutAdmissionsInput>, Prisma.TenantUncheckedUpdateWithoutAdmissionsInput>;
};
export type TenantCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAppointmentsInput, Prisma.TenantUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAppointmentsInput, Prisma.TenantUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.TenantUpsertWithoutAppointmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.TenantUpdateWithoutAppointmentsInput>, Prisma.TenantUncheckedUpdateWithoutAppointmentsInput>;
};
export type TenantCreateNestedOneWithoutDiagnosesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDiagnosesInput, Prisma.TenantUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDiagnosesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutDiagnosesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDiagnosesInput, Prisma.TenantUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDiagnosesInput;
    upsert?: Prisma.TenantUpsertWithoutDiagnosesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutDiagnosesInput, Prisma.TenantUpdateWithoutDiagnosesInput>, Prisma.TenantUncheckedUpdateWithoutDiagnosesInput>;
};
export type TenantCreateNestedOneWithoutEncountersInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutEncountersInput, Prisma.TenantUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutEncountersInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutEncountersNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutEncountersInput, Prisma.TenantUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutEncountersInput;
    upsert?: Prisma.TenantUpsertWithoutEncountersInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutEncountersInput, Prisma.TenantUpdateWithoutEncountersInput>, Prisma.TenantUncheckedUpdateWithoutEncountersInput>;
};
export type TenantCreateNestedOneWithoutPrescriptionsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPrescriptionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutPrescriptionsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPrescriptionsInput;
    upsert?: Prisma.TenantUpsertWithoutPrescriptionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutPrescriptionsInput, Prisma.TenantUpdateWithoutPrescriptionsInput>, Prisma.TenantUncheckedUpdateWithoutPrescriptionsInput>;
};
export type TenantCreateNestedOneWithoutPrescriptionItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPrescriptionItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutPrescriptionItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPrescriptionItemsInput;
    upsert?: Prisma.TenantUpsertWithoutPrescriptionItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutPrescriptionItemsInput, Prisma.TenantUpdateWithoutPrescriptionItemsInput>, Prisma.TenantUncheckedUpdateWithoutPrescriptionItemsInput>;
};
export type TenantCreateNestedOneWithoutQueueSequenceInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutQueueSequenceInput, Prisma.TenantUncheckedCreateWithoutQueueSequenceInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutQueueSequenceInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutQueueSequenceNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutQueueSequenceInput, Prisma.TenantUncheckedCreateWithoutQueueSequenceInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutQueueSequenceInput;
    upsert?: Prisma.TenantUpsertWithoutQueueSequenceInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutQueueSequenceInput, Prisma.TenantUpdateWithoutQueueSequenceInput>, Prisma.TenantUncheckedUpdateWithoutQueueSequenceInput>;
};
export type TenantCreateNestedOneWithoutVitalSignsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutVitalSignsInput, Prisma.TenantUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutVitalSignsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutVitalSignsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutVitalSignsInput, Prisma.TenantUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutVitalSignsInput;
    upsert?: Prisma.TenantUpsertWithoutVitalSignsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutVitalSignsInput, Prisma.TenantUpdateWithoutVitalSignsInput>, Prisma.TenantUncheckedUpdateWithoutVitalSignsInput>;
};
export type TenantCreateNestedOneWithoutInvoicesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInvoicesInput, Prisma.TenantUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInvoicesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutInvoicesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInvoicesInput, Prisma.TenantUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInvoicesInput;
    upsert?: Prisma.TenantUpsertWithoutInvoicesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutInvoicesInput, Prisma.TenantUpdateWithoutInvoicesInput>, Prisma.TenantUncheckedUpdateWithoutInvoicesInput>;
};
export type TenantCreateNestedOneWithoutInvoiceItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInvoiceItemsInput, Prisma.TenantUncheckedCreateWithoutInvoiceItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInvoiceItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutInvoiceItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInvoiceItemsInput, Prisma.TenantUncheckedCreateWithoutInvoiceItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInvoiceItemsInput;
    upsert?: Prisma.TenantUpsertWithoutInvoiceItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutInvoiceItemsInput, Prisma.TenantUpdateWithoutInvoiceItemsInput>, Prisma.TenantUncheckedUpdateWithoutInvoiceItemsInput>;
};
export type TenantCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPaymentsInput, Prisma.TenantUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPaymentsInput, Prisma.TenantUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.TenantUpsertWithoutPaymentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutPaymentsInput, Prisma.TenantUpdateWithoutPaymentsInput>, Prisma.TenantUncheckedUpdateWithoutPaymentsInput>;
};
export type TenantCreateNestedOneWithoutInventoryItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInventoryItemsInput, Prisma.TenantUncheckedCreateWithoutInventoryItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInventoryItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutInventoryItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInventoryItemsInput, Prisma.TenantUncheckedCreateWithoutInventoryItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInventoryItemsInput;
    upsert?: Prisma.TenantUpsertWithoutInventoryItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutInventoryItemsInput, Prisma.TenantUpdateWithoutInventoryItemsInput>, Prisma.TenantUncheckedUpdateWithoutInventoryItemsInput>;
};
export type TenantCreateNestedOneWithoutStockMovementsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStockMovementsInput, Prisma.TenantUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStockMovementsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutStockMovementsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStockMovementsInput, Prisma.TenantUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStockMovementsInput;
    upsert?: Prisma.TenantUpsertWithoutStockMovementsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutStockMovementsInput, Prisma.TenantUpdateWithoutStockMovementsInput>, Prisma.TenantUncheckedUpdateWithoutStockMovementsInput>;
};
export type TenantCreateNestedOneWithoutLabOrdersInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabOrdersInput, Prisma.TenantUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabOrdersInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutLabOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabOrdersInput, Prisma.TenantUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabOrdersInput;
    upsert?: Prisma.TenantUpsertWithoutLabOrdersInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutLabOrdersInput, Prisma.TenantUpdateWithoutLabOrdersInput>, Prisma.TenantUncheckedUpdateWithoutLabOrdersInput>;
};
export type TenantCreateNestedOneWithoutLabOrderItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabOrderItemsInput, Prisma.TenantUncheckedCreateWithoutLabOrderItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabOrderItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutLabOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabOrderItemsInput, Prisma.TenantUncheckedCreateWithoutLabOrderItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabOrderItemsInput;
    upsert?: Prisma.TenantUpsertWithoutLabOrderItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutLabOrderItemsInput, Prisma.TenantUpdateWithoutLabOrderItemsInput>, Prisma.TenantUncheckedUpdateWithoutLabOrderItemsInput>;
};
export type TenantCreateNestedOneWithoutLabTestCatalogsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutLabTestCatalogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabTestCatalogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutLabTestCatalogsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutLabTestCatalogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLabTestCatalogsInput;
    upsert?: Prisma.TenantUpsertWithoutLabTestCatalogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutLabTestCatalogsInput, Prisma.TenantUpdateWithoutLabTestCatalogsInput>, Prisma.TenantUncheckedUpdateWithoutLabTestCatalogsInput>;
};
export type TenantCreateNestedOneWithoutDepartmentsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDepartmentsInput, Prisma.TenantUncheckedCreateWithoutDepartmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDepartmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutDepartmentsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDepartmentsInput, Prisma.TenantUncheckedCreateWithoutDepartmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDepartmentsInput;
    upsert?: Prisma.TenantUpsertWithoutDepartmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutDepartmentsInput, Prisma.TenantUpdateWithoutDepartmentsInput>, Prisma.TenantUncheckedUpdateWithoutDepartmentsInput>;
};
export type TenantCreateNestedOneWithoutLocationsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLocationsInput, Prisma.TenantUncheckedCreateWithoutLocationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLocationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutLocationsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutLocationsInput, Prisma.TenantUncheckedCreateWithoutLocationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutLocationsInput;
    upsert?: Prisma.TenantUpsertWithoutLocationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutLocationsInput, Prisma.TenantUpdateWithoutLocationsInput>, Prisma.TenantUncheckedUpdateWithoutLocationsInput>;
};
export type TenantCreateNestedOneWithoutRoomsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRoomsInput, Prisma.TenantUncheckedCreateWithoutRoomsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRoomsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutRoomsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRoomsInput, Prisma.TenantUncheckedCreateWithoutRoomsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRoomsInput;
    upsert?: Prisma.TenantUpsertWithoutRoomsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutRoomsInput, Prisma.TenantUpdateWithoutRoomsInput>, Prisma.TenantUncheckedUpdateWithoutRoomsInput>;
};
export type TenantCreateNestedOneWithoutBedsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutBedsInput, Prisma.TenantUncheckedCreateWithoutBedsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutBedsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutBedsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutBedsInput, Prisma.TenantUncheckedCreateWithoutBedsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutBedsInput;
    upsert?: Prisma.TenantUpsertWithoutBedsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutBedsInput, Prisma.TenantUpdateWithoutBedsInput>, Prisma.TenantUncheckedUpdateWithoutBedsInput>;
};
export type TenantCreateNestedOneWithoutStaffProfilesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStaffProfilesInput, Prisma.TenantUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStaffProfilesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutStaffProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStaffProfilesInput, Prisma.TenantUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStaffProfilesInput;
    upsert?: Prisma.TenantUpsertWithoutStaffProfilesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutStaffProfilesInput, Prisma.TenantUpdateWithoutStaffProfilesInput>, Prisma.TenantUncheckedUpdateWithoutStaffProfilesInput>;
};
export type TenantCreateNestedOneWithoutStaffAssignmentsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStaffAssignmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutStaffAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutStaffAssignmentsInput;
    upsert?: Prisma.TenantUpsertWithoutStaffAssignmentsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutStaffAssignmentsInput, Prisma.TenantUpdateWithoutStaffAssignmentsInput>, Prisma.TenantUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type TenantCreateNestedOneWithoutWardsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutWardsInput, Prisma.TenantUncheckedCreateWithoutWardsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutWardsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutWardsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutWardsInput, Prisma.TenantUncheckedCreateWithoutWardsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutWardsInput;
    upsert?: Prisma.TenantUpsertWithoutWardsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutWardsInput, Prisma.TenantUpdateWithoutWardsInput>, Prisma.TenantUncheckedUpdateWithoutWardsInput>;
};
export type TenantCreateNestedOneWithoutAllergiesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAllergiesInput, Prisma.TenantUncheckedCreateWithoutAllergiesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAllergiesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutAllergiesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAllergiesInput, Prisma.TenantUncheckedCreateWithoutAllergiesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAllergiesInput;
    upsert?: Prisma.TenantUpsertWithoutAllergiesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutAllergiesInput, Prisma.TenantUpdateWithoutAllergiesInput>, Prisma.TenantUncheckedUpdateWithoutAllergiesInput>;
};
export type TenantCreateNestedOneWithoutEmergencyContactsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutEmergencyContactsInput, Prisma.TenantUncheckedCreateWithoutEmergencyContactsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutEmergencyContactsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutEmergencyContactsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutEmergencyContactsInput, Prisma.TenantUncheckedCreateWithoutEmergencyContactsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutEmergencyContactsInput;
    upsert?: Prisma.TenantUpsertWithoutEmergencyContactsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutEmergencyContactsInput, Prisma.TenantUpdateWithoutEmergencyContactsInput>, Prisma.TenantUncheckedUpdateWithoutEmergencyContactsInput>;
};
export type TenantCreateNestedOneWithoutInsurancePoliciesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedCreateWithoutInsurancePoliciesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInsurancePoliciesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutInsurancePoliciesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedCreateWithoutInsurancePoliciesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutInsurancePoliciesInput;
    upsert?: Prisma.TenantUpsertWithoutInsurancePoliciesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutInsurancePoliciesInput, Prisma.TenantUpdateWithoutInsurancePoliciesInput>, Prisma.TenantUncheckedUpdateWithoutInsurancePoliciesInput>;
};
export type TenantCreateNestedOneWithoutPatientsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPatientsInput, Prisma.TenantUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPatientsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutPatientsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutPatientsInput, Prisma.TenantUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutPatientsInput;
    upsert?: Prisma.TenantUpsertWithoutPatientsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutPatientsInput, Prisma.TenantUpdateWithoutPatientsInput>, Prisma.TenantUncheckedUpdateWithoutPatientsInput>;
};
export type TenantCreateNestedOneWithoutDispenseRecordsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDispenseRecordsInput, Prisma.TenantUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDispenseRecordsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDispenseRecordsInput, Prisma.TenantUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDispenseRecordsInput;
    upsert?: Prisma.TenantUpsertWithoutDispenseRecordsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutDispenseRecordsInput, Prisma.TenantUpdateWithoutDispenseRecordsInput>, Prisma.TenantUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type TenantCreateNestedOneWithoutDispenseItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDispenseItemsInput, Prisma.TenantUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDispenseItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutDispenseItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutDispenseItemsInput, Prisma.TenantUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutDispenseItemsInput;
    upsert?: Prisma.TenantUpsertWithoutDispenseItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutDispenseItemsInput, Prisma.TenantUpdateWithoutDispenseItemsInput>, Prisma.TenantUncheckedUpdateWithoutDispenseItemsInput>;
};
export type TenantCreateNestedOneWithoutMedicationsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMedicationsInput, Prisma.TenantUncheckedCreateWithoutMedicationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMedicationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutMedicationsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMedicationsInput, Prisma.TenantUncheckedCreateWithoutMedicationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMedicationsInput;
    upsert?: Prisma.TenantUpsertWithoutMedicationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutMedicationsInput, Prisma.TenantUpdateWithoutMedicationsInput>, Prisma.TenantUncheckedUpdateWithoutMedicationsInput>;
};
export type TenantCreateNestedOneWithoutRadiologyOrdersInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyOrdersInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyOrdersInput;
    upsert?: Prisma.TenantUpsertWithoutRadiologyOrdersInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutRadiologyOrdersInput, Prisma.TenantUpdateWithoutRadiologyOrdersInput>, Prisma.TenantUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type TenantCreateNestedOneWithoutRadiologyOrderItemsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrderItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyOrderItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutRadiologyOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrderItemsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyOrderItemsInput;
    upsert?: Prisma.TenantUpsertWithoutRadiologyOrderItemsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutRadiologyOrderItemsInput, Prisma.TenantUpdateWithoutRadiologyOrderItemsInput>, Prisma.TenantUncheckedUpdateWithoutRadiologyOrderItemsInput>;
};
export type TenantCreateNestedOneWithoutRadiologyTestCatalogsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutRadiologyTestCatalogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyTestCatalogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutRadiologyTestCatalogsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutRadiologyTestCatalogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutRadiologyTestCatalogsInput;
    upsert?: Prisma.TenantUpsertWithoutRadiologyTestCatalogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutRadiologyTestCatalogsInput, Prisma.TenantUpdateWithoutRadiologyTestCatalogsInput>, Prisma.TenantUncheckedUpdateWithoutRadiologyTestCatalogsInput>;
};
export type TenantCreateNestedOneWithoutAuditLogsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAuditLogsInput, Prisma.TenantUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAuditLogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutAuditLogsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutAuditLogsInput, Prisma.TenantUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutAuditLogsInput;
    upsert?: Prisma.TenantUpsertWithoutAuditLogsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutAuditLogsInput, Prisma.TenantUpdateWithoutAuditLogsInput>, Prisma.TenantUncheckedUpdateWithoutAuditLogsInput>;
};
export type TenantCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutNotificationsInput, Prisma.TenantUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutNotificationsInput, Prisma.TenantUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.TenantUpsertWithoutNotificationsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutNotificationsInput, Prisma.TenantUpdateWithoutNotificationsInput>, Prisma.TenantUncheckedUpdateWithoutNotificationsInput>;
};
export type TenantCreateNestedOneWithoutFilesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutFilesInput, Prisma.TenantUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutFilesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutFilesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutFilesInput, Prisma.TenantUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutFilesInput;
    upsert?: Prisma.TenantUpsertWithoutFilesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutFilesInput, Prisma.TenantUpdateWithoutFilesInput>, Prisma.TenantUncheckedUpdateWithoutFilesInput>;
};
export type TenantCreateNestedOneWithoutSettingsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutSettingsInput, Prisma.TenantUncheckedCreateWithoutSettingsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutSettingsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutSettingsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutSettingsInput, Prisma.TenantUncheckedCreateWithoutSettingsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutSettingsInput;
    upsert?: Prisma.TenantUpsertWithoutSettingsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutSettingsInput, Prisma.TenantUpdateWithoutSettingsInput>, Prisma.TenantUncheckedUpdateWithoutSettingsInput>;
};
export type TenantCreateNestedOneWithoutSubscriptionsInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutSubscriptionsInput, Prisma.TenantUncheckedCreateWithoutSubscriptionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutSubscriptionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantCreateNestedOneWithoutCurrentSubscriptionInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutCurrentSubscriptionInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutCurrentSubscriptionInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutSubscriptionsInput, Prisma.TenantUncheckedCreateWithoutSubscriptionsInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutSubscriptionsInput;
    upsert?: Prisma.TenantUpsertWithoutSubscriptionsInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutSubscriptionsInput, Prisma.TenantUpdateWithoutSubscriptionsInput>, Prisma.TenantUncheckedUpdateWithoutSubscriptionsInput>;
};
export type TenantUpdateOneWithoutCurrentSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutCurrentSubscriptionInput;
    upsert?: Prisma.TenantUpsertWithoutCurrentSubscriptionInput;
    disconnect?: Prisma.TenantWhereInput | boolean;
    delete?: Prisma.TenantWhereInput | boolean;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutCurrentSubscriptionInput, Prisma.TenantUpdateWithoutCurrentSubscriptionInput>, Prisma.TenantUncheckedUpdateWithoutCurrentSubscriptionInput>;
};
export type TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutCurrentSubscriptionInput;
    upsert?: Prisma.TenantUpsertWithoutCurrentSubscriptionInput;
    disconnect?: Prisma.TenantWhereInput | boolean;
    delete?: Prisma.TenantWhereInput | boolean;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutCurrentSubscriptionInput, Prisma.TenantUpdateWithoutCurrentSubscriptionInput>, Prisma.TenantUncheckedUpdateWithoutCurrentSubscriptionInput>;
};
export type TenantCreateNestedOneWithoutTenantSubscriptionEventInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedCreateWithoutTenantSubscriptionEventInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutTenantSubscriptionEventInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutTenantSubscriptionEventNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedCreateWithoutTenantSubscriptionEventInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutTenantSubscriptionEventInput;
    upsert?: Prisma.TenantUpsertWithoutTenantSubscriptionEventInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutTenantSubscriptionEventInput, Prisma.TenantUpdateWithoutTenantSubscriptionEventInput>, Prisma.TenantUncheckedUpdateWithoutTenantSubscriptionEventInput>;
};
export type EnumTenantStatusFieldUpdateOperationsInput = {
    set?: $Enums.TenantStatus;
};
export type TenantCreateNestedOneWithoutMrnSequencesInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMrnSequencesInput, Prisma.TenantUncheckedCreateWithoutMrnSequencesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMrnSequencesInput;
    connect?: Prisma.TenantWhereUniqueInput;
};
export type TenantUpdateOneRequiredWithoutMrnSequencesNestedInput = {
    create?: Prisma.XOR<Prisma.TenantCreateWithoutMrnSequencesInput, Prisma.TenantUncheckedCreateWithoutMrnSequencesInput>;
    connectOrCreate?: Prisma.TenantCreateOrConnectWithoutMrnSequencesInput;
    upsert?: Prisma.TenantUpsertWithoutMrnSequencesInput;
    connect?: Prisma.TenantWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantUpdateToOneWithWhereWithoutMrnSequencesInput, Prisma.TenantUpdateWithoutMrnSequencesInput>, Prisma.TenantUncheckedUpdateWithoutMrnSequencesInput>;
};
export type TenantCreateWithoutMembershipsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutMembershipsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutMembershipsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMembershipsInput, Prisma.TenantUncheckedCreateWithoutMembershipsInput>;
};
export type TenantUpsertWithoutMembershipsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutMembershipsInput, Prisma.TenantUncheckedUpdateWithoutMembershipsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMembershipsInput, Prisma.TenantUncheckedCreateWithoutMembershipsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutMembershipsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutMembershipsInput, Prisma.TenantUncheckedUpdateWithoutMembershipsInput>;
};
export type TenantUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutMembershipInvitesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutMembershipInvitesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutMembershipInvitesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMembershipInvitesInput, Prisma.TenantUncheckedCreateWithoutMembershipInvitesInput>;
};
export type TenantUpsertWithoutMembershipInvitesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutMembershipInvitesInput, Prisma.TenantUncheckedUpdateWithoutMembershipInvitesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMembershipInvitesInput, Prisma.TenantUncheckedCreateWithoutMembershipInvitesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutMembershipInvitesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutMembershipInvitesInput, Prisma.TenantUncheckedUpdateWithoutMembershipInvitesInput>;
};
export type TenantUpdateWithoutMembershipInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutMembershipInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutRolesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutRolesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutRolesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRolesInput, Prisma.TenantUncheckedCreateWithoutRolesInput>;
};
export type TenantUpsertWithoutRolesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutRolesInput, Prisma.TenantUncheckedUpdateWithoutRolesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRolesInput, Prisma.TenantUncheckedCreateWithoutRolesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutRolesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutRolesInput, Prisma.TenantUncheckedUpdateWithoutRolesInput>;
};
export type TenantUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutAdmissionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutAdmissionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutAdmissionsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAdmissionsInput, Prisma.TenantUncheckedCreateWithoutAdmissionsInput>;
};
export type TenantUpsertWithoutAdmissionsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutAdmissionsInput, Prisma.TenantUncheckedUpdateWithoutAdmissionsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAdmissionsInput, Prisma.TenantUncheckedCreateWithoutAdmissionsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutAdmissionsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutAdmissionsInput, Prisma.TenantUncheckedUpdateWithoutAdmissionsInput>;
};
export type TenantUpdateWithoutAdmissionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutAdmissionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutAppointmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAppointmentsInput, Prisma.TenantUncheckedCreateWithoutAppointmentsInput>;
};
export type TenantUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutAppointmentsInput, Prisma.TenantUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAppointmentsInput, Prisma.TenantUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutAppointmentsInput, Prisma.TenantUncheckedUpdateWithoutAppointmentsInput>;
};
export type TenantUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutDiagnosesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutDiagnosesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutDiagnosesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDiagnosesInput, Prisma.TenantUncheckedCreateWithoutDiagnosesInput>;
};
export type TenantUpsertWithoutDiagnosesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutDiagnosesInput, Prisma.TenantUncheckedUpdateWithoutDiagnosesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDiagnosesInput, Prisma.TenantUncheckedCreateWithoutDiagnosesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutDiagnosesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutDiagnosesInput, Prisma.TenantUncheckedUpdateWithoutDiagnosesInput>;
};
export type TenantUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutEncountersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutEncountersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutEncountersInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutEncountersInput, Prisma.TenantUncheckedCreateWithoutEncountersInput>;
};
export type TenantUpsertWithoutEncountersInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutEncountersInput, Prisma.TenantUncheckedUpdateWithoutEncountersInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutEncountersInput, Prisma.TenantUncheckedCreateWithoutEncountersInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutEncountersInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutEncountersInput, Prisma.TenantUncheckedUpdateWithoutEncountersInput>;
};
export type TenantUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutPrescriptionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutPrescriptionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutPrescriptionsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionsInput>;
};
export type TenantUpsertWithoutPrescriptionsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutPrescriptionsInput, Prisma.TenantUncheckedUpdateWithoutPrescriptionsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutPrescriptionsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutPrescriptionsInput, Prisma.TenantUncheckedUpdateWithoutPrescriptionsInput>;
};
export type TenantUpdateWithoutPrescriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutPrescriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutPrescriptionItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutPrescriptionItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutPrescriptionItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionItemsInput>;
};
export type TenantUpsertWithoutPrescriptionItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedUpdateWithoutPrescriptionItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedCreateWithoutPrescriptionItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutPrescriptionItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutPrescriptionItemsInput, Prisma.TenantUncheckedUpdateWithoutPrescriptionItemsInput>;
};
export type TenantUpdateWithoutPrescriptionItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutPrescriptionItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutQueueSequenceInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutQueueSequenceInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutQueueSequenceInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutQueueSequenceInput, Prisma.TenantUncheckedCreateWithoutQueueSequenceInput>;
};
export type TenantUpsertWithoutQueueSequenceInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutQueueSequenceInput, Prisma.TenantUncheckedUpdateWithoutQueueSequenceInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutQueueSequenceInput, Prisma.TenantUncheckedCreateWithoutQueueSequenceInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutQueueSequenceInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutQueueSequenceInput, Prisma.TenantUncheckedUpdateWithoutQueueSequenceInput>;
};
export type TenantUpdateWithoutQueueSequenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutQueueSequenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutVitalSignsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutVitalSignsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutVitalSignsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutVitalSignsInput, Prisma.TenantUncheckedCreateWithoutVitalSignsInput>;
};
export type TenantUpsertWithoutVitalSignsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutVitalSignsInput, Prisma.TenantUncheckedUpdateWithoutVitalSignsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutVitalSignsInput, Prisma.TenantUncheckedCreateWithoutVitalSignsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutVitalSignsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutVitalSignsInput, Prisma.TenantUncheckedUpdateWithoutVitalSignsInput>;
};
export type TenantUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutInvoicesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutInvoicesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutInvoicesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInvoicesInput, Prisma.TenantUncheckedCreateWithoutInvoicesInput>;
};
export type TenantUpsertWithoutInvoicesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutInvoicesInput, Prisma.TenantUncheckedUpdateWithoutInvoicesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInvoicesInput, Prisma.TenantUncheckedCreateWithoutInvoicesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutInvoicesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutInvoicesInput, Prisma.TenantUncheckedUpdateWithoutInvoicesInput>;
};
export type TenantUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutInvoiceItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutInvoiceItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutInvoiceItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInvoiceItemsInput, Prisma.TenantUncheckedCreateWithoutInvoiceItemsInput>;
};
export type TenantUpsertWithoutInvoiceItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutInvoiceItemsInput, Prisma.TenantUncheckedUpdateWithoutInvoiceItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInvoiceItemsInput, Prisma.TenantUncheckedCreateWithoutInvoiceItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutInvoiceItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutInvoiceItemsInput, Prisma.TenantUncheckedUpdateWithoutInvoiceItemsInput>;
};
export type TenantUpdateWithoutInvoiceItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutInvoiceItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutPaymentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPaymentsInput, Prisma.TenantUncheckedCreateWithoutPaymentsInput>;
};
export type TenantUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutPaymentsInput, Prisma.TenantUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPaymentsInput, Prisma.TenantUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutPaymentsInput, Prisma.TenantUncheckedUpdateWithoutPaymentsInput>;
};
export type TenantUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutInventoryItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutInventoryItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutInventoryItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInventoryItemsInput, Prisma.TenantUncheckedCreateWithoutInventoryItemsInput>;
};
export type TenantUpsertWithoutInventoryItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutInventoryItemsInput, Prisma.TenantUncheckedUpdateWithoutInventoryItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInventoryItemsInput, Prisma.TenantUncheckedCreateWithoutInventoryItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutInventoryItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutInventoryItemsInput, Prisma.TenantUncheckedUpdateWithoutInventoryItemsInput>;
};
export type TenantUpdateWithoutInventoryItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutInventoryItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutStockMovementsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutStockMovementsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutStockMovementsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStockMovementsInput, Prisma.TenantUncheckedCreateWithoutStockMovementsInput>;
};
export type TenantUpsertWithoutStockMovementsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutStockMovementsInput, Prisma.TenantUncheckedUpdateWithoutStockMovementsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStockMovementsInput, Prisma.TenantUncheckedCreateWithoutStockMovementsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutStockMovementsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutStockMovementsInput, Prisma.TenantUncheckedUpdateWithoutStockMovementsInput>;
};
export type TenantUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutLabOrdersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutLabOrdersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutLabOrdersInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabOrdersInput, Prisma.TenantUncheckedCreateWithoutLabOrdersInput>;
};
export type TenantUpsertWithoutLabOrdersInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutLabOrdersInput, Prisma.TenantUncheckedUpdateWithoutLabOrdersInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabOrdersInput, Prisma.TenantUncheckedCreateWithoutLabOrdersInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutLabOrdersInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutLabOrdersInput, Prisma.TenantUncheckedUpdateWithoutLabOrdersInput>;
};
export type TenantUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutLabOrderItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutLabOrderItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutLabOrderItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabOrderItemsInput, Prisma.TenantUncheckedCreateWithoutLabOrderItemsInput>;
};
export type TenantUpsertWithoutLabOrderItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutLabOrderItemsInput, Prisma.TenantUncheckedUpdateWithoutLabOrderItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabOrderItemsInput, Prisma.TenantUncheckedCreateWithoutLabOrderItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutLabOrderItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutLabOrderItemsInput, Prisma.TenantUncheckedUpdateWithoutLabOrderItemsInput>;
};
export type TenantUpdateWithoutLabOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutLabOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutLabTestCatalogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutLabTestCatalogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutLabTestCatalogsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutLabTestCatalogsInput>;
};
export type TenantUpsertWithoutLabTestCatalogsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedUpdateWithoutLabTestCatalogsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutLabTestCatalogsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutLabTestCatalogsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutLabTestCatalogsInput, Prisma.TenantUncheckedUpdateWithoutLabTestCatalogsInput>;
};
export type TenantUpdateWithoutLabTestCatalogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutLabTestCatalogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutDepartmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutDepartmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutDepartmentsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDepartmentsInput, Prisma.TenantUncheckedCreateWithoutDepartmentsInput>;
};
export type TenantUpsertWithoutDepartmentsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutDepartmentsInput, Prisma.TenantUncheckedUpdateWithoutDepartmentsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDepartmentsInput, Prisma.TenantUncheckedCreateWithoutDepartmentsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutDepartmentsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutDepartmentsInput, Prisma.TenantUncheckedUpdateWithoutDepartmentsInput>;
};
export type TenantUpdateWithoutDepartmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutDepartmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutLocationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutLocationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutLocationsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLocationsInput, Prisma.TenantUncheckedCreateWithoutLocationsInput>;
};
export type TenantUpsertWithoutLocationsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutLocationsInput, Prisma.TenantUncheckedUpdateWithoutLocationsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutLocationsInput, Prisma.TenantUncheckedCreateWithoutLocationsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutLocationsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutLocationsInput, Prisma.TenantUncheckedUpdateWithoutLocationsInput>;
};
export type TenantUpdateWithoutLocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutLocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutRoomsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutRoomsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutRoomsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRoomsInput, Prisma.TenantUncheckedCreateWithoutRoomsInput>;
};
export type TenantUpsertWithoutRoomsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutRoomsInput, Prisma.TenantUncheckedUpdateWithoutRoomsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRoomsInput, Prisma.TenantUncheckedCreateWithoutRoomsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutRoomsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutRoomsInput, Prisma.TenantUncheckedUpdateWithoutRoomsInput>;
};
export type TenantUpdateWithoutRoomsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutRoomsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutBedsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutBedsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutBedsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutBedsInput, Prisma.TenantUncheckedCreateWithoutBedsInput>;
};
export type TenantUpsertWithoutBedsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutBedsInput, Prisma.TenantUncheckedUpdateWithoutBedsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutBedsInput, Prisma.TenantUncheckedCreateWithoutBedsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutBedsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutBedsInput, Prisma.TenantUncheckedUpdateWithoutBedsInput>;
};
export type TenantUpdateWithoutBedsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutBedsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutStaffProfilesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutStaffProfilesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutStaffProfilesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStaffProfilesInput, Prisma.TenantUncheckedCreateWithoutStaffProfilesInput>;
};
export type TenantUpsertWithoutStaffProfilesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutStaffProfilesInput, Prisma.TenantUncheckedUpdateWithoutStaffProfilesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStaffProfilesInput, Prisma.TenantUncheckedCreateWithoutStaffProfilesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutStaffProfilesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutStaffProfilesInput, Prisma.TenantUncheckedUpdateWithoutStaffProfilesInput>;
};
export type TenantUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutStaffAssignmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutStaffAssignmentsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutStaffAssignmentsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedCreateWithoutStaffAssignmentsInput>;
};
export type TenantUpsertWithoutStaffAssignmentsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedUpdateWithoutStaffAssignmentsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedCreateWithoutStaffAssignmentsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutStaffAssignmentsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutStaffAssignmentsInput, Prisma.TenantUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type TenantUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutWardsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutWardsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutWardsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutWardsInput, Prisma.TenantUncheckedCreateWithoutWardsInput>;
};
export type TenantUpsertWithoutWardsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutWardsInput, Prisma.TenantUncheckedUpdateWithoutWardsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutWardsInput, Prisma.TenantUncheckedCreateWithoutWardsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutWardsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutWardsInput, Prisma.TenantUncheckedUpdateWithoutWardsInput>;
};
export type TenantUpdateWithoutWardsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutWardsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutAllergiesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutAllergiesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutAllergiesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAllergiesInput, Prisma.TenantUncheckedCreateWithoutAllergiesInput>;
};
export type TenantUpsertWithoutAllergiesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutAllergiesInput, Prisma.TenantUncheckedUpdateWithoutAllergiesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAllergiesInput, Prisma.TenantUncheckedCreateWithoutAllergiesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutAllergiesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutAllergiesInput, Prisma.TenantUncheckedUpdateWithoutAllergiesInput>;
};
export type TenantUpdateWithoutAllergiesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutAllergiesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutEmergencyContactsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutEmergencyContactsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutEmergencyContactsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutEmergencyContactsInput, Prisma.TenantUncheckedCreateWithoutEmergencyContactsInput>;
};
export type TenantUpsertWithoutEmergencyContactsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutEmergencyContactsInput, Prisma.TenantUncheckedUpdateWithoutEmergencyContactsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutEmergencyContactsInput, Prisma.TenantUncheckedCreateWithoutEmergencyContactsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutEmergencyContactsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutEmergencyContactsInput, Prisma.TenantUncheckedUpdateWithoutEmergencyContactsInput>;
};
export type TenantUpdateWithoutEmergencyContactsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutEmergencyContactsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutInsurancePoliciesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutInsurancePoliciesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutInsurancePoliciesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedCreateWithoutInsurancePoliciesInput>;
};
export type TenantUpsertWithoutInsurancePoliciesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedUpdateWithoutInsurancePoliciesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedCreateWithoutInsurancePoliciesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutInsurancePoliciesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutInsurancePoliciesInput, Prisma.TenantUncheckedUpdateWithoutInsurancePoliciesInput>;
};
export type TenantUpdateWithoutInsurancePoliciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutInsurancePoliciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutPatientsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutPatientsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutPatientsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPatientsInput, Prisma.TenantUncheckedCreateWithoutPatientsInput>;
};
export type TenantUpsertWithoutPatientsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutPatientsInput, Prisma.TenantUncheckedUpdateWithoutPatientsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutPatientsInput, Prisma.TenantUncheckedCreateWithoutPatientsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutPatientsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutPatientsInput, Prisma.TenantUncheckedUpdateWithoutPatientsInput>;
};
export type TenantUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutDispenseRecordsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutDispenseRecordsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutDispenseRecordsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDispenseRecordsInput, Prisma.TenantUncheckedCreateWithoutDispenseRecordsInput>;
};
export type TenantUpsertWithoutDispenseRecordsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutDispenseRecordsInput, Prisma.TenantUncheckedUpdateWithoutDispenseRecordsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDispenseRecordsInput, Prisma.TenantUncheckedCreateWithoutDispenseRecordsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutDispenseRecordsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutDispenseRecordsInput, Prisma.TenantUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type TenantUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutDispenseItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutDispenseItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutDispenseItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDispenseItemsInput, Prisma.TenantUncheckedCreateWithoutDispenseItemsInput>;
};
export type TenantUpsertWithoutDispenseItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutDispenseItemsInput, Prisma.TenantUncheckedUpdateWithoutDispenseItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutDispenseItemsInput, Prisma.TenantUncheckedCreateWithoutDispenseItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutDispenseItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutDispenseItemsInput, Prisma.TenantUncheckedUpdateWithoutDispenseItemsInput>;
};
export type TenantUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutMedicationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutMedicationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutMedicationsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMedicationsInput, Prisma.TenantUncheckedCreateWithoutMedicationsInput>;
};
export type TenantUpsertWithoutMedicationsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutMedicationsInput, Prisma.TenantUncheckedUpdateWithoutMedicationsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMedicationsInput, Prisma.TenantUncheckedCreateWithoutMedicationsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutMedicationsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutMedicationsInput, Prisma.TenantUncheckedUpdateWithoutMedicationsInput>;
};
export type TenantUpdateWithoutMedicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutMedicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutRadiologyOrdersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutRadiologyOrdersInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutRadiologyOrdersInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrdersInput>;
};
export type TenantUpsertWithoutRadiologyOrdersInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedUpdateWithoutRadiologyOrdersInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrdersInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutRadiologyOrdersInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyOrdersInput, Prisma.TenantUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type TenantUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutRadiologyOrderItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutRadiologyOrderItemsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutRadiologyOrderItemsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrderItemsInput>;
};
export type TenantUpsertWithoutRadiologyOrderItemsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedUpdateWithoutRadiologyOrderItemsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedCreateWithoutRadiologyOrderItemsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutRadiologyOrderItemsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyOrderItemsInput, Prisma.TenantUncheckedUpdateWithoutRadiologyOrderItemsInput>;
};
export type TenantUpdateWithoutRadiologyOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutRadiologyOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutRadiologyTestCatalogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutRadiologyTestCatalogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutRadiologyTestCatalogsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutRadiologyTestCatalogsInput>;
};
export type TenantUpsertWithoutRadiologyTestCatalogsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedUpdateWithoutRadiologyTestCatalogsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedCreateWithoutRadiologyTestCatalogsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutRadiologyTestCatalogsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutRadiologyTestCatalogsInput, Prisma.TenantUncheckedUpdateWithoutRadiologyTestCatalogsInput>;
};
export type TenantUpdateWithoutRadiologyTestCatalogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutRadiologyTestCatalogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutAuditLogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutAuditLogsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutAuditLogsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAuditLogsInput, Prisma.TenantUncheckedCreateWithoutAuditLogsInput>;
};
export type TenantUpsertWithoutAuditLogsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutAuditLogsInput, Prisma.TenantUncheckedUpdateWithoutAuditLogsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutAuditLogsInput, Prisma.TenantUncheckedCreateWithoutAuditLogsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutAuditLogsInput, Prisma.TenantUncheckedUpdateWithoutAuditLogsInput>;
};
export type TenantUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutNotificationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutNotificationsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutNotificationsInput, Prisma.TenantUncheckedCreateWithoutNotificationsInput>;
};
export type TenantUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutNotificationsInput, Prisma.TenantUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutNotificationsInput, Prisma.TenantUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutNotificationsInput, Prisma.TenantUncheckedUpdateWithoutNotificationsInput>;
};
export type TenantUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutFilesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutFilesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutFilesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutFilesInput, Prisma.TenantUncheckedCreateWithoutFilesInput>;
};
export type TenantUpsertWithoutFilesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutFilesInput, Prisma.TenantUncheckedUpdateWithoutFilesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutFilesInput, Prisma.TenantUncheckedCreateWithoutFilesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutFilesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutFilesInput, Prisma.TenantUncheckedUpdateWithoutFilesInput>;
};
export type TenantUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutSettingsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutSettingsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutSettingsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutSettingsInput, Prisma.TenantUncheckedCreateWithoutSettingsInput>;
};
export type TenantUpsertWithoutSettingsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutSettingsInput, Prisma.TenantUncheckedUpdateWithoutSettingsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutSettingsInput, Prisma.TenantUncheckedCreateWithoutSettingsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutSettingsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutSettingsInput, Prisma.TenantUncheckedUpdateWithoutSettingsInput>;
};
export type TenantUpdateWithoutSettingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutSettingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutSubscriptionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutSubscriptionsInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutSubscriptionsInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutSubscriptionsInput, Prisma.TenantUncheckedCreateWithoutSubscriptionsInput>;
};
export type TenantCreateWithoutCurrentSubscriptionInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutCurrentSubscriptionInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutCurrentSubscriptionInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
};
export type TenantUpsertWithoutSubscriptionsInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutSubscriptionsInput, Prisma.TenantUncheckedUpdateWithoutSubscriptionsInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutSubscriptionsInput, Prisma.TenantUncheckedCreateWithoutSubscriptionsInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutSubscriptionsInput, Prisma.TenantUncheckedUpdateWithoutSubscriptionsInput>;
};
export type TenantUpdateWithoutSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantUpsertWithoutCurrentSubscriptionInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedUpdateWithoutCurrentSubscriptionInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedCreateWithoutCurrentSubscriptionInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutCurrentSubscriptionInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutCurrentSubscriptionInput, Prisma.TenantUncheckedUpdateWithoutCurrentSubscriptionInput>;
};
export type TenantUpdateWithoutCurrentSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutCurrentSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutTenantSubscriptionEventInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutTenantSubscriptionEventInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutTenantSubscriptionEventInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedCreateWithoutTenantSubscriptionEventInput>;
};
export type TenantUpsertWithoutTenantSubscriptionEventInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedUpdateWithoutTenantSubscriptionEventInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedCreateWithoutTenantSubscriptionEventInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutTenantSubscriptionEventInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutTenantSubscriptionEventInput, Prisma.TenantUncheckedUpdateWithoutTenantSubscriptionEventInput>;
};
export type TenantUpdateWithoutTenantSubscriptionEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutTenantSubscriptionEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
    mrnSequences?: Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput;
};
export type TenantCreateWithoutMrnSequencesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutTenantInput;
    currentSubscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput;
    subscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentCreateNestedManyWithoutTenantInput;
};
export type TenantUncheckedCreateWithoutMrnSequencesInput = {
    id?: string;
    name: string;
    slug: string;
    legalName?: string | null;
    logoUrl?: string | null;
    email?: string | null;
    phone?: string | null;
    website?: string | null;
    status?: $Enums.TenantStatus;
    defaultCurrency?: $Enums.Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
    currentSubscriptionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutTenantInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput;
    settings?: Prisma.TenantSettingUncheckedCreateNestedManyWithoutTenantInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutTenantInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutTenantInput;
    roles?: Prisma.RoleUncheckedCreateNestedManyWithoutTenantInput;
    locations?: Prisma.LocationUncheckedCreateNestedManyWithoutTenantInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutTenantInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutTenantInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutTenantInput;
    rooms?: Prisma.RoomUncheckedCreateNestedManyWithoutTenantInput;
    beds?: Prisma.BedUncheckedCreateNestedManyWithoutTenantInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutTenantInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutTenantInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutTenantInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutTenantInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutTenantInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutTenantInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutTenantInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutTenantInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutTenantInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput;
    medications?: Prisma.MedicationUncheckedCreateNestedManyWithoutTenantInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutTenantInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutTenantInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutTenantInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutTenantInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutTenantInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutTenantInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedCreateNestedManyWithoutTenantInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutTenantInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutTenantInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutTenantInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutTenantInput;
    files?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutTenantInput;
};
export type TenantCreateOrConnectWithoutMrnSequencesInput = {
    where: Prisma.TenantWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMrnSequencesInput, Prisma.TenantUncheckedCreateWithoutMrnSequencesInput>;
};
export type TenantUpsertWithoutMrnSequencesInput = {
    update: Prisma.XOR<Prisma.TenantUpdateWithoutMrnSequencesInput, Prisma.TenantUncheckedUpdateWithoutMrnSequencesInput>;
    create: Prisma.XOR<Prisma.TenantCreateWithoutMrnSequencesInput, Prisma.TenantUncheckedCreateWithoutMrnSequencesInput>;
    where?: Prisma.TenantWhereInput;
};
export type TenantUpdateToOneWithWhereWithoutMrnSequencesInput = {
    where?: Prisma.TenantWhereInput;
    data: Prisma.XOR<Prisma.TenantUpdateWithoutMrnSequencesInput, Prisma.TenantUncheckedUpdateWithoutMrnSequencesInput>;
};
export type TenantUpdateWithoutMrnSequencesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutTenantNestedInput;
    currentSubscription?: Prisma.TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUpdateManyWithoutTenantNestedInput;
};
export type TenantUncheckedUpdateWithoutMrnSequencesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    legalName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    logoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    website?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTenantStatusFieldUpdateOperationsInput | $Enums.TenantStatus;
    defaultCurrency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    defaultTimezone?: Prisma.StringFieldUpdateOperationsInput | string;
    defaultLocale?: Prisma.StringFieldUpdateOperationsInput | string;
    currentSubscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput;
    subscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput;
    settings?: Prisma.TenantSettingUncheckedUpdateManyWithoutTenantNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutTenantNestedInput;
    membershipInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput;
    roles?: Prisma.RoleUncheckedUpdateManyWithoutTenantNestedInput;
    locations?: Prisma.LocationUncheckedUpdateManyWithoutTenantNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutTenantNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutTenantNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutTenantNestedInput;
    rooms?: Prisma.RoomUncheckedUpdateManyWithoutTenantNestedInput;
    beds?: Prisma.BedUncheckedUpdateManyWithoutTenantNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutTenantNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutTenantNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutTenantNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutTenantNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutTenantNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutTenantNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutTenantNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutTenantNestedInput;
    prescriptionItems?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput;
    medications?: Prisma.MedicationUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutTenantNestedInput;
    labTestCatalogs?: Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutTenantNestedInput;
    labOrderItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyTestCatalogs?: Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput;
    radiologyOrderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutTenantNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutTenantNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutTenantNestedInput;
    invoiceItems?: Prisma.InvoiceItemUncheckedUpdateManyWithoutTenantNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutTenantNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutTenantNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutTenantNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutTenantNestedInput;
    files?: Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput;
};
/**
 * Count Type TenantCountOutputType
 */
export type TenantCountOutputType = {
    queueSequence: number;
    subscriptions: number;
    settings: number;
    memberships: number;
    membershipInvites: number;
    roles: number;
    locations: number;
    departments: number;
    staffProfiles: number;
    staffAssignments: number;
    wards: number;
    rooms: number;
    beds: number;
    patients: number;
    allergies: number;
    insurancePolicies: number;
    emergencyContacts: number;
    appointments: number;
    encounters: number;
    admissions: number;
    vitalSigns: number;
    diagnoses: number;
    prescriptions: number;
    prescriptionItems: number;
    medications: number;
    dispenseRecords: number;
    dispenseItems: number;
    labTestCatalogs: number;
    labOrders: number;
    labOrderItems: number;
    radiologyTestCatalogs: number;
    radiologyOrders: number;
    radiologyOrderItems: number;
    inventoryItems: number;
    stockMovements: number;
    invoices: number;
    invoiceItems: number;
    payments: number;
    tenantSubscriptionEvent: number;
    auditLogs: number;
    notifications: number;
    files: number;
    mrnSequences: number;
};
export type TenantCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    queueSequence?: boolean | TenantCountOutputTypeCountQueueSequenceArgs;
    subscriptions?: boolean | TenantCountOutputTypeCountSubscriptionsArgs;
    settings?: boolean | TenantCountOutputTypeCountSettingsArgs;
    memberships?: boolean | TenantCountOutputTypeCountMembershipsArgs;
    membershipInvites?: boolean | TenantCountOutputTypeCountMembershipInvitesArgs;
    roles?: boolean | TenantCountOutputTypeCountRolesArgs;
    locations?: boolean | TenantCountOutputTypeCountLocationsArgs;
    departments?: boolean | TenantCountOutputTypeCountDepartmentsArgs;
    staffProfiles?: boolean | TenantCountOutputTypeCountStaffProfilesArgs;
    staffAssignments?: boolean | TenantCountOutputTypeCountStaffAssignmentsArgs;
    wards?: boolean | TenantCountOutputTypeCountWardsArgs;
    rooms?: boolean | TenantCountOutputTypeCountRoomsArgs;
    beds?: boolean | TenantCountOutputTypeCountBedsArgs;
    patients?: boolean | TenantCountOutputTypeCountPatientsArgs;
    allergies?: boolean | TenantCountOutputTypeCountAllergiesArgs;
    insurancePolicies?: boolean | TenantCountOutputTypeCountInsurancePoliciesArgs;
    emergencyContacts?: boolean | TenantCountOutputTypeCountEmergencyContactsArgs;
    appointments?: boolean | TenantCountOutputTypeCountAppointmentsArgs;
    encounters?: boolean | TenantCountOutputTypeCountEncountersArgs;
    admissions?: boolean | TenantCountOutputTypeCountAdmissionsArgs;
    vitalSigns?: boolean | TenantCountOutputTypeCountVitalSignsArgs;
    diagnoses?: boolean | TenantCountOutputTypeCountDiagnosesArgs;
    prescriptions?: boolean | TenantCountOutputTypeCountPrescriptionsArgs;
    prescriptionItems?: boolean | TenantCountOutputTypeCountPrescriptionItemsArgs;
    medications?: boolean | TenantCountOutputTypeCountMedicationsArgs;
    dispenseRecords?: boolean | TenantCountOutputTypeCountDispenseRecordsArgs;
    dispenseItems?: boolean | TenantCountOutputTypeCountDispenseItemsArgs;
    labTestCatalogs?: boolean | TenantCountOutputTypeCountLabTestCatalogsArgs;
    labOrders?: boolean | TenantCountOutputTypeCountLabOrdersArgs;
    labOrderItems?: boolean | TenantCountOutputTypeCountLabOrderItemsArgs;
    radiologyTestCatalogs?: boolean | TenantCountOutputTypeCountRadiologyTestCatalogsArgs;
    radiologyOrders?: boolean | TenantCountOutputTypeCountRadiologyOrdersArgs;
    radiologyOrderItems?: boolean | TenantCountOutputTypeCountRadiologyOrderItemsArgs;
    inventoryItems?: boolean | TenantCountOutputTypeCountInventoryItemsArgs;
    stockMovements?: boolean | TenantCountOutputTypeCountStockMovementsArgs;
    invoices?: boolean | TenantCountOutputTypeCountInvoicesArgs;
    invoiceItems?: boolean | TenantCountOutputTypeCountInvoiceItemsArgs;
    payments?: boolean | TenantCountOutputTypeCountPaymentsArgs;
    tenantSubscriptionEvent?: boolean | TenantCountOutputTypeCountTenantSubscriptionEventArgs;
    auditLogs?: boolean | TenantCountOutputTypeCountAuditLogsArgs;
    notifications?: boolean | TenantCountOutputTypeCountNotificationsArgs;
    files?: boolean | TenantCountOutputTypeCountFilesArgs;
    mrnSequences?: boolean | TenantCountOutputTypeCountMrnSequencesArgs;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantCountOutputType
     */
    select?: Prisma.TenantCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountQueueSequenceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueSequenceWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountSubscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountSettingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSettingWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountMembershipInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoleWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountLocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LocationWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountDepartmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DepartmentWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountStaffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffProfileWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountStaffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAssignmentWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountWardsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WardWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountRoomsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountBedsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BedWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountPatientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountAllergiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AllergyWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountInsurancePoliciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InsurancePolicyWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountEmergencyContactsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmergencyContactWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountEncountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountAdmissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdmissionWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountVitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VitalSignWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountDiagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosesWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountPrescriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountPrescriptionItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountMedicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MedicationWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountDispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseRecordWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountDispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountLabTestCatalogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabTestCatalogWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountLabOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountLabOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountRadiologyTestCatalogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyTestCatalogWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountRadiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountRadiologyOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountInventoryItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InventoryItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountStockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StockMovementWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountInvoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountInvoiceItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceItemWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountTenantSubscriptionEventArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionEventWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountAuditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FileAttachmentWhereInput;
};
/**
 * TenantCountOutputType without action
 */
export type TenantCountOutputTypeCountMrnSequencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MrnSequenceWhereInput;
};
export type TenantSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    legalName?: boolean;
    logoUrl?: boolean;
    email?: boolean;
    phone?: boolean;
    website?: boolean;
    status?: boolean;
    defaultCurrency?: boolean;
    defaultTimezone?: boolean;
    defaultLocale?: boolean;
    currentSubscriptionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    queueSequence?: boolean | Prisma.Tenant$queueSequenceArgs<ExtArgs>;
    currentSubscription?: boolean | Prisma.Tenant$currentSubscriptionArgs<ExtArgs>;
    subscriptions?: boolean | Prisma.Tenant$subscriptionsArgs<ExtArgs>;
    settings?: boolean | Prisma.Tenant$settingsArgs<ExtArgs>;
    memberships?: boolean | Prisma.Tenant$membershipsArgs<ExtArgs>;
    membershipInvites?: boolean | Prisma.Tenant$membershipInvitesArgs<ExtArgs>;
    roles?: boolean | Prisma.Tenant$rolesArgs<ExtArgs>;
    locations?: boolean | Prisma.Tenant$locationsArgs<ExtArgs>;
    departments?: boolean | Prisma.Tenant$departmentsArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Tenant$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Tenant$staffAssignmentsArgs<ExtArgs>;
    wards?: boolean | Prisma.Tenant$wardsArgs<ExtArgs>;
    rooms?: boolean | Prisma.Tenant$roomsArgs<ExtArgs>;
    beds?: boolean | Prisma.Tenant$bedsArgs<ExtArgs>;
    patients?: boolean | Prisma.Tenant$patientsArgs<ExtArgs>;
    allergies?: boolean | Prisma.Tenant$allergiesArgs<ExtArgs>;
    insurancePolicies?: boolean | Prisma.Tenant$insurancePoliciesArgs<ExtArgs>;
    emergencyContacts?: boolean | Prisma.Tenant$emergencyContactsArgs<ExtArgs>;
    appointments?: boolean | Prisma.Tenant$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Tenant$encountersArgs<ExtArgs>;
    admissions?: boolean | Prisma.Tenant$admissionsArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Tenant$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Tenant$diagnosesArgs<ExtArgs>;
    prescriptions?: boolean | Prisma.Tenant$prescriptionsArgs<ExtArgs>;
    prescriptionItems?: boolean | Prisma.Tenant$prescriptionItemsArgs<ExtArgs>;
    medications?: boolean | Prisma.Tenant$medicationsArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Tenant$dispenseRecordsArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.Tenant$dispenseItemsArgs<ExtArgs>;
    labTestCatalogs?: boolean | Prisma.Tenant$labTestCatalogsArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Tenant$labOrdersArgs<ExtArgs>;
    labOrderItems?: boolean | Prisma.Tenant$labOrderItemsArgs<ExtArgs>;
    radiologyTestCatalogs?: boolean | Prisma.Tenant$radiologyTestCatalogsArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Tenant$radiologyOrdersArgs<ExtArgs>;
    radiologyOrderItems?: boolean | Prisma.Tenant$radiologyOrderItemsArgs<ExtArgs>;
    inventoryItems?: boolean | Prisma.Tenant$inventoryItemsArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.Tenant$stockMovementsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Tenant$invoicesArgs<ExtArgs>;
    invoiceItems?: boolean | Prisma.Tenant$invoiceItemsArgs<ExtArgs>;
    payments?: boolean | Prisma.Tenant$paymentsArgs<ExtArgs>;
    tenantSubscriptionEvent?: boolean | Prisma.Tenant$tenantSubscriptionEventArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.Tenant$auditLogsArgs<ExtArgs>;
    notifications?: boolean | Prisma.Tenant$notificationsArgs<ExtArgs>;
    files?: boolean | Prisma.Tenant$filesArgs<ExtArgs>;
    mrnSequences?: boolean | Prisma.Tenant$mrnSequencesArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tenant"]>;
export type TenantSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    legalName?: boolean;
    logoUrl?: boolean;
    email?: boolean;
    phone?: boolean;
    website?: boolean;
    status?: boolean;
    defaultCurrency?: boolean;
    defaultTimezone?: boolean;
    defaultLocale?: boolean;
    currentSubscriptionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type TenantOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "legalName" | "logoUrl" | "email" | "phone" | "website" | "status" | "defaultCurrency" | "defaultTimezone" | "defaultLocale" | "currentSubscriptionId" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["tenant"]>;
export type TenantInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    queueSequence?: boolean | Prisma.Tenant$queueSequenceArgs<ExtArgs>;
    currentSubscription?: boolean | Prisma.Tenant$currentSubscriptionArgs<ExtArgs>;
    subscriptions?: boolean | Prisma.Tenant$subscriptionsArgs<ExtArgs>;
    settings?: boolean | Prisma.Tenant$settingsArgs<ExtArgs>;
    memberships?: boolean | Prisma.Tenant$membershipsArgs<ExtArgs>;
    membershipInvites?: boolean | Prisma.Tenant$membershipInvitesArgs<ExtArgs>;
    roles?: boolean | Prisma.Tenant$rolesArgs<ExtArgs>;
    locations?: boolean | Prisma.Tenant$locationsArgs<ExtArgs>;
    departments?: boolean | Prisma.Tenant$departmentsArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Tenant$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Tenant$staffAssignmentsArgs<ExtArgs>;
    wards?: boolean | Prisma.Tenant$wardsArgs<ExtArgs>;
    rooms?: boolean | Prisma.Tenant$roomsArgs<ExtArgs>;
    beds?: boolean | Prisma.Tenant$bedsArgs<ExtArgs>;
    patients?: boolean | Prisma.Tenant$patientsArgs<ExtArgs>;
    allergies?: boolean | Prisma.Tenant$allergiesArgs<ExtArgs>;
    insurancePolicies?: boolean | Prisma.Tenant$insurancePoliciesArgs<ExtArgs>;
    emergencyContacts?: boolean | Prisma.Tenant$emergencyContactsArgs<ExtArgs>;
    appointments?: boolean | Prisma.Tenant$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Tenant$encountersArgs<ExtArgs>;
    admissions?: boolean | Prisma.Tenant$admissionsArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Tenant$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Tenant$diagnosesArgs<ExtArgs>;
    prescriptions?: boolean | Prisma.Tenant$prescriptionsArgs<ExtArgs>;
    prescriptionItems?: boolean | Prisma.Tenant$prescriptionItemsArgs<ExtArgs>;
    medications?: boolean | Prisma.Tenant$medicationsArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Tenant$dispenseRecordsArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.Tenant$dispenseItemsArgs<ExtArgs>;
    labTestCatalogs?: boolean | Prisma.Tenant$labTestCatalogsArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Tenant$labOrdersArgs<ExtArgs>;
    labOrderItems?: boolean | Prisma.Tenant$labOrderItemsArgs<ExtArgs>;
    radiologyTestCatalogs?: boolean | Prisma.Tenant$radiologyTestCatalogsArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Tenant$radiologyOrdersArgs<ExtArgs>;
    radiologyOrderItems?: boolean | Prisma.Tenant$radiologyOrderItemsArgs<ExtArgs>;
    inventoryItems?: boolean | Prisma.Tenant$inventoryItemsArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.Tenant$stockMovementsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Tenant$invoicesArgs<ExtArgs>;
    invoiceItems?: boolean | Prisma.Tenant$invoiceItemsArgs<ExtArgs>;
    payments?: boolean | Prisma.Tenant$paymentsArgs<ExtArgs>;
    tenantSubscriptionEvent?: boolean | Prisma.Tenant$tenantSubscriptionEventArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.Tenant$auditLogsArgs<ExtArgs>;
    notifications?: boolean | Prisma.Tenant$notificationsArgs<ExtArgs>;
    files?: boolean | Prisma.Tenant$filesArgs<ExtArgs>;
    mrnSequences?: boolean | Prisma.Tenant$mrnSequencesArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $TenantPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Tenant";
    objects: {
        queueSequence: Prisma.$QueueSequencePayload<ExtArgs>[];
        currentSubscription: Prisma.$TenantSubscriptionPayload<ExtArgs> | null;
        subscriptions: Prisma.$TenantSubscriptionPayload<ExtArgs>[];
        settings: Prisma.$TenantSettingPayload<ExtArgs>[];
        memberships: Prisma.$MembershipPayload<ExtArgs>[];
        membershipInvites: Prisma.$MembershipInvitePayload<ExtArgs>[];
        roles: Prisma.$RolePayload<ExtArgs>[];
        locations: Prisma.$LocationPayload<ExtArgs>[];
        departments: Prisma.$DepartmentPayload<ExtArgs>[];
        staffProfiles: Prisma.$StaffProfilePayload<ExtArgs>[];
        staffAssignments: Prisma.$StaffAssignmentPayload<ExtArgs>[];
        wards: Prisma.$WardPayload<ExtArgs>[];
        rooms: Prisma.$RoomPayload<ExtArgs>[];
        beds: Prisma.$BedPayload<ExtArgs>[];
        patients: Prisma.$PatientPayload<ExtArgs>[];
        allergies: Prisma.$AllergyPayload<ExtArgs>[];
        insurancePolicies: Prisma.$InsurancePolicyPayload<ExtArgs>[];
        emergencyContacts: Prisma.$EmergencyContactPayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        encounters: Prisma.$EncounterPayload<ExtArgs>[];
        admissions: Prisma.$AdmissionPayload<ExtArgs>[];
        vitalSigns: Prisma.$VitalSignPayload<ExtArgs>[];
        diagnoses: Prisma.$DiagnosesPayload<ExtArgs>[];
        prescriptions: Prisma.$PrescriptionPayload<ExtArgs>[];
        prescriptionItems: Prisma.$PrescriptionItemPayload<ExtArgs>[];
        medications: Prisma.$MedicationPayload<ExtArgs>[];
        dispenseRecords: Prisma.$DispenseRecordPayload<ExtArgs>[];
        dispenseItems: Prisma.$DispenseItemPayload<ExtArgs>[];
        labTestCatalogs: Prisma.$LabTestCatalogPayload<ExtArgs>[];
        labOrders: Prisma.$LabOrderPayload<ExtArgs>[];
        labOrderItems: Prisma.$LabOrderItemPayload<ExtArgs>[];
        radiologyTestCatalogs: Prisma.$RadiologyTestCatalogPayload<ExtArgs>[];
        radiologyOrders: Prisma.$RadiologyOrderPayload<ExtArgs>[];
        radiologyOrderItems: Prisma.$RadiologyOrderItemPayload<ExtArgs>[];
        inventoryItems: Prisma.$InventoryItemPayload<ExtArgs>[];
        stockMovements: Prisma.$StockMovementPayload<ExtArgs>[];
        invoices: Prisma.$InvoicePayload<ExtArgs>[];
        invoiceItems: Prisma.$InvoiceItemPayload<ExtArgs>[];
        payments: Prisma.$PaymentPayload<ExtArgs>[];
        tenantSubscriptionEvent: Prisma.$TenantSubscriptionEventPayload<ExtArgs>[];
        auditLogs: Prisma.$AuditLogPayload<ExtArgs>[];
        notifications: Prisma.$NotificationPayload<ExtArgs>[];
        files: Prisma.$FileAttachmentPayload<ExtArgs>[];
        mrnSequences: Prisma.$MrnSequencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        slug: string;
        legalName: string | null;
        logoUrl: string | null;
        email: string | null;
        phone: string | null;
        website: string | null;
        status: $Enums.TenantStatus;
        defaultCurrency: $Enums.Currency;
        defaultTimezone: string;
        defaultLocale: string;
        currentSubscriptionId: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["tenant"]>;
    composites: {};
};
export type TenantGetPayload<S extends boolean | null | undefined | TenantDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TenantPayload, S>;
export type TenantCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TenantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TenantCountAggregateInputType | true;
};
export interface TenantDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Tenant'];
        meta: {
            name: 'Tenant';
        };
    };
    /**
     * Find zero or one Tenant that matches the filter.
     * @param {TenantFindUniqueArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TenantFindUniqueArgs>(args: Prisma.SelectSubset<T, TenantFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Tenant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TenantFindUniqueOrThrowArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TenantFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TenantFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Tenant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindFirstArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TenantFindFirstArgs>(args?: Prisma.SelectSubset<T, TenantFindFirstArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Tenant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindFirstOrThrowArgs} args - Arguments to find a Tenant
     * @example
     * // Get one Tenant
     * const tenant = await prisma.tenant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TenantFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TenantFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Tenants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tenants
     * const tenants = await prisma.tenant.findMany()
     *
     * // Get first 10 Tenants
     * const tenants = await prisma.tenant.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const tenantWithIdOnly = await prisma.tenant.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TenantFindManyArgs>(args?: Prisma.SelectSubset<T, TenantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Tenant.
     * @param {TenantCreateArgs} args - Arguments to create a Tenant.
     * @example
     * // Create one Tenant
     * const Tenant = await prisma.tenant.create({
     *   data: {
     *     // ... data to create a Tenant
     *   }
     * })
     *
     */
    create<T extends TenantCreateArgs>(args: Prisma.SelectSubset<T, TenantCreateArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Tenants.
     * @param {TenantCreateManyArgs} args - Arguments to create many Tenants.
     * @example
     * // Create many Tenants
     * const tenant = await prisma.tenant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TenantCreateManyArgs>(args?: Prisma.SelectSubset<T, TenantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Tenant.
     * @param {TenantDeleteArgs} args - Arguments to delete one Tenant.
     * @example
     * // Delete one Tenant
     * const Tenant = await prisma.tenant.delete({
     *   where: {
     *     // ... filter to delete one Tenant
     *   }
     * })
     *
     */
    delete<T extends TenantDeleteArgs>(args: Prisma.SelectSubset<T, TenantDeleteArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Tenant.
     * @param {TenantUpdateArgs} args - Arguments to update one Tenant.
     * @example
     * // Update one Tenant
     * const tenant = await prisma.tenant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TenantUpdateArgs>(args: Prisma.SelectSubset<T, TenantUpdateArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Tenants.
     * @param {TenantDeleteManyArgs} args - Arguments to filter Tenants to delete.
     * @example
     * // Delete a few Tenants
     * const { count } = await prisma.tenant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TenantDeleteManyArgs>(args?: Prisma.SelectSubset<T, TenantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Tenants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tenants
     * const tenant = await prisma.tenant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TenantUpdateManyArgs>(args: Prisma.SelectSubset<T, TenantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Tenant.
     * @param {TenantUpsertArgs} args - Arguments to update or create a Tenant.
     * @example
     * // Update or create a Tenant
     * const tenant = await prisma.tenant.upsert({
     *   create: {
     *     // ... data to create a Tenant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tenant we want to update
     *   }
     * })
     */
    upsert<T extends TenantUpsertArgs>(args: Prisma.SelectSubset<T, TenantUpsertArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Tenants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantCountArgs} args - Arguments to filter Tenants to count.
     * @example
     * // Count the number of Tenants
     * const count = await prisma.tenant.count({
     *   where: {
     *     // ... the filter for the Tenants we want to count
     *   }
     * })
    **/
    count<T extends TenantCountArgs>(args?: Prisma.Subset<T, TenantCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TenantCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Tenant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TenantAggregateArgs>(args: Prisma.Subset<T, TenantAggregateArgs>): Prisma.PrismaPromise<GetTenantAggregateType<T>>;
    /**
     * Group by Tenant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends TenantGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TenantGroupByArgs['orderBy'];
    } : {
        orderBy?: TenantGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TenantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTenantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Tenant model
     */
    readonly fields: TenantFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Tenant.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TenantClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    queueSequence<T extends Prisma.Tenant$queueSequenceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$queueSequenceArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    currentSubscription<T extends Prisma.Tenant$currentSubscriptionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$currentSubscriptionArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    subscriptions<T extends Prisma.Tenant$subscriptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    settings<T extends Prisma.Tenant$settingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$settingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    memberships<T extends Prisma.Tenant$membershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$membershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    membershipInvites<T extends Prisma.Tenant$membershipInvitesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$membershipInvitesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    roles<T extends Prisma.Tenant$rolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$rolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    locations<T extends Prisma.Tenant$locationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$locationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    departments<T extends Prisma.Tenant$departmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$departmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    staffProfiles<T extends Prisma.Tenant$staffProfilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$staffProfilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    staffAssignments<T extends Prisma.Tenant$staffAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$staffAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    wards<T extends Prisma.Tenant$wardsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rooms<T extends Prisma.Tenant$roomsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$roomsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    beds<T extends Prisma.Tenant$bedsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$bedsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    patients<T extends Prisma.Tenant$patientsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$patientsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    allergies<T extends Prisma.Tenant$allergiesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$allergiesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AllergyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    insurancePolicies<T extends Prisma.Tenant$insurancePoliciesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$insurancePoliciesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    emergencyContacts<T extends Prisma.Tenant$emergencyContactsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$emergencyContactsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmergencyContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Tenant$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    encounters<T extends Prisma.Tenant$encountersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$encountersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    admissions<T extends Prisma.Tenant$admissionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$admissionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    vitalSigns<T extends Prisma.Tenant$vitalSignsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$vitalSignsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    diagnoses<T extends Prisma.Tenant$diagnosesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$diagnosesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    prescriptions<T extends Prisma.Tenant$prescriptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$prescriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    prescriptionItems<T extends Prisma.Tenant$prescriptionItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$prescriptionItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    medications<T extends Prisma.Tenant$medicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$medicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MedicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseRecords<T extends Prisma.Tenant$dispenseRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$dispenseRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseItems<T extends Prisma.Tenant$dispenseItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$dispenseItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labTestCatalogs<T extends Prisma.Tenant$labTestCatalogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$labTestCatalogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labOrders<T extends Prisma.Tenant$labOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$labOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labOrderItems<T extends Prisma.Tenant$labOrderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$labOrderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyTestCatalogs<T extends Prisma.Tenant$radiologyTestCatalogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$radiologyTestCatalogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyOrders<T extends Prisma.Tenant$radiologyOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$radiologyOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyOrderItems<T extends Prisma.Tenant$radiologyOrderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$radiologyOrderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    inventoryItems<T extends Prisma.Tenant$inventoryItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$inventoryItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    stockMovements<T extends Prisma.Tenant$stockMovementsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$stockMovementsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StockMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invoices<T extends Prisma.Tenant$invoicesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$invoicesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invoiceItems<T extends Prisma.Tenant$invoiceItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$invoiceItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoiceItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payments<T extends Prisma.Tenant$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tenantSubscriptionEvent<T extends Prisma.Tenant$tenantSubscriptionEventArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$tenantSubscriptionEventArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditLogs<T extends Prisma.Tenant$auditLogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.Tenant$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    files<T extends Prisma.Tenant$filesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$filesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    mrnSequences<T extends Prisma.Tenant$mrnSequencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Tenant$mrnSequencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Tenant model
 */
export interface TenantFieldRefs {
    readonly id: Prisma.FieldRef<"Tenant", 'String'>;
    readonly name: Prisma.FieldRef<"Tenant", 'String'>;
    readonly slug: Prisma.FieldRef<"Tenant", 'String'>;
    readonly legalName: Prisma.FieldRef<"Tenant", 'String'>;
    readonly logoUrl: Prisma.FieldRef<"Tenant", 'String'>;
    readonly email: Prisma.FieldRef<"Tenant", 'String'>;
    readonly phone: Prisma.FieldRef<"Tenant", 'String'>;
    readonly website: Prisma.FieldRef<"Tenant", 'String'>;
    readonly status: Prisma.FieldRef<"Tenant", 'TenantStatus'>;
    readonly defaultCurrency: Prisma.FieldRef<"Tenant", 'Currency'>;
    readonly defaultTimezone: Prisma.FieldRef<"Tenant", 'String'>;
    readonly defaultLocale: Prisma.FieldRef<"Tenant", 'String'>;
    readonly currentSubscriptionId: Prisma.FieldRef<"Tenant", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Tenant", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Tenant", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Tenant", 'DateTime'>;
}
/**
 * Tenant findUnique
 */
export type TenantFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter, which Tenant to fetch.
     */
    where: Prisma.TenantWhereUniqueInput;
};
/**
 * Tenant findUniqueOrThrow
 */
export type TenantFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter, which Tenant to fetch.
     */
    where: Prisma.TenantWhereUniqueInput;
};
/**
 * Tenant findFirst
 */
export type TenantFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter, which Tenant to fetch.
     */
    where?: Prisma.TenantWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tenants to fetch.
     */
    orderBy?: Prisma.TenantOrderByWithRelationInput | Prisma.TenantOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Tenants.
     */
    cursor?: Prisma.TenantWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tenants.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Tenants.
     */
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
/**
 * Tenant findFirstOrThrow
 */
export type TenantFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter, which Tenant to fetch.
     */
    where?: Prisma.TenantWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tenants to fetch.
     */
    orderBy?: Prisma.TenantOrderByWithRelationInput | Prisma.TenantOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Tenants.
     */
    cursor?: Prisma.TenantWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tenants.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Tenants.
     */
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
/**
 * Tenant findMany
 */
export type TenantFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter, which Tenants to fetch.
     */
    where?: Prisma.TenantWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tenants to fetch.
     */
    orderBy?: Prisma.TenantOrderByWithRelationInput | Prisma.TenantOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Tenants.
     */
    cursor?: Prisma.TenantWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tenants from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tenants.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Tenants.
     */
    distinct?: Prisma.TenantScalarFieldEnum | Prisma.TenantScalarFieldEnum[];
};
/**
 * Tenant create
 */
export type TenantCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * The data needed to create a Tenant.
     */
    data: Prisma.XOR<Prisma.TenantCreateInput, Prisma.TenantUncheckedCreateInput>;
};
/**
 * Tenant createMany
 */
export type TenantCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tenants.
     */
    data: Prisma.TenantCreateManyInput | Prisma.TenantCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Tenant update
 */
export type TenantUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * The data needed to update a Tenant.
     */
    data: Prisma.XOR<Prisma.TenantUpdateInput, Prisma.TenantUncheckedUpdateInput>;
    /**
     * Choose, which Tenant to update.
     */
    where: Prisma.TenantWhereUniqueInput;
};
/**
 * Tenant updateMany
 */
export type TenantUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Tenants.
     */
    data: Prisma.XOR<Prisma.TenantUpdateManyMutationInput, Prisma.TenantUncheckedUpdateManyInput>;
    /**
     * Filter which Tenants to update
     */
    where?: Prisma.TenantWhereInput;
    /**
     * Limit how many Tenants to update.
     */
    limit?: number;
};
/**
 * Tenant upsert
 */
export type TenantUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * The filter to search for the Tenant to update in case it exists.
     */
    where: Prisma.TenantWhereUniqueInput;
    /**
     * In case the Tenant found by the `where` argument doesn't exist, create a new Tenant with this data.
     */
    create: Prisma.XOR<Prisma.TenantCreateInput, Prisma.TenantUncheckedCreateInput>;
    /**
     * In case the Tenant was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TenantUpdateInput, Prisma.TenantUncheckedUpdateInput>;
};
/**
 * Tenant delete
 */
export type TenantDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    /**
     * Filter which Tenant to delete.
     */
    where: Prisma.TenantWhereUniqueInput;
};
/**
 * Tenant deleteMany
 */
export type TenantDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Tenants to delete
     */
    where?: Prisma.TenantWhereInput;
    /**
     * Limit how many Tenants to delete.
     */
    limit?: number;
};
/**
 * Tenant.queueSequence
 */
export type Tenant$queueSequenceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    where?: Prisma.QueueSequenceWhereInput;
    orderBy?: Prisma.QueueSequenceOrderByWithRelationInput | Prisma.QueueSequenceOrderByWithRelationInput[];
    cursor?: Prisma.QueueSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QueueSequenceScalarFieldEnum | Prisma.QueueSequenceScalarFieldEnum[];
};
/**
 * Tenant.currentSubscription
 */
export type Tenant$currentSubscriptionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscription
     */
    select?: Prisma.TenantSubscriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscription
     */
    omit?: Prisma.TenantSubscriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionWhereInput;
};
/**
 * Tenant.subscriptions
 */
export type Tenant$subscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscription
     */
    select?: Prisma.TenantSubscriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscription
     */
    omit?: Prisma.TenantSubscriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionWhereInput;
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSubscriptionScalarFieldEnum | Prisma.TenantSubscriptionScalarFieldEnum[];
};
/**
 * Tenant.settings
 */
export type Tenant$settingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSetting
     */
    select?: Prisma.TenantSettingSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSetting
     */
    omit?: Prisma.TenantSettingOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSettingInclude<ExtArgs> | null;
    where?: Prisma.TenantSettingWhereInput;
    orderBy?: Prisma.TenantSettingOrderByWithRelationInput | Prisma.TenantSettingOrderByWithRelationInput[];
    cursor?: Prisma.TenantSettingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSettingScalarFieldEnum | Prisma.TenantSettingScalarFieldEnum[];
};
/**
 * Tenant.memberships
 */
export type Tenant$membershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Membership
     */
    select?: Prisma.MembershipSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Membership
     */
    omit?: Prisma.MembershipOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipInclude<ExtArgs> | null;
    where?: Prisma.MembershipWhereInput;
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    cursor?: Prisma.MembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipScalarFieldEnum | Prisma.MembershipScalarFieldEnum[];
};
/**
 * Tenant.membershipInvites
 */
export type Tenant$membershipInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipInvite
     */
    select?: Prisma.MembershipInviteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MembershipInvite
     */
    omit?: Prisma.MembershipInviteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipInviteInclude<ExtArgs> | null;
    where?: Prisma.MembershipInviteWhereInput;
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipInviteScalarFieldEnum | Prisma.MembershipInviteScalarFieldEnum[];
};
/**
 * Tenant.roles
 */
export type Tenant$rolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: Prisma.RoleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Role
     */
    omit?: Prisma.RoleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RoleInclude<ExtArgs> | null;
    where?: Prisma.RoleWhereInput;
    orderBy?: Prisma.RoleOrderByWithRelationInput | Prisma.RoleOrderByWithRelationInput[];
    cursor?: Prisma.RoleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoleScalarFieldEnum | Prisma.RoleScalarFieldEnum[];
};
/**
 * Tenant.locations
 */
export type Tenant$locationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: Prisma.LocationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Location
     */
    omit?: Prisma.LocationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LocationInclude<ExtArgs> | null;
    where?: Prisma.LocationWhereInput;
    orderBy?: Prisma.LocationOrderByWithRelationInput | Prisma.LocationOrderByWithRelationInput[];
    cursor?: Prisma.LocationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LocationScalarFieldEnum | Prisma.LocationScalarFieldEnum[];
};
/**
 * Tenant.departments
 */
export type Tenant$departmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: Prisma.DepartmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Department
     */
    omit?: Prisma.DepartmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DepartmentInclude<ExtArgs> | null;
    where?: Prisma.DepartmentWhereInput;
    orderBy?: Prisma.DepartmentOrderByWithRelationInput | Prisma.DepartmentOrderByWithRelationInput[];
    cursor?: Prisma.DepartmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DepartmentScalarFieldEnum | Prisma.DepartmentScalarFieldEnum[];
};
/**
 * Tenant.staffProfiles
 */
export type Tenant$staffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffProfile
     */
    select?: Prisma.StaffProfileSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StaffProfile
     */
    omit?: Prisma.StaffProfileOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StaffProfileInclude<ExtArgs> | null;
    where?: Prisma.StaffProfileWhereInput;
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffProfileScalarFieldEnum | Prisma.StaffProfileScalarFieldEnum[];
};
/**
 * Tenant.staffAssignments
 */
export type Tenant$staffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffAssignment
     */
    select?: Prisma.StaffAssignmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StaffAssignment
     */
    omit?: Prisma.StaffAssignmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StaffAssignmentInclude<ExtArgs> | null;
    where?: Prisma.StaffAssignmentWhereInput;
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffAssignmentScalarFieldEnum | Prisma.StaffAssignmentScalarFieldEnum[];
};
/**
 * Tenant.wards
 */
export type Tenant$wardsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ward
     */
    select?: Prisma.WardSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Ward
     */
    omit?: Prisma.WardOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.WardInclude<ExtArgs> | null;
    where?: Prisma.WardWhereInput;
    orderBy?: Prisma.WardOrderByWithRelationInput | Prisma.WardOrderByWithRelationInput[];
    cursor?: Prisma.WardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WardScalarFieldEnum | Prisma.WardScalarFieldEnum[];
};
/**
 * Tenant.rooms
 */
export type Tenant$roomsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: Prisma.RoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Room
     */
    omit?: Prisma.RoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RoomInclude<ExtArgs> | null;
    where?: Prisma.RoomWhereInput;
    orderBy?: Prisma.RoomOrderByWithRelationInput | Prisma.RoomOrderByWithRelationInput[];
    cursor?: Prisma.RoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomScalarFieldEnum | Prisma.RoomScalarFieldEnum[];
};
/**
 * Tenant.beds
 */
export type Tenant$bedsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bed
     */
    select?: Prisma.BedSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Bed
     */
    omit?: Prisma.BedOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BedInclude<ExtArgs> | null;
    where?: Prisma.BedWhereInput;
    orderBy?: Prisma.BedOrderByWithRelationInput | Prisma.BedOrderByWithRelationInput[];
    cursor?: Prisma.BedWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BedScalarFieldEnum | Prisma.BedScalarFieldEnum[];
};
/**
 * Tenant.patients
 */
export type Tenant$patientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: Prisma.PatientSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Patient
     */
    omit?: Prisma.PatientOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PatientInclude<ExtArgs> | null;
    where?: Prisma.PatientWhereInput;
    orderBy?: Prisma.PatientOrderByWithRelationInput | Prisma.PatientOrderByWithRelationInput[];
    cursor?: Prisma.PatientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PatientScalarFieldEnum | Prisma.PatientScalarFieldEnum[];
};
/**
 * Tenant.allergies
 */
export type Tenant$allergiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allergy
     */
    select?: Prisma.AllergySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Allergy
     */
    omit?: Prisma.AllergyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AllergyInclude<ExtArgs> | null;
    where?: Prisma.AllergyWhereInput;
    orderBy?: Prisma.AllergyOrderByWithRelationInput | Prisma.AllergyOrderByWithRelationInput[];
    cursor?: Prisma.AllergyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AllergyScalarFieldEnum | Prisma.AllergyScalarFieldEnum[];
};
/**
 * Tenant.insurancePolicies
 */
export type Tenant$insurancePoliciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    where?: Prisma.InsurancePolicyWhereInput;
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InsurancePolicyScalarFieldEnum | Prisma.InsurancePolicyScalarFieldEnum[];
};
/**
 * Tenant.emergencyContacts
 */
export type Tenant$emergencyContactsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmergencyContact
     */
    select?: Prisma.EmergencyContactSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EmergencyContact
     */
    omit?: Prisma.EmergencyContactOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EmergencyContactInclude<ExtArgs> | null;
    where?: Prisma.EmergencyContactWhereInput;
    orderBy?: Prisma.EmergencyContactOrderByWithRelationInput | Prisma.EmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmergencyContactScalarFieldEnum | Prisma.EmergencyContactScalarFieldEnum[];
};
/**
 * Tenant.appointments
 */
export type Tenant$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appointment
     */
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Appointment
     */
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    cursor?: Prisma.AppointmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
/**
 * Tenant.encounters
 */
export type Tenant$encountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    where?: Prisma.EncounterWhereInput;
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    cursor?: Prisma.EncounterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EncounterScalarFieldEnum | Prisma.EncounterScalarFieldEnum[];
};
/**
 * Tenant.admissions
 */
export type Tenant$admissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    where?: Prisma.AdmissionWhereInput;
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    cursor?: Prisma.AdmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdmissionScalarFieldEnum | Prisma.AdmissionScalarFieldEnum[];
};
/**
 * Tenant.vitalSigns
 */
export type Tenant$vitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    where?: Prisma.VitalSignWhereInput;
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    cursor?: Prisma.VitalSignWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VitalSignScalarFieldEnum | Prisma.VitalSignScalarFieldEnum[];
};
/**
 * Tenant.diagnoses
 */
export type Tenant$diagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    where?: Prisma.DiagnosesWhereInput;
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DiagnosesScalarFieldEnum | Prisma.DiagnosesScalarFieldEnum[];
};
/**
 * Tenant.prescriptions
 */
export type Tenant$prescriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    where?: Prisma.PrescriptionWhereInput;
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrescriptionScalarFieldEnum | Prisma.PrescriptionScalarFieldEnum[];
};
/**
 * Tenant.prescriptionItems
 */
export type Tenant$prescriptionItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    where?: Prisma.PrescriptionItemWhereInput;
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrescriptionItemScalarFieldEnum | Prisma.PrescriptionItemScalarFieldEnum[];
};
/**
 * Tenant.medications
 */
export type Tenant$medicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Medication
     */
    select?: Prisma.MedicationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Medication
     */
    omit?: Prisma.MedicationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MedicationInclude<ExtArgs> | null;
    where?: Prisma.MedicationWhereInput;
    orderBy?: Prisma.MedicationOrderByWithRelationInput | Prisma.MedicationOrderByWithRelationInput[];
    cursor?: Prisma.MedicationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MedicationScalarFieldEnum | Prisma.MedicationScalarFieldEnum[];
};
/**
 * Tenant.dispenseRecords
 */
export type Tenant$dispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    where?: Prisma.DispenseRecordWhereInput;
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * Tenant.dispenseItems
 */
export type Tenant$dispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseItem
     */
    select?: Prisma.DispenseItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseItem
     */
    omit?: Prisma.DispenseItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseItemInclude<ExtArgs> | null;
    where?: Prisma.DispenseItemWhereInput;
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DispenseItemScalarFieldEnum | Prisma.DispenseItemScalarFieldEnum[];
};
/**
 * Tenant.labTestCatalogs
 */
export type Tenant$labTestCatalogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabTestCatalog
     */
    select?: Prisma.LabTestCatalogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LabTestCatalog
     */
    omit?: Prisma.LabTestCatalogOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LabTestCatalogInclude<ExtArgs> | null;
    where?: Prisma.LabTestCatalogWhereInput;
    orderBy?: Prisma.LabTestCatalogOrderByWithRelationInput | Prisma.LabTestCatalogOrderByWithRelationInput[];
    cursor?: Prisma.LabTestCatalogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LabTestCatalogScalarFieldEnum | Prisma.LabTestCatalogScalarFieldEnum[];
};
/**
 * Tenant.labOrders
 */
export type Tenant$labOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabOrder
     */
    select?: Prisma.LabOrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LabOrder
     */
    omit?: Prisma.LabOrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LabOrderInclude<ExtArgs> | null;
    where?: Prisma.LabOrderWhereInput;
    orderBy?: Prisma.LabOrderOrderByWithRelationInput | Prisma.LabOrderOrderByWithRelationInput[];
    cursor?: Prisma.LabOrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LabOrderScalarFieldEnum | Prisma.LabOrderScalarFieldEnum[];
};
/**
 * Tenant.labOrderItems
 */
export type Tenant$labOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabOrderItem
     */
    select?: Prisma.LabOrderItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LabOrderItem
     */
    omit?: Prisma.LabOrderItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LabOrderItemInclude<ExtArgs> | null;
    where?: Prisma.LabOrderItemWhereInput;
    orderBy?: Prisma.LabOrderItemOrderByWithRelationInput | Prisma.LabOrderItemOrderByWithRelationInput[];
    cursor?: Prisma.LabOrderItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LabOrderItemScalarFieldEnum | Prisma.LabOrderItemScalarFieldEnum[];
};
/**
 * Tenant.radiologyTestCatalogs
 */
export type Tenant$radiologyTestCatalogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyTestCatalog
     */
    select?: Prisma.RadiologyTestCatalogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RadiologyTestCatalog
     */
    omit?: Prisma.RadiologyTestCatalogOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RadiologyTestCatalogInclude<ExtArgs> | null;
    where?: Prisma.RadiologyTestCatalogWhereInput;
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithRelationInput | Prisma.RadiologyTestCatalogOrderByWithRelationInput[];
    cursor?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RadiologyTestCatalogScalarFieldEnum | Prisma.RadiologyTestCatalogScalarFieldEnum[];
};
/**
 * Tenant.radiologyOrders
 */
export type Tenant$radiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyOrder
     */
    select?: Prisma.RadiologyOrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RadiologyOrder
     */
    omit?: Prisma.RadiologyOrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RadiologyOrderInclude<ExtArgs> | null;
    where?: Prisma.RadiologyOrderWhereInput;
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RadiologyOrderScalarFieldEnum | Prisma.RadiologyOrderScalarFieldEnum[];
};
/**
 * Tenant.radiologyOrderItems
 */
export type Tenant$radiologyOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyOrderItem
     */
    select?: Prisma.RadiologyOrderItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RadiologyOrderItem
     */
    omit?: Prisma.RadiologyOrderItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RadiologyOrderItemInclude<ExtArgs> | null;
    where?: Prisma.RadiologyOrderItemWhereInput;
    orderBy?: Prisma.RadiologyOrderItemOrderByWithRelationInput | Prisma.RadiologyOrderItemOrderByWithRelationInput[];
    cursor?: Prisma.RadiologyOrderItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RadiologyOrderItemScalarFieldEnum | Prisma.RadiologyOrderItemScalarFieldEnum[];
};
/**
 * Tenant.inventoryItems
 */
export type Tenant$inventoryItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: Prisma.InventoryItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: Prisma.InventoryItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InventoryItemInclude<ExtArgs> | null;
    where?: Prisma.InventoryItemWhereInput;
    orderBy?: Prisma.InventoryItemOrderByWithRelationInput | Prisma.InventoryItemOrderByWithRelationInput[];
    cursor?: Prisma.InventoryItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InventoryItemScalarFieldEnum | Prisma.InventoryItemScalarFieldEnum[];
};
/**
 * Tenant.stockMovements
 */
export type Tenant$stockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockMovement
     */
    select?: Prisma.StockMovementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StockMovement
     */
    omit?: Prisma.StockMovementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StockMovementInclude<ExtArgs> | null;
    where?: Prisma.StockMovementWhereInput;
    orderBy?: Prisma.StockMovementOrderByWithRelationInput | Prisma.StockMovementOrderByWithRelationInput[];
    cursor?: Prisma.StockMovementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StockMovementScalarFieldEnum | Prisma.StockMovementScalarFieldEnum[];
};
/**
 * Tenant.invoices
 */
export type Tenant$invoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: Prisma.InvoiceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Invoice
     */
    omit?: Prisma.InvoiceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InvoiceInclude<ExtArgs> | null;
    where?: Prisma.InvoiceWhereInput;
    orderBy?: Prisma.InvoiceOrderByWithRelationInput | Prisma.InvoiceOrderByWithRelationInput[];
    cursor?: Prisma.InvoiceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InvoiceScalarFieldEnum | Prisma.InvoiceScalarFieldEnum[];
};
/**
 * Tenant.invoiceItems
 */
export type Tenant$invoiceItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoiceItem
     */
    select?: Prisma.InvoiceItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InvoiceItem
     */
    omit?: Prisma.InvoiceItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InvoiceItemInclude<ExtArgs> | null;
    where?: Prisma.InvoiceItemWhereInput;
    orderBy?: Prisma.InvoiceItemOrderByWithRelationInput | Prisma.InvoiceItemOrderByWithRelationInput[];
    cursor?: Prisma.InvoiceItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InvoiceItemScalarFieldEnum | Prisma.InvoiceItemScalarFieldEnum[];
};
/**
 * Tenant.payments
 */
export type Tenant$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: Prisma.PaymentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Payment
     */
    omit?: Prisma.PaymentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PaymentInclude<ExtArgs> | null;
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    cursor?: Prisma.PaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Tenant.tenantSubscriptionEvent
 */
export type Tenant$tenantSubscriptionEventArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscriptionEvent
     */
    select?: Prisma.TenantSubscriptionEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscriptionEvent
     */
    omit?: Prisma.TenantSubscriptionEventOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionEventInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionEventWhereInput;
    orderBy?: Prisma.TenantSubscriptionEventOrderByWithRelationInput | Prisma.TenantSubscriptionEventOrderByWithRelationInput[];
    cursor?: Prisma.TenantSubscriptionEventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSubscriptionEventScalarFieldEnum | Prisma.TenantSubscriptionEventScalarFieldEnum[];
};
/**
 * Tenant.auditLogs
 */
export type Tenant$auditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: Prisma.AuditLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: Prisma.AuditLogOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AuditLogInclude<ExtArgs> | null;
    where?: Prisma.AuditLogWhereInput;
    orderBy?: Prisma.AuditLogOrderByWithRelationInput | Prisma.AuditLogOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogScalarFieldEnum | Prisma.AuditLogScalarFieldEnum[];
};
/**
 * Tenant.notifications
 */
export type Tenant$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: Prisma.NotificationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Notification
     */
    omit?: Prisma.NotificationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NotificationInclude<ExtArgs> | null;
    where?: Prisma.NotificationWhereInput;
    orderBy?: Prisma.NotificationOrderByWithRelationInput | Prisma.NotificationOrderByWithRelationInput[];
    cursor?: Prisma.NotificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationScalarFieldEnum | Prisma.NotificationScalarFieldEnum[];
};
/**
 * Tenant.files
 */
export type Tenant$filesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    where?: Prisma.FileAttachmentWhereInput;
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FileAttachmentScalarFieldEnum | Prisma.FileAttachmentScalarFieldEnum[];
};
/**
 * Tenant.mrnSequences
 */
export type Tenant$mrnSequencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    where?: Prisma.MrnSequenceWhereInput;
    orderBy?: Prisma.MrnSequenceOrderByWithRelationInput | Prisma.MrnSequenceOrderByWithRelationInput[];
    cursor?: Prisma.MrnSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MrnSequenceScalarFieldEnum | Prisma.MrnSequenceScalarFieldEnum[];
};
/**
 * Tenant without action
 */
export type TenantDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
};
//# sourceMappingURL=Tenant.d.ts.map