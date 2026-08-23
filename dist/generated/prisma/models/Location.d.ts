import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Location
 *
 */
export type LocationModel = runtime.Types.Result.DefaultSelection<Prisma.$LocationPayload>;
export type AggregateLocation = {
    _count: LocationCountAggregateOutputType | null;
    _avg: LocationAvgAggregateOutputType | null;
    _sum: LocationSumAggregateOutputType | null;
    _min: LocationMinAggregateOutputType | null;
    _max: LocationMaxAggregateOutputType | null;
};
export type LocationAvgAggregateOutputType = {
    latitude: number | null;
    longitude: number | null;
};
export type LocationSumAggregateOutputType = {
    latitude: number | null;
    longitude: number | null;
};
export type LocationMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    status: $Enums.LocationStatus | null;
    parentLocationId: string | null;
    code: string | null;
    name: string | null;
    type: $Enums.LocationType | null;
    isOperational: boolean | null;
    country: string | null;
    stateProvince: string | null;
    city: string | null;
    addressLine1: string | null;
    addressLine2: string | null;
    postalCode: string | null;
    timezone: string | null;
    latitude: number | null;
    longitude: number | null;
    memberCreatedById: string | null;
    phone: string | null;
    email: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LocationMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    status: $Enums.LocationStatus | null;
    parentLocationId: string | null;
    code: string | null;
    name: string | null;
    type: $Enums.LocationType | null;
    isOperational: boolean | null;
    country: string | null;
    stateProvince: string | null;
    city: string | null;
    addressLine1: string | null;
    addressLine2: string | null;
    postalCode: string | null;
    timezone: string | null;
    latitude: number | null;
    longitude: number | null;
    memberCreatedById: string | null;
    phone: string | null;
    email: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LocationCountAggregateOutputType = {
    id: number;
    tenantId: number;
    status: number;
    parentLocationId: number;
    code: number;
    name: number;
    type: number;
    isOperational: number;
    country: number;
    stateProvince: number;
    city: number;
    addressLine1: number;
    addressLine2: number;
    postalCode: number;
    timezone: number;
    latitude: number;
    longitude: number;
    memberCreatedById: number;
    phone: number;
    email: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type LocationAvgAggregateInputType = {
    latitude?: true;
    longitude?: true;
};
export type LocationSumAggregateInputType = {
    latitude?: true;
    longitude?: true;
};
export type LocationMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    status?: true;
    parentLocationId?: true;
    code?: true;
    name?: true;
    type?: true;
    isOperational?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    addressLine1?: true;
    addressLine2?: true;
    postalCode?: true;
    timezone?: true;
    latitude?: true;
    longitude?: true;
    memberCreatedById?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LocationMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    status?: true;
    parentLocationId?: true;
    code?: true;
    name?: true;
    type?: true;
    isOperational?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    addressLine1?: true;
    addressLine2?: true;
    postalCode?: true;
    timezone?: true;
    latitude?: true;
    longitude?: true;
    memberCreatedById?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LocationCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    status?: true;
    parentLocationId?: true;
    code?: true;
    name?: true;
    type?: true;
    isOperational?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    addressLine1?: true;
    addressLine2?: true;
    postalCode?: true;
    timezone?: true;
    latitude?: true;
    longitude?: true;
    memberCreatedById?: true;
    phone?: true;
    email?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type LocationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Location to aggregate.
     */
    where?: Prisma.LocationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Locations to fetch.
     */
    orderBy?: Prisma.LocationOrderByWithRelationInput | Prisma.LocationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.LocationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Locations.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Locations
    **/
    _count?: true | LocationCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: LocationAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: LocationSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: LocationMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: LocationMaxAggregateInputType;
};
export type GetLocationAggregateType<T extends LocationAggregateArgs> = {
    [P in keyof T & keyof AggregateLocation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLocation[P]> : Prisma.GetScalarType<T[P], AggregateLocation[P]>;
};
export type LocationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LocationWhereInput;
    orderBy?: Prisma.LocationOrderByWithAggregationInput | Prisma.LocationOrderByWithAggregationInput[];
    by: Prisma.LocationScalarFieldEnum[] | Prisma.LocationScalarFieldEnum;
    having?: Prisma.LocationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LocationCountAggregateInputType | true;
    _avg?: LocationAvgAggregateInputType;
    _sum?: LocationSumAggregateInputType;
    _min?: LocationMinAggregateInputType;
    _max?: LocationMaxAggregateInputType;
};
export type LocationGroupByOutputType = {
    id: string;
    tenantId: string;
    status: $Enums.LocationStatus;
    parentLocationId: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational: boolean;
    country: string;
    stateProvince: string | null;
    city: string | null;
    addressLine1: string | null;
    addressLine2: string | null;
    postalCode: string | null;
    timezone: string;
    latitude: number | null;
    longitude: number | null;
    memberCreatedById: string;
    phone: string | null;
    email: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: LocationCountAggregateOutputType | null;
    _avg: LocationAvgAggregateOutputType | null;
    _sum: LocationSumAggregateOutputType | null;
    _min: LocationMinAggregateOutputType | null;
    _max: LocationMaxAggregateOutputType | null;
};
export type GetLocationGroupByPayload<T extends LocationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LocationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LocationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LocationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LocationGroupByOutputType[P]>;
}>>;
export type LocationWhereInput = {
    AND?: Prisma.LocationWhereInput | Prisma.LocationWhereInput[];
    OR?: Prisma.LocationWhereInput[];
    NOT?: Prisma.LocationWhereInput | Prisma.LocationWhereInput[];
    id?: Prisma.StringFilter<"Location"> | string;
    tenantId?: Prisma.StringFilter<"Location"> | string;
    status?: Prisma.EnumLocationStatusFilter<"Location"> | $Enums.LocationStatus;
    parentLocationId?: Prisma.StringNullableFilter<"Location"> | string | null;
    code?: Prisma.StringFilter<"Location"> | string;
    name?: Prisma.StringFilter<"Location"> | string;
    type?: Prisma.EnumLocationTypeFilter<"Location"> | $Enums.LocationType;
    isOperational?: Prisma.BoolFilter<"Location"> | boolean;
    country?: Prisma.StringFilter<"Location"> | string;
    stateProvince?: Prisma.StringNullableFilter<"Location"> | string | null;
    city?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine1?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine2?: Prisma.StringNullableFilter<"Location"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Location"> | string | null;
    timezone?: Prisma.StringFilter<"Location"> | string;
    latitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    memberCreatedById?: Prisma.StringFilter<"Location"> | string;
    phone?: Prisma.StringNullableFilter<"Location"> | string | null;
    email?: Prisma.StringNullableFilter<"Location"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Location"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    parentLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    childLocations?: Prisma.LocationListRelationFilter;
    patients?: Prisma.PatientListRelationFilter;
    queueSequence?: Prisma.QueueSequenceListRelationFilter;
    memberCreatedBy?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    membershipRoles?: Prisma.MembershipRoleListRelationFilter;
    membershipInviteRoles?: Prisma.MembershipInviteRoleListRelationFilter;
    sessions?: Prisma.SessionListRelationFilter;
    departments?: Prisma.DepartmentListRelationFilter;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    wards?: Prisma.WardListRelationFilter;
    primaryUsers?: Prisma.UserListRelationFilter;
    primaryMemberships?: Prisma.MembershipListRelationFilter;
    primaryInvites?: Prisma.MembershipInviteListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    inventoryItems?: Prisma.InventoryItemListRelationFilter;
    stockMovements?: Prisma.StockMovementListRelationFilter;
};
export type LocationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    parentLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isOperational?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrderInput | Prisma.SortOrder;
    addressLine1?: Prisma.SortOrderInput | Prisma.SortOrder;
    addressLine2?: Prisma.SortOrderInput | Prisma.SortOrder;
    postalCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    timezone?: Prisma.SortOrder;
    latitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    memberCreatedById?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    parentLocation?: Prisma.LocationOrderByWithRelationInput;
    childLocations?: Prisma.LocationOrderByRelationAggregateInput;
    patients?: Prisma.PatientOrderByRelationAggregateInput;
    queueSequence?: Prisma.QueueSequenceOrderByRelationAggregateInput;
    memberCreatedBy?: Prisma.MembershipOrderByWithRelationInput;
    membershipRoles?: Prisma.MembershipRoleOrderByRelationAggregateInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleOrderByRelationAggregateInput;
    sessions?: Prisma.SessionOrderByRelationAggregateInput;
    departments?: Prisma.DepartmentOrderByRelationAggregateInput;
    staffProfiles?: Prisma.StaffProfileOrderByRelationAggregateInput;
    staffAssignments?: Prisma.StaffAssignmentOrderByRelationAggregateInput;
    wards?: Prisma.WardOrderByRelationAggregateInput;
    primaryUsers?: Prisma.UserOrderByRelationAggregateInput;
    primaryMemberships?: Prisma.MembershipOrderByRelationAggregateInput;
    primaryInvites?: Prisma.MembershipInviteOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    encounters?: Prisma.EncounterOrderByRelationAggregateInput;
    labOrders?: Prisma.LabOrderOrderByRelationAggregateInput;
    radiologyOrders?: Prisma.RadiologyOrderOrderByRelationAggregateInput;
    dispenseRecords?: Prisma.DispenseRecordOrderByRelationAggregateInput;
    invoices?: Prisma.InvoiceOrderByRelationAggregateInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    inventoryItems?: Prisma.InventoryItemOrderByRelationAggregateInput;
    stockMovements?: Prisma.StockMovementOrderByRelationAggregateInput;
    _relevance?: Prisma.LocationOrderByRelevanceInput;
};
export type LocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_code?: Prisma.LocationTenantIdCodeCompoundUniqueInput;
    AND?: Prisma.LocationWhereInput | Prisma.LocationWhereInput[];
    OR?: Prisma.LocationWhereInput[];
    NOT?: Prisma.LocationWhereInput | Prisma.LocationWhereInput[];
    tenantId?: Prisma.StringFilter<"Location"> | string;
    status?: Prisma.EnumLocationStatusFilter<"Location"> | $Enums.LocationStatus;
    parentLocationId?: Prisma.StringNullableFilter<"Location"> | string | null;
    code?: Prisma.StringFilter<"Location"> | string;
    name?: Prisma.StringFilter<"Location"> | string;
    type?: Prisma.EnumLocationTypeFilter<"Location"> | $Enums.LocationType;
    isOperational?: Prisma.BoolFilter<"Location"> | boolean;
    country?: Prisma.StringFilter<"Location"> | string;
    stateProvince?: Prisma.StringNullableFilter<"Location"> | string | null;
    city?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine1?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine2?: Prisma.StringNullableFilter<"Location"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Location"> | string | null;
    timezone?: Prisma.StringFilter<"Location"> | string;
    latitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    memberCreatedById?: Prisma.StringFilter<"Location"> | string;
    phone?: Prisma.StringNullableFilter<"Location"> | string | null;
    email?: Prisma.StringNullableFilter<"Location"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Location"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    parentLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    childLocations?: Prisma.LocationListRelationFilter;
    patients?: Prisma.PatientListRelationFilter;
    queueSequence?: Prisma.QueueSequenceListRelationFilter;
    memberCreatedBy?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    membershipRoles?: Prisma.MembershipRoleListRelationFilter;
    membershipInviteRoles?: Prisma.MembershipInviteRoleListRelationFilter;
    sessions?: Prisma.SessionListRelationFilter;
    departments?: Prisma.DepartmentListRelationFilter;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    wards?: Prisma.WardListRelationFilter;
    primaryUsers?: Prisma.UserListRelationFilter;
    primaryMemberships?: Prisma.MembershipListRelationFilter;
    primaryInvites?: Prisma.MembershipInviteListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    inventoryItems?: Prisma.InventoryItemListRelationFilter;
    stockMovements?: Prisma.StockMovementListRelationFilter;
}, "id" | "tenantId_code">;
export type LocationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    parentLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isOperational?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrderInput | Prisma.SortOrder;
    addressLine1?: Prisma.SortOrderInput | Prisma.SortOrder;
    addressLine2?: Prisma.SortOrderInput | Prisma.SortOrder;
    postalCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    timezone?: Prisma.SortOrder;
    latitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitude?: Prisma.SortOrderInput | Prisma.SortOrder;
    memberCreatedById?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.LocationCountOrderByAggregateInput;
    _avg?: Prisma.LocationAvgOrderByAggregateInput;
    _max?: Prisma.LocationMaxOrderByAggregateInput;
    _min?: Prisma.LocationMinOrderByAggregateInput;
    _sum?: Prisma.LocationSumOrderByAggregateInput;
};
export type LocationScalarWhereWithAggregatesInput = {
    AND?: Prisma.LocationScalarWhereWithAggregatesInput | Prisma.LocationScalarWhereWithAggregatesInput[];
    OR?: Prisma.LocationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LocationScalarWhereWithAggregatesInput | Prisma.LocationScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    status?: Prisma.EnumLocationStatusWithAggregatesFilter<"Location"> | $Enums.LocationStatus;
    parentLocationId?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    code?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    type?: Prisma.EnumLocationTypeWithAggregatesFilter<"Location"> | $Enums.LocationType;
    isOperational?: Prisma.BoolWithAggregatesFilter<"Location"> | boolean;
    country?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    stateProvince?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    city?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    addressLine1?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    addressLine2?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    postalCode?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    timezone?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    latitude?: Prisma.FloatNullableWithAggregatesFilter<"Location"> | number | null;
    longitude?: Prisma.FloatNullableWithAggregatesFilter<"Location"> | number | null;
    memberCreatedById?: Prisma.StringWithAggregatesFilter<"Location"> | string;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    email?: Prisma.StringNullableWithAggregatesFilter<"Location"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Location"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Location"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Location"> | Date | string | null;
};
export type LocationCreateInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateManyInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LocationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LocationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LocationListRelationFilter = {
    every?: Prisma.LocationWhereInput;
    some?: Prisma.LocationWhereInput;
    none?: Prisma.LocationWhereInput;
};
export type LocationNullableScalarRelationFilter = {
    is?: Prisma.LocationWhereInput | null;
    isNot?: Prisma.LocationWhereInput | null;
};
export type LocationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LocationScalarRelationFilter = {
    is?: Prisma.LocationWhereInput;
    isNot?: Prisma.LocationWhereInput;
};
export type LocationOrderByRelevanceInput = {
    fields: Prisma.LocationOrderByRelevanceFieldEnum | Prisma.LocationOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type LocationTenantIdCodeCompoundUniqueInput = {
    tenantId: string;
    code: string;
};
export type LocationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    parentLocationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isOperational?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    addressLine1?: Prisma.SortOrder;
    addressLine2?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    timezone?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    memberCreatedById?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LocationAvgOrderByAggregateInput = {
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
};
export type LocationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    parentLocationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isOperational?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    addressLine1?: Prisma.SortOrder;
    addressLine2?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    timezone?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    memberCreatedById?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LocationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    parentLocationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isOperational?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    addressLine1?: Prisma.SortOrder;
    addressLine2?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    timezone?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    memberCreatedById?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LocationSumOrderByAggregateInput = {
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
};
export type LocationCreateNestedManyWithoutMemberCreatedByInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput> | Prisma.LocationCreateWithoutMemberCreatedByInput[] | Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput | Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput[];
    createMany?: Prisma.LocationCreateManyMemberCreatedByInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type LocationCreateNestedOneWithoutPrimaryMembershipsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedCreateWithoutPrimaryMembershipsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryMembershipsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput> | Prisma.LocationCreateWithoutMemberCreatedByInput[] | Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput | Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput[];
    createMany?: Prisma.LocationCreateManyMemberCreatedByInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type LocationUpdateManyWithoutMemberCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput> | Prisma.LocationCreateWithoutMemberCreatedByInput[] | Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput | Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutMemberCreatedByInput | Prisma.LocationUpsertWithWhereUniqueWithoutMemberCreatedByInput[];
    createMany?: Prisma.LocationCreateManyMemberCreatedByInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutMemberCreatedByInput | Prisma.LocationUpdateWithWhereUniqueWithoutMemberCreatedByInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutMemberCreatedByInput | Prisma.LocationUpdateManyWithWhereWithoutMemberCreatedByInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationUpdateOneWithoutPrimaryMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedCreateWithoutPrimaryMembershipsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryMembershipsInput;
    upsert?: Prisma.LocationUpsertWithoutPrimaryMembershipsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutPrimaryMembershipsInput, Prisma.LocationUpdateWithoutPrimaryMembershipsInput>, Prisma.LocationUncheckedUpdateWithoutPrimaryMembershipsInput>;
};
export type LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput> | Prisma.LocationCreateWithoutMemberCreatedByInput[] | Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput | Prisma.LocationCreateOrConnectWithoutMemberCreatedByInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutMemberCreatedByInput | Prisma.LocationUpsertWithWhereUniqueWithoutMemberCreatedByInput[];
    createMany?: Prisma.LocationCreateManyMemberCreatedByInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutMemberCreatedByInput | Prisma.LocationUpdateWithWhereUniqueWithoutMemberCreatedByInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutMemberCreatedByInput | Prisma.LocationUpdateManyWithWhereWithoutMemberCreatedByInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationCreateNestedOneWithoutMembershipRolesInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMembershipRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipRolesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMembershipRolesInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutMembershipRolesNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMembershipRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipRolesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMembershipRolesInput;
    upsert?: Prisma.LocationUpsertWithoutMembershipRolesInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutMembershipRolesInput, Prisma.LocationUpdateWithoutMembershipRolesInput>, Prisma.LocationUncheckedUpdateWithoutMembershipRolesInput>;
};
export type LocationCreateNestedOneWithoutPrimaryInvitesInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedCreateWithoutPrimaryInvitesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryInvitesInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutPrimaryInvitesNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedCreateWithoutPrimaryInvitesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryInvitesInput;
    upsert?: Prisma.LocationUpsertWithoutPrimaryInvitesInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutPrimaryInvitesInput, Prisma.LocationUpdateWithoutPrimaryInvitesInput>, Prisma.LocationUncheckedUpdateWithoutPrimaryInvitesInput>;
};
export type LocationCreateNestedOneWithoutMembershipInviteRolesInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipInviteRolesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMembershipInviteRolesInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutMembershipInviteRolesNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipInviteRolesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutMembershipInviteRolesInput;
    upsert?: Prisma.LocationUpsertWithoutMembershipInviteRolesInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutMembershipInviteRolesInput, Prisma.LocationUpdateWithoutMembershipInviteRolesInput>, Prisma.LocationUncheckedUpdateWithoutMembershipInviteRolesInput>;
};
export type LocationCreateNestedOneWithoutPrimaryUsersInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryUsersInput, Prisma.LocationUncheckedCreateWithoutPrimaryUsersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryUsersInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutPrimaryUsersNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryUsersInput, Prisma.LocationUncheckedCreateWithoutPrimaryUsersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPrimaryUsersInput;
    upsert?: Prisma.LocationUpsertWithoutPrimaryUsersInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutPrimaryUsersInput, Prisma.LocationUpdateWithoutPrimaryUsersInput>, Prisma.LocationUncheckedUpdateWithoutPrimaryUsersInput>;
};
export type LocationCreateNestedOneWithoutSessionsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutSessionsInput, Prisma.LocationUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutSessionsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutSessionsInput, Prisma.LocationUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutSessionsInput;
    upsert?: Prisma.LocationUpsertWithoutSessionsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutSessionsInput, Prisma.LocationUpdateWithoutSessionsInput>, Prisma.LocationUncheckedUpdateWithoutSessionsInput>;
};
export type LocationCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutAppointmentsInput, Prisma.LocationUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutAppointmentsInput, Prisma.LocationUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.LocationUpsertWithoutAppointmentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.LocationUpdateWithoutAppointmentsInput>, Prisma.LocationUncheckedUpdateWithoutAppointmentsInput>;
};
export type LocationCreateNestedOneWithoutEncountersInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutEncountersInput, Prisma.LocationUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutEncountersInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutEncountersNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutEncountersInput, Prisma.LocationUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutEncountersInput;
    upsert?: Prisma.LocationUpsertWithoutEncountersInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutEncountersInput, Prisma.LocationUpdateWithoutEncountersInput>, Prisma.LocationUncheckedUpdateWithoutEncountersInput>;
};
export type LocationCreateNestedOneWithoutQueueSequenceInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutQueueSequenceInput, Prisma.LocationUncheckedCreateWithoutQueueSequenceInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutQueueSequenceInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutQueueSequenceNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutQueueSequenceInput, Prisma.LocationUncheckedCreateWithoutQueueSequenceInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutQueueSequenceInput;
    upsert?: Prisma.LocationUpsertWithoutQueueSequenceInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutQueueSequenceInput, Prisma.LocationUpdateWithoutQueueSequenceInput>, Prisma.LocationUncheckedUpdateWithoutQueueSequenceInput>;
};
export type LocationCreateNestedOneWithoutInvoicesInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutInvoicesInput, Prisma.LocationUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutInvoicesInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutInvoicesNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutInvoicesInput, Prisma.LocationUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutInvoicesInput;
    upsert?: Prisma.LocationUpsertWithoutInvoicesInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutInvoicesInput, Prisma.LocationUpdateWithoutInvoicesInput>, Prisma.LocationUncheckedUpdateWithoutInvoicesInput>;
};
export type LocationCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPaymentsInput, Prisma.LocationUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPaymentsInput, Prisma.LocationUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.LocationUpsertWithoutPaymentsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutPaymentsInput, Prisma.LocationUpdateWithoutPaymentsInput>, Prisma.LocationUncheckedUpdateWithoutPaymentsInput>;
};
export type LocationCreateNestedOneWithoutInventoryItemsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutInventoryItemsInput, Prisma.LocationUncheckedCreateWithoutInventoryItemsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutInventoryItemsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutInventoryItemsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutInventoryItemsInput, Prisma.LocationUncheckedCreateWithoutInventoryItemsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutInventoryItemsInput;
    upsert?: Prisma.LocationUpsertWithoutInventoryItemsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutInventoryItemsInput, Prisma.LocationUpdateWithoutInventoryItemsInput>, Prisma.LocationUncheckedUpdateWithoutInventoryItemsInput>;
};
export type LocationCreateNestedOneWithoutStockMovementsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStockMovementsInput, Prisma.LocationUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStockMovementsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutStockMovementsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStockMovementsInput, Prisma.LocationUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStockMovementsInput;
    upsert?: Prisma.LocationUpsertWithoutStockMovementsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutStockMovementsInput, Prisma.LocationUpdateWithoutStockMovementsInput>, Prisma.LocationUncheckedUpdateWithoutStockMovementsInput>;
};
export type LocationCreateNestedOneWithoutLabOrdersInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutLabOrdersInput, Prisma.LocationUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutLabOrdersInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutLabOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutLabOrdersInput, Prisma.LocationUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutLabOrdersInput;
    upsert?: Prisma.LocationUpsertWithoutLabOrdersInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutLabOrdersInput, Prisma.LocationUpdateWithoutLabOrdersInput>, Prisma.LocationUncheckedUpdateWithoutLabOrdersInput>;
};
export type LocationCreateNestedOneWithoutDepartmentsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutDepartmentsInput, Prisma.LocationUncheckedCreateWithoutDepartmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutDepartmentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutDepartmentsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutDepartmentsInput, Prisma.LocationUncheckedCreateWithoutDepartmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutDepartmentsInput;
    upsert?: Prisma.LocationUpsertWithoutDepartmentsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutDepartmentsInput, Prisma.LocationUpdateWithoutDepartmentsInput>, Prisma.LocationUncheckedUpdateWithoutDepartmentsInput>;
};
export type LocationCreateNestedOneWithoutChildLocationsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutChildLocationsInput, Prisma.LocationUncheckedCreateWithoutChildLocationsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutChildLocationsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationCreateNestedManyWithoutParentLocationInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput> | Prisma.LocationCreateWithoutParentLocationInput[] | Prisma.LocationUncheckedCreateWithoutParentLocationInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutParentLocationInput | Prisma.LocationCreateOrConnectWithoutParentLocationInput[];
    createMany?: Prisma.LocationCreateManyParentLocationInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type LocationUncheckedCreateNestedManyWithoutParentLocationInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput> | Prisma.LocationCreateWithoutParentLocationInput[] | Prisma.LocationUncheckedCreateWithoutParentLocationInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutParentLocationInput | Prisma.LocationCreateOrConnectWithoutParentLocationInput[];
    createMany?: Prisma.LocationCreateManyParentLocationInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type EnumLocationStatusFieldUpdateOperationsInput = {
    set?: $Enums.LocationStatus;
};
export type EnumLocationTypeFieldUpdateOperationsInput = {
    set?: $Enums.LocationType;
};
export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type LocationUpdateOneWithoutChildLocationsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutChildLocationsInput, Prisma.LocationUncheckedCreateWithoutChildLocationsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutChildLocationsInput;
    upsert?: Prisma.LocationUpsertWithoutChildLocationsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutChildLocationsInput, Prisma.LocationUpdateWithoutChildLocationsInput>, Prisma.LocationUncheckedUpdateWithoutChildLocationsInput>;
};
export type LocationUpdateManyWithoutParentLocationNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput> | Prisma.LocationCreateWithoutParentLocationInput[] | Prisma.LocationUncheckedCreateWithoutParentLocationInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutParentLocationInput | Prisma.LocationCreateOrConnectWithoutParentLocationInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutParentLocationInput | Prisma.LocationUpsertWithWhereUniqueWithoutParentLocationInput[];
    createMany?: Prisma.LocationCreateManyParentLocationInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutParentLocationInput | Prisma.LocationUpdateWithWhereUniqueWithoutParentLocationInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutParentLocationInput | Prisma.LocationUpdateManyWithWhereWithoutParentLocationInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationUncheckedUpdateManyWithoutParentLocationNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput> | Prisma.LocationCreateWithoutParentLocationInput[] | Prisma.LocationUncheckedCreateWithoutParentLocationInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutParentLocationInput | Prisma.LocationCreateOrConnectWithoutParentLocationInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutParentLocationInput | Prisma.LocationUpsertWithWhereUniqueWithoutParentLocationInput[];
    createMany?: Prisma.LocationCreateManyParentLocationInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutParentLocationInput | Prisma.LocationUpdateWithWhereUniqueWithoutParentLocationInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutParentLocationInput | Prisma.LocationUpdateManyWithWhereWithoutParentLocationInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationCreateNestedOneWithoutStaffProfilesInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStaffProfilesInput, Prisma.LocationUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStaffProfilesInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutStaffProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStaffProfilesInput, Prisma.LocationUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStaffProfilesInput;
    upsert?: Prisma.LocationUpsertWithoutStaffProfilesInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutStaffProfilesInput, Prisma.LocationUpdateWithoutStaffProfilesInput>, Prisma.LocationUncheckedUpdateWithoutStaffProfilesInput>;
};
export type LocationCreateNestedOneWithoutStaffAssignmentsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStaffAssignmentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutStaffAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutStaffAssignmentsInput;
    upsert?: Prisma.LocationUpsertWithoutStaffAssignmentsInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutStaffAssignmentsInput, Prisma.LocationUpdateWithoutStaffAssignmentsInput>, Prisma.LocationUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type LocationCreateNestedOneWithoutWardsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutWardsInput, Prisma.LocationUncheckedCreateWithoutWardsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutWardsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutWardsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutWardsInput, Prisma.LocationUncheckedCreateWithoutWardsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutWardsInput;
    upsert?: Prisma.LocationUpsertWithoutWardsInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutWardsInput, Prisma.LocationUpdateWithoutWardsInput>, Prisma.LocationUncheckedUpdateWithoutWardsInput>;
};
export type LocationCreateNestedOneWithoutPatientsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPatientsInput, Prisma.LocationUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPatientsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneWithoutPatientsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutPatientsInput, Prisma.LocationUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutPatientsInput;
    upsert?: Prisma.LocationUpsertWithoutPatientsInput;
    disconnect?: Prisma.LocationWhereInput | boolean;
    delete?: Prisma.LocationWhereInput | boolean;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutPatientsInput, Prisma.LocationUpdateWithoutPatientsInput>, Prisma.LocationUncheckedUpdateWithoutPatientsInput>;
};
export type LocationCreateNestedOneWithoutDispenseRecordsInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutDispenseRecordsInput, Prisma.LocationUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutDispenseRecordsInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutDispenseRecordsInput, Prisma.LocationUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutDispenseRecordsInput;
    upsert?: Prisma.LocationUpsertWithoutDispenseRecordsInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutDispenseRecordsInput, Prisma.LocationUpdateWithoutDispenseRecordsInput>, Prisma.LocationUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type LocationCreateNestedOneWithoutRadiologyOrdersInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutRadiologyOrdersInput;
    connect?: Prisma.LocationWhereUniqueInput;
};
export type LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutRadiologyOrdersInput;
    upsert?: Prisma.LocationUpsertWithoutRadiologyOrdersInput;
    connect?: Prisma.LocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LocationUpdateToOneWithWhereWithoutRadiologyOrdersInput, Prisma.LocationUpdateWithoutRadiologyOrdersInput>, Prisma.LocationUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type LocationCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput> | Prisma.LocationCreateWithoutTenantInput[] | Prisma.LocationUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutTenantInput | Prisma.LocationCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LocationCreateManyTenantInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type LocationUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput> | Prisma.LocationCreateWithoutTenantInput[] | Prisma.LocationUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutTenantInput | Prisma.LocationCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LocationCreateManyTenantInputEnvelope;
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
};
export type LocationUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput> | Prisma.LocationCreateWithoutTenantInput[] | Prisma.LocationUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutTenantInput | Prisma.LocationCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutTenantInput | Prisma.LocationUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LocationCreateManyTenantInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutTenantInput | Prisma.LocationUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutTenantInput | Prisma.LocationUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput> | Prisma.LocationCreateWithoutTenantInput[] | Prisma.LocationUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LocationCreateOrConnectWithoutTenantInput | Prisma.LocationCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LocationUpsertWithWhereUniqueWithoutTenantInput | Prisma.LocationUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LocationCreateManyTenantInputEnvelope;
    set?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    disconnect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    delete?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    connect?: Prisma.LocationWhereUniqueInput | Prisma.LocationWhereUniqueInput[];
    update?: Prisma.LocationUpdateWithWhereUniqueWithoutTenantInput | Prisma.LocationUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LocationUpdateManyWithWhereWithoutTenantInput | Prisma.LocationUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
};
export type LocationCreateWithoutMemberCreatedByInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutMemberCreatedByInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutMemberCreatedByInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput>;
};
export type LocationCreateManyMemberCreatedByInputEnvelope = {
    data: Prisma.LocationCreateManyMemberCreatedByInput | Prisma.LocationCreateManyMemberCreatedByInput[];
    skipDuplicates?: boolean;
};
export type LocationCreateWithoutPrimaryMembershipsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutPrimaryMembershipsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutPrimaryMembershipsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedCreateWithoutPrimaryMembershipsInput>;
};
export type LocationUpsertWithWhereUniqueWithoutMemberCreatedByInput = {
    where: Prisma.LocationWhereUniqueInput;
    update: Prisma.XOR<Prisma.LocationUpdateWithoutMemberCreatedByInput, Prisma.LocationUncheckedUpdateWithoutMemberCreatedByInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMemberCreatedByInput, Prisma.LocationUncheckedCreateWithoutMemberCreatedByInput>;
};
export type LocationUpdateWithWhereUniqueWithoutMemberCreatedByInput = {
    where: Prisma.LocationWhereUniqueInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutMemberCreatedByInput, Prisma.LocationUncheckedUpdateWithoutMemberCreatedByInput>;
};
export type LocationUpdateManyWithWhereWithoutMemberCreatedByInput = {
    where: Prisma.LocationScalarWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateManyMutationInput, Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByInput>;
};
export type LocationScalarWhereInput = {
    AND?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
    OR?: Prisma.LocationScalarWhereInput[];
    NOT?: Prisma.LocationScalarWhereInput | Prisma.LocationScalarWhereInput[];
    id?: Prisma.StringFilter<"Location"> | string;
    tenantId?: Prisma.StringFilter<"Location"> | string;
    status?: Prisma.EnumLocationStatusFilter<"Location"> | $Enums.LocationStatus;
    parentLocationId?: Prisma.StringNullableFilter<"Location"> | string | null;
    code?: Prisma.StringFilter<"Location"> | string;
    name?: Prisma.StringFilter<"Location"> | string;
    type?: Prisma.EnumLocationTypeFilter<"Location"> | $Enums.LocationType;
    isOperational?: Prisma.BoolFilter<"Location"> | boolean;
    country?: Prisma.StringFilter<"Location"> | string;
    stateProvince?: Prisma.StringNullableFilter<"Location"> | string | null;
    city?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine1?: Prisma.StringNullableFilter<"Location"> | string | null;
    addressLine2?: Prisma.StringNullableFilter<"Location"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Location"> | string | null;
    timezone?: Prisma.StringFilter<"Location"> | string;
    latitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    longitude?: Prisma.FloatNullableFilter<"Location"> | number | null;
    memberCreatedById?: Prisma.StringFilter<"Location"> | string;
    phone?: Prisma.StringNullableFilter<"Location"> | string | null;
    email?: Prisma.StringNullableFilter<"Location"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Location"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Location"> | Date | string | null;
};
export type LocationUpsertWithoutPrimaryMembershipsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedUpdateWithoutPrimaryMembershipsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedCreateWithoutPrimaryMembershipsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutPrimaryMembershipsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryMembershipsInput, Prisma.LocationUncheckedUpdateWithoutPrimaryMembershipsInput>;
};
export type LocationUpdateWithoutPrimaryMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutPrimaryMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutMembershipRolesInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutMembershipRolesInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutMembershipRolesInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMembershipRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipRolesInput>;
};
export type LocationUpsertWithoutMembershipRolesInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutMembershipRolesInput, Prisma.LocationUncheckedUpdateWithoutMembershipRolesInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMembershipRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipRolesInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutMembershipRolesInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutMembershipRolesInput, Prisma.LocationUncheckedUpdateWithoutMembershipRolesInput>;
};
export type LocationUpdateWithoutMembershipRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutMembershipRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutPrimaryInvitesInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutPrimaryInvitesInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutPrimaryInvitesInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedCreateWithoutPrimaryInvitesInput>;
};
export type LocationUpsertWithoutPrimaryInvitesInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedUpdateWithoutPrimaryInvitesInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedCreateWithoutPrimaryInvitesInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutPrimaryInvitesInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryInvitesInput, Prisma.LocationUncheckedUpdateWithoutPrimaryInvitesInput>;
};
export type LocationUpdateWithoutPrimaryInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutPrimaryInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutMembershipInviteRolesInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutMembershipInviteRolesInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutMembershipInviteRolesInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipInviteRolesInput>;
};
export type LocationUpsertWithoutMembershipInviteRolesInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedUpdateWithoutMembershipInviteRolesInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedCreateWithoutMembershipInviteRolesInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutMembershipInviteRolesInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutMembershipInviteRolesInput, Prisma.LocationUncheckedUpdateWithoutMembershipInviteRolesInput>;
};
export type LocationUpdateWithoutMembershipInviteRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutMembershipInviteRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutPrimaryUsersInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutPrimaryUsersInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutPrimaryUsersInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryUsersInput, Prisma.LocationUncheckedCreateWithoutPrimaryUsersInput>;
};
export type LocationUpsertWithoutPrimaryUsersInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryUsersInput, Prisma.LocationUncheckedUpdateWithoutPrimaryUsersInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPrimaryUsersInput, Prisma.LocationUncheckedCreateWithoutPrimaryUsersInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutPrimaryUsersInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutPrimaryUsersInput, Prisma.LocationUncheckedUpdateWithoutPrimaryUsersInput>;
};
export type LocationUpdateWithoutPrimaryUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutPrimaryUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutSessionsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutSessionsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutSessionsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutSessionsInput, Prisma.LocationUncheckedCreateWithoutSessionsInput>;
};
export type LocationUpsertWithoutSessionsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutSessionsInput, Prisma.LocationUncheckedUpdateWithoutSessionsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutSessionsInput, Prisma.LocationUncheckedCreateWithoutSessionsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutSessionsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutSessionsInput, Prisma.LocationUncheckedUpdateWithoutSessionsInput>;
};
export type LocationUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutAppointmentsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutAppointmentsInput, Prisma.LocationUncheckedCreateWithoutAppointmentsInput>;
};
export type LocationUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutAppointmentsInput, Prisma.LocationUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutAppointmentsInput, Prisma.LocationUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutAppointmentsInput, Prisma.LocationUncheckedUpdateWithoutAppointmentsInput>;
};
export type LocationUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutEncountersInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutEncountersInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutEncountersInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutEncountersInput, Prisma.LocationUncheckedCreateWithoutEncountersInput>;
};
export type LocationUpsertWithoutEncountersInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutEncountersInput, Prisma.LocationUncheckedUpdateWithoutEncountersInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutEncountersInput, Prisma.LocationUncheckedCreateWithoutEncountersInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutEncountersInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutEncountersInput, Prisma.LocationUncheckedUpdateWithoutEncountersInput>;
};
export type LocationUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutQueueSequenceInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutQueueSequenceInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutQueueSequenceInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutQueueSequenceInput, Prisma.LocationUncheckedCreateWithoutQueueSequenceInput>;
};
export type LocationUpsertWithoutQueueSequenceInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutQueueSequenceInput, Prisma.LocationUncheckedUpdateWithoutQueueSequenceInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutQueueSequenceInput, Prisma.LocationUncheckedCreateWithoutQueueSequenceInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutQueueSequenceInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutQueueSequenceInput, Prisma.LocationUncheckedUpdateWithoutQueueSequenceInput>;
};
export type LocationUpdateWithoutQueueSequenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutQueueSequenceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutInvoicesInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutInvoicesInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutInvoicesInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutInvoicesInput, Prisma.LocationUncheckedCreateWithoutInvoicesInput>;
};
export type LocationUpsertWithoutInvoicesInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutInvoicesInput, Prisma.LocationUncheckedUpdateWithoutInvoicesInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutInvoicesInput, Prisma.LocationUncheckedCreateWithoutInvoicesInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutInvoicesInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutInvoicesInput, Prisma.LocationUncheckedUpdateWithoutInvoicesInput>;
};
export type LocationUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutPaymentsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPaymentsInput, Prisma.LocationUncheckedCreateWithoutPaymentsInput>;
};
export type LocationUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutPaymentsInput, Prisma.LocationUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPaymentsInput, Prisma.LocationUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutPaymentsInput, Prisma.LocationUncheckedUpdateWithoutPaymentsInput>;
};
export type LocationUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutInventoryItemsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutInventoryItemsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutInventoryItemsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutInventoryItemsInput, Prisma.LocationUncheckedCreateWithoutInventoryItemsInput>;
};
export type LocationUpsertWithoutInventoryItemsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutInventoryItemsInput, Prisma.LocationUncheckedUpdateWithoutInventoryItemsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutInventoryItemsInput, Prisma.LocationUncheckedCreateWithoutInventoryItemsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutInventoryItemsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutInventoryItemsInput, Prisma.LocationUncheckedUpdateWithoutInventoryItemsInput>;
};
export type LocationUpdateWithoutInventoryItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutInventoryItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutStockMovementsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutStockMovementsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutStockMovementsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStockMovementsInput, Prisma.LocationUncheckedCreateWithoutStockMovementsInput>;
};
export type LocationUpsertWithoutStockMovementsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutStockMovementsInput, Prisma.LocationUncheckedUpdateWithoutStockMovementsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStockMovementsInput, Prisma.LocationUncheckedCreateWithoutStockMovementsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutStockMovementsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutStockMovementsInput, Prisma.LocationUncheckedUpdateWithoutStockMovementsInput>;
};
export type LocationUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutLabOrdersInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutLabOrdersInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutLabOrdersInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutLabOrdersInput, Prisma.LocationUncheckedCreateWithoutLabOrdersInput>;
};
export type LocationUpsertWithoutLabOrdersInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutLabOrdersInput, Prisma.LocationUncheckedUpdateWithoutLabOrdersInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutLabOrdersInput, Prisma.LocationUncheckedCreateWithoutLabOrdersInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutLabOrdersInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutLabOrdersInput, Prisma.LocationUncheckedUpdateWithoutLabOrdersInput>;
};
export type LocationUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutDepartmentsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutDepartmentsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutDepartmentsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutDepartmentsInput, Prisma.LocationUncheckedCreateWithoutDepartmentsInput>;
};
export type LocationUpsertWithoutDepartmentsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutDepartmentsInput, Prisma.LocationUncheckedUpdateWithoutDepartmentsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutDepartmentsInput, Prisma.LocationUncheckedCreateWithoutDepartmentsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutDepartmentsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutDepartmentsInput, Prisma.LocationUncheckedUpdateWithoutDepartmentsInput>;
};
export type LocationUpdateWithoutDepartmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutDepartmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutChildLocationsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutChildLocationsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutChildLocationsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutChildLocationsInput, Prisma.LocationUncheckedCreateWithoutChildLocationsInput>;
};
export type LocationCreateWithoutParentLocationInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutParentLocationInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutParentLocationInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput>;
};
export type LocationCreateManyParentLocationInputEnvelope = {
    data: Prisma.LocationCreateManyParentLocationInput | Prisma.LocationCreateManyParentLocationInput[];
    skipDuplicates?: boolean;
};
export type LocationUpsertWithoutChildLocationsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutChildLocationsInput, Prisma.LocationUncheckedUpdateWithoutChildLocationsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutChildLocationsInput, Prisma.LocationUncheckedCreateWithoutChildLocationsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutChildLocationsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutChildLocationsInput, Prisma.LocationUncheckedUpdateWithoutChildLocationsInput>;
};
export type LocationUpdateWithoutChildLocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutChildLocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationUpsertWithWhereUniqueWithoutParentLocationInput = {
    where: Prisma.LocationWhereUniqueInput;
    update: Prisma.XOR<Prisma.LocationUpdateWithoutParentLocationInput, Prisma.LocationUncheckedUpdateWithoutParentLocationInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutParentLocationInput, Prisma.LocationUncheckedCreateWithoutParentLocationInput>;
};
export type LocationUpdateWithWhereUniqueWithoutParentLocationInput = {
    where: Prisma.LocationWhereUniqueInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutParentLocationInput, Prisma.LocationUncheckedUpdateWithoutParentLocationInput>;
};
export type LocationUpdateManyWithWhereWithoutParentLocationInput = {
    where: Prisma.LocationScalarWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateManyMutationInput, Prisma.LocationUncheckedUpdateManyWithoutParentLocationInput>;
};
export type LocationCreateWithoutStaffProfilesInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutStaffProfilesInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutStaffProfilesInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStaffProfilesInput, Prisma.LocationUncheckedCreateWithoutStaffProfilesInput>;
};
export type LocationUpsertWithoutStaffProfilesInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutStaffProfilesInput, Prisma.LocationUncheckedUpdateWithoutStaffProfilesInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStaffProfilesInput, Prisma.LocationUncheckedCreateWithoutStaffProfilesInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutStaffProfilesInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutStaffProfilesInput, Prisma.LocationUncheckedUpdateWithoutStaffProfilesInput>;
};
export type LocationUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutStaffAssignmentsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutStaffAssignmentsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutStaffAssignmentsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedCreateWithoutStaffAssignmentsInput>;
};
export type LocationUpsertWithoutStaffAssignmentsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedUpdateWithoutStaffAssignmentsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedCreateWithoutStaffAssignmentsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutStaffAssignmentsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutStaffAssignmentsInput, Prisma.LocationUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type LocationUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutWardsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutWardsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutWardsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutWardsInput, Prisma.LocationUncheckedCreateWithoutWardsInput>;
};
export type LocationUpsertWithoutWardsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutWardsInput, Prisma.LocationUncheckedUpdateWithoutWardsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutWardsInput, Prisma.LocationUncheckedCreateWithoutWardsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutWardsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutWardsInput, Prisma.LocationUncheckedUpdateWithoutWardsInput>;
};
export type LocationUpdateWithoutWardsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutWardsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutPatientsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutPatientsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutPatientsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPatientsInput, Prisma.LocationUncheckedCreateWithoutPatientsInput>;
};
export type LocationUpsertWithoutPatientsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutPatientsInput, Prisma.LocationUncheckedUpdateWithoutPatientsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutPatientsInput, Prisma.LocationUncheckedCreateWithoutPatientsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutPatientsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutPatientsInput, Prisma.LocationUncheckedUpdateWithoutPatientsInput>;
};
export type LocationUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutDispenseRecordsInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutDispenseRecordsInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutDispenseRecordsInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutDispenseRecordsInput, Prisma.LocationUncheckedCreateWithoutDispenseRecordsInput>;
};
export type LocationUpsertWithoutDispenseRecordsInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutDispenseRecordsInput, Prisma.LocationUncheckedUpdateWithoutDispenseRecordsInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutDispenseRecordsInput, Prisma.LocationUncheckedCreateWithoutDispenseRecordsInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutDispenseRecordsInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutDispenseRecordsInput, Prisma.LocationUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type LocationUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutRadiologyOrdersInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLocationsInput;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutRadiologyOrdersInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutRadiologyOrdersInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedCreateWithoutRadiologyOrdersInput>;
};
export type LocationUpsertWithoutRadiologyOrdersInput = {
    update: Prisma.XOR<Prisma.LocationUpdateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedUpdateWithoutRadiologyOrdersInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedCreateWithoutRadiologyOrdersInput>;
    where?: Prisma.LocationWhereInput;
};
export type LocationUpdateToOneWithWhereWithoutRadiologyOrdersInput = {
    where?: Prisma.LocationWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutRadiologyOrdersInput, Prisma.LocationUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type LocationUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    parentLocation?: Prisma.LocationCreateNestedOneWithoutChildLocationsInput;
    childLocations?: Prisma.LocationCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceCreateNestedManyWithoutLocationInput;
    memberCreatedBy: Prisma.MembershipCreateNestedOneWithoutCreatedLocationInput;
    membershipRoles?: Prisma.MembershipRoleCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutLocationInput;
};
export type LocationUncheckedCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    childLocations?: Prisma.LocationUncheckedCreateNestedManyWithoutParentLocationInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    queueSequence?: Prisma.QueueSequenceUncheckedCreateNestedManyWithoutLocationInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutLocationInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutLocationInput;
    departments?: Prisma.DepartmentUncheckedCreateNestedManyWithoutLocationInput;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutLocationInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput;
    wards?: Prisma.WardUncheckedCreateNestedManyWithoutLocationInput;
    primaryUsers?: Prisma.UserUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutLocationInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutLocationInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutLocationInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutLocationInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutLocationInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutLocationInput;
    inventoryItems?: Prisma.InventoryItemUncheckedCreateNestedManyWithoutLocationInput;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutLocationInput;
};
export type LocationCreateOrConnectWithoutTenantInput = {
    where: Prisma.LocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput>;
};
export type LocationCreateManyTenantInputEnvelope = {
    data: Prisma.LocationCreateManyTenantInput | Prisma.LocationCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type LocationUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LocationWhereUniqueInput;
    update: Prisma.XOR<Prisma.LocationUpdateWithoutTenantInput, Prisma.LocationUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.LocationCreateWithoutTenantInput, Prisma.LocationUncheckedCreateWithoutTenantInput>;
};
export type LocationUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LocationWhereUniqueInput;
    data: Prisma.XOR<Prisma.LocationUpdateWithoutTenantInput, Prisma.LocationUncheckedUpdateWithoutTenantInput>;
};
export type LocationUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.LocationScalarWhereInput;
    data: Prisma.XOR<Prisma.LocationUpdateManyMutationInput, Prisma.LocationUncheckedUpdateManyWithoutTenantInput>;
};
export type LocationCreateManyMemberCreatedByInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LocationUpdateWithoutMemberCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutMemberCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateManyWithoutMemberCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LocationCreateManyParentLocationInput = {
    id?: string;
    tenantId: string;
    status?: $Enums.LocationStatus;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LocationUpdateWithoutParentLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutParentLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateManyWithoutParentLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LocationCreateManyTenantInput = {
    id?: string;
    status?: $Enums.LocationStatus;
    parentLocationId?: string | null;
    code: string;
    name: string;
    type: $Enums.LocationType;
    isOperational?: boolean;
    country: string;
    stateProvince?: string | null;
    city?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    postalCode?: string | null;
    timezone?: string;
    latitude?: number | null;
    longitude?: number | null;
    memberCreatedById: string;
    phone?: string | null;
    email?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LocationUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    parentLocation?: Prisma.LocationUpdateOneWithoutChildLocationsNestedInput;
    childLocations?: Prisma.LocationUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUpdateManyWithoutLocationNestedInput;
    memberCreatedBy?: Prisma.MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    childLocations?: Prisma.LocationUncheckedUpdateManyWithoutParentLocationNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    queueSequence?: Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput;
    membershipRoles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput;
    membershipInviteRoles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutLocationNestedInput;
    departments?: Prisma.DepartmentUncheckedUpdateManyWithoutLocationNestedInput;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutLocationNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
    wards?: Prisma.WardUncheckedUpdateManyWithoutLocationNestedInput;
    primaryUsers?: Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutLocationNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutLocationNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutLocationNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutLocationNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutLocationNestedInput;
    inventoryItems?: Prisma.InventoryItemUncheckedUpdateManyWithoutLocationNestedInput;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutLocationNestedInput;
};
export type LocationUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumLocationStatusFieldUpdateOperationsInput | $Enums.LocationStatus;
    parentLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLocationTypeFieldUpdateOperationsInput | $Enums.LocationType;
    isOperational?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    country?: Prisma.StringFieldUpdateOperationsInput | string;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine1?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    addressLine2?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    timezone?: Prisma.StringFieldUpdateOperationsInput | string;
    latitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    longitude?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    memberCreatedById?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type LocationCountOutputType
 */
export type LocationCountOutputType = {
    childLocations: number;
    patients: number;
    queueSequence: number;
    membershipRoles: number;
    membershipInviteRoles: number;
    sessions: number;
    departments: number;
    staffProfiles: number;
    staffAssignments: number;
    wards: number;
    primaryUsers: number;
    primaryMemberships: number;
    primaryInvites: number;
    appointments: number;
    encounters: number;
    labOrders: number;
    radiologyOrders: number;
    dispenseRecords: number;
    invoices: number;
    payments: number;
    inventoryItems: number;
    stockMovements: number;
};
export type LocationCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    childLocations?: boolean | LocationCountOutputTypeCountChildLocationsArgs;
    patients?: boolean | LocationCountOutputTypeCountPatientsArgs;
    queueSequence?: boolean | LocationCountOutputTypeCountQueueSequenceArgs;
    membershipRoles?: boolean | LocationCountOutputTypeCountMembershipRolesArgs;
    membershipInviteRoles?: boolean | LocationCountOutputTypeCountMembershipInviteRolesArgs;
    sessions?: boolean | LocationCountOutputTypeCountSessionsArgs;
    departments?: boolean | LocationCountOutputTypeCountDepartmentsArgs;
    staffProfiles?: boolean | LocationCountOutputTypeCountStaffProfilesArgs;
    staffAssignments?: boolean | LocationCountOutputTypeCountStaffAssignmentsArgs;
    wards?: boolean | LocationCountOutputTypeCountWardsArgs;
    primaryUsers?: boolean | LocationCountOutputTypeCountPrimaryUsersArgs;
    primaryMemberships?: boolean | LocationCountOutputTypeCountPrimaryMembershipsArgs;
    primaryInvites?: boolean | LocationCountOutputTypeCountPrimaryInvitesArgs;
    appointments?: boolean | LocationCountOutputTypeCountAppointmentsArgs;
    encounters?: boolean | LocationCountOutputTypeCountEncountersArgs;
    labOrders?: boolean | LocationCountOutputTypeCountLabOrdersArgs;
    radiologyOrders?: boolean | LocationCountOutputTypeCountRadiologyOrdersArgs;
    dispenseRecords?: boolean | LocationCountOutputTypeCountDispenseRecordsArgs;
    invoices?: boolean | LocationCountOutputTypeCountInvoicesArgs;
    payments?: boolean | LocationCountOutputTypeCountPaymentsArgs;
    inventoryItems?: boolean | LocationCountOutputTypeCountInventoryItemsArgs;
    stockMovements?: boolean | LocationCountOutputTypeCountStockMovementsArgs;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCountOutputType
     */
    select?: Prisma.LocationCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountChildLocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LocationWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountPatientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountQueueSequenceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueSequenceWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountMembershipRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipRoleWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountMembershipInviteRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteRoleWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountDepartmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DepartmentWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountStaffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffProfileWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountStaffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAssignmentWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountWardsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WardWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountPrimaryUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountPrimaryMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountPrimaryInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountEncountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountLabOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountRadiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountDispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseRecordWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountInvoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountInventoryItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InventoryItemWhereInput;
};
/**
 * LocationCountOutputType without action
 */
export type LocationCountOutputTypeCountStockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StockMovementWhereInput;
};
export type LocationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    status?: boolean;
    parentLocationId?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    isOperational?: boolean;
    country?: boolean;
    stateProvince?: boolean;
    city?: boolean;
    addressLine1?: boolean;
    addressLine2?: boolean;
    postalCode?: boolean;
    timezone?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    memberCreatedById?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    parentLocation?: boolean | Prisma.Location$parentLocationArgs<ExtArgs>;
    childLocations?: boolean | Prisma.Location$childLocationsArgs<ExtArgs>;
    patients?: boolean | Prisma.Location$patientsArgs<ExtArgs>;
    queueSequence?: boolean | Prisma.Location$queueSequenceArgs<ExtArgs>;
    memberCreatedBy?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    membershipRoles?: boolean | Prisma.Location$membershipRolesArgs<ExtArgs>;
    membershipInviteRoles?: boolean | Prisma.Location$membershipInviteRolesArgs<ExtArgs>;
    sessions?: boolean | Prisma.Location$sessionsArgs<ExtArgs>;
    departments?: boolean | Prisma.Location$departmentsArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Location$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Location$staffAssignmentsArgs<ExtArgs>;
    wards?: boolean | Prisma.Location$wardsArgs<ExtArgs>;
    primaryUsers?: boolean | Prisma.Location$primaryUsersArgs<ExtArgs>;
    primaryMemberships?: boolean | Prisma.Location$primaryMembershipsArgs<ExtArgs>;
    primaryInvites?: boolean | Prisma.Location$primaryInvitesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Location$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Location$encountersArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Location$labOrdersArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Location$radiologyOrdersArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Location$dispenseRecordsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Location$invoicesArgs<ExtArgs>;
    payments?: boolean | Prisma.Location$paymentsArgs<ExtArgs>;
    inventoryItems?: boolean | Prisma.Location$inventoryItemsArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.Location$stockMovementsArgs<ExtArgs>;
    _count?: boolean | Prisma.LocationCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["location"]>;
export type LocationSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    status?: boolean;
    parentLocationId?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    isOperational?: boolean;
    country?: boolean;
    stateProvince?: boolean;
    city?: boolean;
    addressLine1?: boolean;
    addressLine2?: boolean;
    postalCode?: boolean;
    timezone?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    memberCreatedById?: boolean;
    phone?: boolean;
    email?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type LocationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "status" | "parentLocationId" | "code" | "name" | "type" | "isOperational" | "country" | "stateProvince" | "city" | "addressLine1" | "addressLine2" | "postalCode" | "timezone" | "latitude" | "longitude" | "memberCreatedById" | "phone" | "email" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["location"]>;
export type LocationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    parentLocation?: boolean | Prisma.Location$parentLocationArgs<ExtArgs>;
    childLocations?: boolean | Prisma.Location$childLocationsArgs<ExtArgs>;
    patients?: boolean | Prisma.Location$patientsArgs<ExtArgs>;
    queueSequence?: boolean | Prisma.Location$queueSequenceArgs<ExtArgs>;
    memberCreatedBy?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    membershipRoles?: boolean | Prisma.Location$membershipRolesArgs<ExtArgs>;
    membershipInviteRoles?: boolean | Prisma.Location$membershipInviteRolesArgs<ExtArgs>;
    sessions?: boolean | Prisma.Location$sessionsArgs<ExtArgs>;
    departments?: boolean | Prisma.Location$departmentsArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Location$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Location$staffAssignmentsArgs<ExtArgs>;
    wards?: boolean | Prisma.Location$wardsArgs<ExtArgs>;
    primaryUsers?: boolean | Prisma.Location$primaryUsersArgs<ExtArgs>;
    primaryMemberships?: boolean | Prisma.Location$primaryMembershipsArgs<ExtArgs>;
    primaryInvites?: boolean | Prisma.Location$primaryInvitesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Location$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Location$encountersArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Location$labOrdersArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Location$radiologyOrdersArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Location$dispenseRecordsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Location$invoicesArgs<ExtArgs>;
    payments?: boolean | Prisma.Location$paymentsArgs<ExtArgs>;
    inventoryItems?: boolean | Prisma.Location$inventoryItemsArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.Location$stockMovementsArgs<ExtArgs>;
    _count?: boolean | Prisma.LocationCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $LocationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Location";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        parentLocation: Prisma.$LocationPayload<ExtArgs> | null;
        childLocations: Prisma.$LocationPayload<ExtArgs>[];
        patients: Prisma.$PatientPayload<ExtArgs>[];
        queueSequence: Prisma.$QueueSequencePayload<ExtArgs>[];
        memberCreatedBy: Prisma.$MembershipPayload<ExtArgs>;
        membershipRoles: Prisma.$MembershipRolePayload<ExtArgs>[];
        membershipInviteRoles: Prisma.$MembershipInviteRolePayload<ExtArgs>[];
        sessions: Prisma.$SessionPayload<ExtArgs>[];
        departments: Prisma.$DepartmentPayload<ExtArgs>[];
        staffProfiles: Prisma.$StaffProfilePayload<ExtArgs>[];
        staffAssignments: Prisma.$StaffAssignmentPayload<ExtArgs>[];
        wards: Prisma.$WardPayload<ExtArgs>[];
        primaryUsers: Prisma.$UserPayload<ExtArgs>[];
        primaryMemberships: Prisma.$MembershipPayload<ExtArgs>[];
        primaryInvites: Prisma.$MembershipInvitePayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        encounters: Prisma.$EncounterPayload<ExtArgs>[];
        labOrders: Prisma.$LabOrderPayload<ExtArgs>[];
        radiologyOrders: Prisma.$RadiologyOrderPayload<ExtArgs>[];
        dispenseRecords: Prisma.$DispenseRecordPayload<ExtArgs>[];
        invoices: Prisma.$InvoicePayload<ExtArgs>[];
        payments: Prisma.$PaymentPayload<ExtArgs>[];
        inventoryItems: Prisma.$InventoryItemPayload<ExtArgs>[];
        stockMovements: Prisma.$StockMovementPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        status: $Enums.LocationStatus;
        parentLocationId: string | null;
        code: string;
        name: string;
        type: $Enums.LocationType;
        isOperational: boolean;
        country: string;
        stateProvince: string | null;
        city: string | null;
        addressLine1: string | null;
        addressLine2: string | null;
        postalCode: string | null;
        timezone: string;
        latitude: number | null;
        longitude: number | null;
        memberCreatedById: string;
        phone: string | null;
        email: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["location"]>;
    composites: {};
};
export type LocationGetPayload<S extends boolean | null | undefined | LocationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LocationPayload, S>;
export type LocationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LocationCountAggregateInputType | true;
};
export interface LocationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Location'];
        meta: {
            name: 'Location';
        };
    };
    /**
     * Find zero or one Location that matches the filter.
     * @param {LocationFindUniqueArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LocationFindUniqueArgs>(args: Prisma.SelectSubset<T, LocationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Location that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LocationFindUniqueOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LocationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Location that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LocationFindFirstArgs>(args?: Prisma.SelectSubset<T, LocationFindFirstArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Location that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LocationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LocationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Locations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Locations
     * const locations = await prisma.location.findMany()
     *
     * // Get first 10 Locations
     * const locations = await prisma.location.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const locationWithIdOnly = await prisma.location.findMany({ select: { id: true } })
     *
     */
    findMany<T extends LocationFindManyArgs>(args?: Prisma.SelectSubset<T, LocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Location.
     * @param {LocationCreateArgs} args - Arguments to create a Location.
     * @example
     * // Create one Location
     * const Location = await prisma.location.create({
     *   data: {
     *     // ... data to create a Location
     *   }
     * })
     *
     */
    create<T extends LocationCreateArgs>(args: Prisma.SelectSubset<T, LocationCreateArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Locations.
     * @param {LocationCreateManyArgs} args - Arguments to create many Locations.
     * @example
     * // Create many Locations
     * const location = await prisma.location.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends LocationCreateManyArgs>(args?: Prisma.SelectSubset<T, LocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Location.
     * @param {LocationDeleteArgs} args - Arguments to delete one Location.
     * @example
     * // Delete one Location
     * const Location = await prisma.location.delete({
     *   where: {
     *     // ... filter to delete one Location
     *   }
     * })
     *
     */
    delete<T extends LocationDeleteArgs>(args: Prisma.SelectSubset<T, LocationDeleteArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Location.
     * @param {LocationUpdateArgs} args - Arguments to update one Location.
     * @example
     * // Update one Location
     * const location = await prisma.location.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends LocationUpdateArgs>(args: Prisma.SelectSubset<T, LocationUpdateArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Locations.
     * @param {LocationDeleteManyArgs} args - Arguments to filter Locations to delete.
     * @example
     * // Delete a few Locations
     * const { count } = await prisma.location.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends LocationDeleteManyArgs>(args?: Prisma.SelectSubset<T, LocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Locations
     * const location = await prisma.location.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends LocationUpdateManyArgs>(args: Prisma.SelectSubset<T, LocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Location.
     * @param {LocationUpsertArgs} args - Arguments to update or create a Location.
     * @example
     * // Update or create a Location
     * const location = await prisma.location.upsert({
     *   create: {
     *     // ... data to create a Location
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Location we want to update
     *   }
     * })
     */
    upsert<T extends LocationUpsertArgs>(args: Prisma.SelectSubset<T, LocationUpsertArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationCountArgs} args - Arguments to filter Locations to count.
     * @example
     * // Count the number of Locations
     * const count = await prisma.location.count({
     *   where: {
     *     // ... the filter for the Locations we want to count
     *   }
     * })
    **/
    count<T extends LocationCountArgs>(args?: Prisma.Subset<T, LocationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LocationCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LocationAggregateArgs>(args: Prisma.Subset<T, LocationAggregateArgs>): Prisma.PrismaPromise<GetLocationAggregateType<T>>;
    /**
     * Group by Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationGroupByArgs} args - Group by arguments.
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
    groupBy<T extends LocationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LocationGroupByArgs['orderBy'];
    } : {
        orderBy?: LocationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Location model
     */
    readonly fields: LocationFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Location.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__LocationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parentLocation<T extends Prisma.Location$parentLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$parentLocationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    childLocations<T extends Prisma.Location$childLocationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$childLocationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    patients<T extends Prisma.Location$patientsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$patientsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    queueSequence<T extends Prisma.Location$queueSequenceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$queueSequenceArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    memberCreatedBy<T extends Prisma.MembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    membershipRoles<T extends Prisma.Location$membershipRolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$membershipRolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    membershipInviteRoles<T extends Prisma.Location$membershipInviteRolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$membershipInviteRolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    sessions<T extends Prisma.Location$sessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    departments<T extends Prisma.Location$departmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$departmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    staffProfiles<T extends Prisma.Location$staffProfilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$staffProfilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    staffAssignments<T extends Prisma.Location$staffAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$staffAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    wards<T extends Prisma.Location$wardsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$wardsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryUsers<T extends Prisma.Location$primaryUsersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$primaryUsersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryMemberships<T extends Prisma.Location$primaryMembershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$primaryMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryInvites<T extends Prisma.Location$primaryInvitesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$primaryInvitesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Location$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    encounters<T extends Prisma.Location$encountersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$encountersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labOrders<T extends Prisma.Location$labOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$labOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyOrders<T extends Prisma.Location$radiologyOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$radiologyOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseRecords<T extends Prisma.Location$dispenseRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$dispenseRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invoices<T extends Prisma.Location$invoicesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$invoicesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payments<T extends Prisma.Location$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    inventoryItems<T extends Prisma.Location$inventoryItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$inventoryItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    stockMovements<T extends Prisma.Location$stockMovementsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Location$stockMovementsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StockMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Location model
 */
export interface LocationFieldRefs {
    readonly id: Prisma.FieldRef<"Location", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Location", 'String'>;
    readonly status: Prisma.FieldRef<"Location", 'LocationStatus'>;
    readonly parentLocationId: Prisma.FieldRef<"Location", 'String'>;
    readonly code: Prisma.FieldRef<"Location", 'String'>;
    readonly name: Prisma.FieldRef<"Location", 'String'>;
    readonly type: Prisma.FieldRef<"Location", 'LocationType'>;
    readonly isOperational: Prisma.FieldRef<"Location", 'Boolean'>;
    readonly country: Prisma.FieldRef<"Location", 'String'>;
    readonly stateProvince: Prisma.FieldRef<"Location", 'String'>;
    readonly city: Prisma.FieldRef<"Location", 'String'>;
    readonly addressLine1: Prisma.FieldRef<"Location", 'String'>;
    readonly addressLine2: Prisma.FieldRef<"Location", 'String'>;
    readonly postalCode: Prisma.FieldRef<"Location", 'String'>;
    readonly timezone: Prisma.FieldRef<"Location", 'String'>;
    readonly latitude: Prisma.FieldRef<"Location", 'Float'>;
    readonly longitude: Prisma.FieldRef<"Location", 'Float'>;
    readonly memberCreatedById: Prisma.FieldRef<"Location", 'String'>;
    readonly phone: Prisma.FieldRef<"Location", 'String'>;
    readonly email: Prisma.FieldRef<"Location", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Location", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Location", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Location", 'DateTime'>;
}
/**
 * Location findUnique
 */
export type LocationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Location to fetch.
     */
    where: Prisma.LocationWhereUniqueInput;
};
/**
 * Location findUniqueOrThrow
 */
export type LocationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Location to fetch.
     */
    where: Prisma.LocationWhereUniqueInput;
};
/**
 * Location findFirst
 */
export type LocationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Location to fetch.
     */
    where?: Prisma.LocationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Locations to fetch.
     */
    orderBy?: Prisma.LocationOrderByWithRelationInput | Prisma.LocationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Locations.
     */
    cursor?: Prisma.LocationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Locations.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Locations.
     */
    distinct?: Prisma.LocationScalarFieldEnum | Prisma.LocationScalarFieldEnum[];
};
/**
 * Location findFirstOrThrow
 */
export type LocationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Location to fetch.
     */
    where?: Prisma.LocationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Locations to fetch.
     */
    orderBy?: Prisma.LocationOrderByWithRelationInput | Prisma.LocationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Locations.
     */
    cursor?: Prisma.LocationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Locations.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Locations.
     */
    distinct?: Prisma.LocationScalarFieldEnum | Prisma.LocationScalarFieldEnum[];
};
/**
 * Location findMany
 */
export type LocationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Locations to fetch.
     */
    where?: Prisma.LocationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Locations to fetch.
     */
    orderBy?: Prisma.LocationOrderByWithRelationInput | Prisma.LocationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Locations.
     */
    cursor?: Prisma.LocationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Locations.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Locations.
     */
    distinct?: Prisma.LocationScalarFieldEnum | Prisma.LocationScalarFieldEnum[];
};
/**
 * Location create
 */
export type LocationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Location.
     */
    data: Prisma.XOR<Prisma.LocationCreateInput, Prisma.LocationUncheckedCreateInput>;
};
/**
 * Location createMany
 */
export type LocationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Locations.
     */
    data: Prisma.LocationCreateManyInput | Prisma.LocationCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Location update
 */
export type LocationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Location.
     */
    data: Prisma.XOR<Prisma.LocationUpdateInput, Prisma.LocationUncheckedUpdateInput>;
    /**
     * Choose, which Location to update.
     */
    where: Prisma.LocationWhereUniqueInput;
};
/**
 * Location updateMany
 */
export type LocationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Locations.
     */
    data: Prisma.XOR<Prisma.LocationUpdateManyMutationInput, Prisma.LocationUncheckedUpdateManyInput>;
    /**
     * Filter which Locations to update
     */
    where?: Prisma.LocationWhereInput;
    /**
     * Limit how many Locations to update.
     */
    limit?: number;
};
/**
 * Location upsert
 */
export type LocationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Location to update in case it exists.
     */
    where: Prisma.LocationWhereUniqueInput;
    /**
     * In case the Location found by the `where` argument doesn't exist, create a new Location with this data.
     */
    create: Prisma.XOR<Prisma.LocationCreateInput, Prisma.LocationUncheckedCreateInput>;
    /**
     * In case the Location was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.LocationUpdateInput, Prisma.LocationUncheckedUpdateInput>;
};
/**
 * Location delete
 */
export type LocationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Location to delete.
     */
    where: Prisma.LocationWhereUniqueInput;
};
/**
 * Location deleteMany
 */
export type LocationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Locations to delete
     */
    where?: Prisma.LocationWhereInput;
    /**
     * Limit how many Locations to delete.
     */
    limit?: number;
};
/**
 * Location.parentLocation
 */
export type Location$parentLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Location.childLocations
 */
export type Location$childLocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.patients
 */
export type Location$patientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.queueSequence
 */
export type Location$queueSequenceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.membershipRoles
 */
export type Location$membershipRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipRole
     */
    select?: Prisma.MembershipRoleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MembershipRole
     */
    omit?: Prisma.MembershipRoleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipRoleInclude<ExtArgs> | null;
    where?: Prisma.MembershipRoleWhereInput;
    orderBy?: Prisma.MembershipRoleOrderByWithRelationInput | Prisma.MembershipRoleOrderByWithRelationInput[];
    cursor?: Prisma.MembershipRoleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipRoleScalarFieldEnum | Prisma.MembershipRoleScalarFieldEnum[];
};
/**
 * Location.membershipInviteRoles
 */
export type Location$membershipInviteRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipInviteRole
     */
    select?: Prisma.MembershipInviteRoleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MembershipInviteRole
     */
    omit?: Prisma.MembershipInviteRoleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipInviteRoleInclude<ExtArgs> | null;
    where?: Prisma.MembershipInviteRoleWhereInput;
    orderBy?: Prisma.MembershipInviteRoleOrderByWithRelationInput | Prisma.MembershipInviteRoleOrderByWithRelationInput[];
    cursor?: Prisma.MembershipInviteRoleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipInviteRoleScalarFieldEnum | Prisma.MembershipInviteRoleScalarFieldEnum[];
};
/**
 * Location.sessions
 */
export type Location$sessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: Prisma.SessionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Session
     */
    omit?: Prisma.SessionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionInclude<ExtArgs> | null;
    where?: Prisma.SessionWhereInput;
    orderBy?: Prisma.SessionOrderByWithRelationInput | Prisma.SessionOrderByWithRelationInput[];
    cursor?: Prisma.SessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionScalarFieldEnum | Prisma.SessionScalarFieldEnum[];
};
/**
 * Location.departments
 */
export type Location$departmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.staffProfiles
 */
export type Location$staffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.staffAssignments
 */
export type Location$staffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.wards
 */
export type Location$wardsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.primaryUsers
 */
export type Location$primaryUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * Location.primaryMemberships
 */
export type Location$primaryMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.primaryInvites
 */
export type Location$primaryInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.appointments
 */
export type Location$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.encounters
 */
export type Location$encountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.labOrders
 */
export type Location$labOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.radiologyOrders
 */
export type Location$radiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.dispenseRecords
 */
export type Location$dispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.invoices
 */
export type Location$invoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.payments
 */
export type Location$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.inventoryItems
 */
export type Location$inventoryItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location.stockMovements
 */
export type Location$stockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Location without action
 */
export type LocationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Location.d.ts.map