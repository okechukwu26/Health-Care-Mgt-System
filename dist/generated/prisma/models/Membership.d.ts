import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Membership
 * Links a global User to a Tenant. This is what makes "the same email can
 * belong to two hospitals" possible: User is the identity, Membership is
 * the (tenant, access-level) pair — a person can have many.
 */
export type MembershipModel = runtime.Types.Result.DefaultSelection<Prisma.$MembershipPayload>;
export type AggregateMembership = {
    _count: MembershipCountAggregateOutputType | null;
    _min: MembershipMinAggregateOutputType | null;
    _max: MembershipMaxAggregateOutputType | null;
};
export type MembershipMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    tenantId: string | null;
    type: $Enums.MembershipType | null;
    status: $Enums.MembershipStatus | null;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type MembershipMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    tenantId: string | null;
    type: $Enums.MembershipType | null;
    status: $Enums.MembershipStatus | null;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type MembershipCountAggregateOutputType = {
    id: number;
    userId: number;
    tenantId: number;
    type: number;
    status: number;
    primaryLocationId: number;
    primaryDepartmentId: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type MembershipMinAggregateInputType = {
    id?: true;
    userId?: true;
    tenantId?: true;
    type?: true;
    status?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type MembershipMaxAggregateInputType = {
    id?: true;
    userId?: true;
    tenantId?: true;
    type?: true;
    status?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type MembershipCountAggregateInputType = {
    id?: true;
    userId?: true;
    tenantId?: true;
    type?: true;
    status?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type MembershipAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Membership to aggregate.
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Memberships to fetch.
     */
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MembershipWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Memberships from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Memberships.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Memberships
    **/
    _count?: true | MembershipCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MembershipMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MembershipMaxAggregateInputType;
};
export type GetMembershipAggregateType<T extends MembershipAggregateArgs> = {
    [P in keyof T & keyof AggregateMembership]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMembership[P]> : Prisma.GetScalarType<T[P], AggregateMembership[P]>;
};
export type MembershipGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipWhereInput;
    orderBy?: Prisma.MembershipOrderByWithAggregationInput | Prisma.MembershipOrderByWithAggregationInput[];
    by: Prisma.MembershipScalarFieldEnum[] | Prisma.MembershipScalarFieldEnum;
    having?: Prisma.MembershipScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MembershipCountAggregateInputType | true;
    _min?: MembershipMinAggregateInputType;
    _max?: MembershipMaxAggregateInputType;
};
export type MembershipGroupByOutputType = {
    id: string;
    userId: string;
    tenantId: string;
    type: $Enums.MembershipType;
    status: $Enums.MembershipStatus;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: MembershipCountAggregateOutputType | null;
    _min: MembershipMinAggregateOutputType | null;
    _max: MembershipMaxAggregateOutputType | null;
};
export type GetMembershipGroupByPayload<T extends MembershipGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MembershipGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MembershipGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MembershipGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MembershipGroupByOutputType[P]>;
}>>;
export type MembershipWhereInput = {
    AND?: Prisma.MembershipWhereInput | Prisma.MembershipWhereInput[];
    OR?: Prisma.MembershipWhereInput[];
    NOT?: Prisma.MembershipWhereInput | Prisma.MembershipWhereInput[];
    id?: Prisma.StringFilter<"Membership"> | string;
    userId?: Prisma.StringFilter<"Membership"> | string;
    tenantId?: Prisma.StringFilter<"Membership"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"Membership"> | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFilter<"Membership"> | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Membership"> | Date | string | null;
    createdLocation?: Prisma.LocationListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patients?: Prisma.PatientListRelationFilter;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    primaryDepartment?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    roles?: Prisma.MembershipRoleListRelationFilter;
    sessions?: Prisma.SessionListRelationFilter;
    invite?: Prisma.XOR<Prisma.MembershipInviteNullableScalarRelationFilter, Prisma.MembershipInviteWhereInput> | null;
    staffProfile?: Prisma.XOR<Prisma.StaffProfileNullableScalarRelationFilter, Prisma.StaffProfileWhereInput> | null;
};
export type MembershipOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdLocation?: Prisma.LocationOrderByRelationAggregateInput;
    user?: Prisma.UserOrderByWithRelationInput;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    patients?: Prisma.PatientOrderByRelationAggregateInput;
    primaryLocation?: Prisma.LocationOrderByWithRelationInput;
    primaryDepartment?: Prisma.DepartmentOrderByWithRelationInput;
    roles?: Prisma.MembershipRoleOrderByRelationAggregateInput;
    sessions?: Prisma.SessionOrderByRelationAggregateInput;
    invite?: Prisma.MembershipInviteOrderByWithRelationInput;
    staffProfile?: Prisma.StaffProfileOrderByWithRelationInput;
    _relevance?: Prisma.MembershipOrderByRelevanceInput;
};
export type MembershipWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_tenantId?: Prisma.MembershipUserIdTenantIdCompoundUniqueInput;
    AND?: Prisma.MembershipWhereInput | Prisma.MembershipWhereInput[];
    OR?: Prisma.MembershipWhereInput[];
    NOT?: Prisma.MembershipWhereInput | Prisma.MembershipWhereInput[];
    userId?: Prisma.StringFilter<"Membership"> | string;
    tenantId?: Prisma.StringFilter<"Membership"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"Membership"> | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFilter<"Membership"> | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Membership"> | Date | string | null;
    createdLocation?: Prisma.LocationListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patients?: Prisma.PatientListRelationFilter;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    primaryDepartment?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    roles?: Prisma.MembershipRoleListRelationFilter;
    sessions?: Prisma.SessionListRelationFilter;
    invite?: Prisma.XOR<Prisma.MembershipInviteNullableScalarRelationFilter, Prisma.MembershipInviteWhereInput> | null;
    staffProfile?: Prisma.XOR<Prisma.StaffProfileNullableScalarRelationFilter, Prisma.StaffProfileWhereInput> | null;
}, "id" | "userId_tenantId">;
export type MembershipOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MembershipCountOrderByAggregateInput;
    _max?: Prisma.MembershipMaxOrderByAggregateInput;
    _min?: Prisma.MembershipMinOrderByAggregateInput;
};
export type MembershipScalarWhereWithAggregatesInput = {
    AND?: Prisma.MembershipScalarWhereWithAggregatesInput | Prisma.MembershipScalarWhereWithAggregatesInput[];
    OR?: Prisma.MembershipScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MembershipScalarWhereWithAggregatesInput | Prisma.MembershipScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Membership"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"Membership"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Membership"> | string;
    type?: Prisma.EnumMembershipTypeWithAggregatesFilter<"Membership"> | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusWithAggregatesFilter<"Membership"> | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.StringNullableWithAggregatesFilter<"Membership"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableWithAggregatesFilter<"Membership"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Membership"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Membership"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Membership"> | Date | string | null;
};
export type MembershipCreateInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateManyInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipOrderByRelevanceInput = {
    fields: Prisma.MembershipOrderByRelevanceFieldEnum | Prisma.MembershipOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MembershipUserIdTenantIdCompoundUniqueInput = {
    userId: string;
    tenantId: string;
};
export type MembershipCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipScalarRelationFilter = {
    is?: Prisma.MembershipWhereInput;
    isNot?: Prisma.MembershipWhereInput;
};
export type MembershipNullableScalarRelationFilter = {
    is?: Prisma.MembershipWhereInput | null;
    isNot?: Prisma.MembershipWhereInput | null;
};
export type MembershipListRelationFilter = {
    every?: Prisma.MembershipWhereInput;
    some?: Prisma.MembershipWhereInput;
    none?: Prisma.MembershipWhereInput;
};
export type MembershipOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumMembershipTypeFieldUpdateOperationsInput = {
    set?: $Enums.MembershipType;
};
export type EnumMembershipStatusFieldUpdateOperationsInput = {
    set?: $Enums.MembershipStatus;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type MembershipCreateNestedOneWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutRolesInput, Prisma.MembershipUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutRolesInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipUpdateOneRequiredWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutRolesInput, Prisma.MembershipUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutRolesInput;
    upsert?: Prisma.MembershipUpsertWithoutRolesInput;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutRolesInput, Prisma.MembershipUpdateWithoutRolesInput>, Prisma.MembershipUncheckedUpdateWithoutRolesInput>;
};
export type MembershipCreateNestedOneWithoutInviteInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutInviteInput, Prisma.MembershipUncheckedCreateWithoutInviteInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutInviteInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipUpdateOneWithoutInviteNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutInviteInput, Prisma.MembershipUncheckedCreateWithoutInviteInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutInviteInput;
    upsert?: Prisma.MembershipUpsertWithoutInviteInput;
    disconnect?: Prisma.MembershipWhereInput | boolean;
    delete?: Prisma.MembershipWhereInput | boolean;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutInviteInput, Prisma.MembershipUpdateWithoutInviteInput>, Prisma.MembershipUncheckedUpdateWithoutInviteInput>;
};
export type MembershipCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput> | Prisma.MembershipCreateWithoutUserInput[] | Prisma.MembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutUserInput | Prisma.MembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.MembershipCreateManyUserInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput> | Prisma.MembershipCreateWithoutUserInput[] | Prisma.MembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutUserInput | Prisma.MembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.MembershipCreateManyUserInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput> | Prisma.MembershipCreateWithoutUserInput[] | Prisma.MembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutUserInput | Prisma.MembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.MembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.MembershipCreateManyUserInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.MembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutUserInput | Prisma.MembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput> | Prisma.MembershipCreateWithoutUserInput[] | Prisma.MembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutUserInput | Prisma.MembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.MembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.MembershipCreateManyUserInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.MembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutUserInput | Prisma.MembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipCreateNestedOneWithoutSessionsInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutSessionsInput, Prisma.MembershipUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutSessionsInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutSessionsInput, Prisma.MembershipUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutSessionsInput;
    upsert?: Prisma.MembershipUpsertWithoutSessionsInput;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutSessionsInput, Prisma.MembershipUpdateWithoutSessionsInput>, Prisma.MembershipUncheckedUpdateWithoutSessionsInput>;
};
export type MembershipCreateNestedManyWithoutPrimaryDepartmentInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryDepartmentInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryDepartmentInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUpdateManyWithoutPrimaryDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryDepartmentInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryDepartmentInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutPrimaryDepartmentInput | Prisma.MembershipUpdateManyWithWhereWithoutPrimaryDepartmentInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipCreateOrConnectWithoutPrimaryDepartmentInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryDepartmentInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryDepartmentInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutPrimaryDepartmentInput | Prisma.MembershipUpdateManyWithWhereWithoutPrimaryDepartmentInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipCreateNestedOneWithoutCreatedLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutCreatedLocationInput, Prisma.MembershipUncheckedCreateWithoutCreatedLocationInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutCreatedLocationInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipCreateWithoutPrimaryLocationInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUncheckedCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipCreateWithoutPrimaryLocationInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUpdateOneRequiredWithoutCreatedLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutCreatedLocationInput, Prisma.MembershipUncheckedCreateWithoutCreatedLocationInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutCreatedLocationInput;
    upsert?: Prisma.MembershipUpsertWithoutCreatedLocationInput;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutCreatedLocationInput, Prisma.MembershipUpdateWithoutCreatedLocationInput>, Prisma.MembershipUncheckedUpdateWithoutCreatedLocationInput>;
};
export type MembershipUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipCreateWithoutPrimaryLocationInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.MembershipUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipUncheckedUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipCreateWithoutPrimaryLocationInput[] | Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.MembershipUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipCreateNestedOneWithoutStaffProfileInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutStaffProfileInput, Prisma.MembershipUncheckedCreateWithoutStaffProfileInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutStaffProfileInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipUpdateOneRequiredWithoutStaffProfileNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutStaffProfileInput, Prisma.MembershipUncheckedCreateWithoutStaffProfileInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutStaffProfileInput;
    upsert?: Prisma.MembershipUpsertWithoutStaffProfileInput;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutStaffProfileInput, Prisma.MembershipUpdateWithoutStaffProfileInput>, Prisma.MembershipUncheckedUpdateWithoutStaffProfileInput>;
};
export type MembershipCreateNestedOneWithoutPatientsInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPatientsInput, Prisma.MembershipUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPatientsInput;
    connect?: Prisma.MembershipWhereUniqueInput;
};
export type MembershipUpdateOneWithoutPatientsNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutPatientsInput, Prisma.MembershipUncheckedCreateWithoutPatientsInput>;
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutPatientsInput;
    upsert?: Prisma.MembershipUpsertWithoutPatientsInput;
    disconnect?: Prisma.MembershipWhereInput | boolean;
    delete?: Prisma.MembershipWhereInput | boolean;
    connect?: Prisma.MembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipUpdateToOneWithWhereWithoutPatientsInput, Prisma.MembershipUpdateWithoutPatientsInput>, Prisma.MembershipUncheckedUpdateWithoutPatientsInput>;
};
export type MembershipCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput> | Prisma.MembershipCreateWithoutTenantInput[] | Prisma.MembershipUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutTenantInput | Prisma.MembershipCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MembershipCreateManyTenantInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput> | Prisma.MembershipCreateWithoutTenantInput[] | Prisma.MembershipUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutTenantInput | Prisma.MembershipCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MembershipCreateManyTenantInputEnvelope;
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
};
export type MembershipUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput> | Prisma.MembershipCreateWithoutTenantInput[] | Prisma.MembershipUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutTenantInput | Prisma.MembershipCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutTenantInput | Prisma.MembershipUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MembershipCreateManyTenantInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutTenantInput | Prisma.MembershipUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutTenantInput | Prisma.MembershipUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput> | Prisma.MembershipCreateWithoutTenantInput[] | Prisma.MembershipUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipCreateOrConnectWithoutTenantInput | Prisma.MembershipCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MembershipUpsertWithWhereUniqueWithoutTenantInput | Prisma.MembershipUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MembershipCreateManyTenantInputEnvelope;
    set?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    disconnect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    delete?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    connect?: Prisma.MembershipWhereUniqueInput | Prisma.MembershipWhereUniqueInput[];
    update?: Prisma.MembershipUpdateWithWhereUniqueWithoutTenantInput | Prisma.MembershipUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MembershipUpdateManyWithWhereWithoutTenantInput | Prisma.MembershipUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
};
export type MembershipCreateWithoutRolesInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutRolesInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutRolesInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutRolesInput, Prisma.MembershipUncheckedCreateWithoutRolesInput>;
};
export type MembershipUpsertWithoutRolesInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutRolesInput, Prisma.MembershipUncheckedUpdateWithoutRolesInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutRolesInput, Prisma.MembershipUncheckedCreateWithoutRolesInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutRolesInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutRolesInput, Prisma.MembershipUncheckedUpdateWithoutRolesInput>;
};
export type MembershipUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateWithoutInviteInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutInviteInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutInviteInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutInviteInput, Prisma.MembershipUncheckedCreateWithoutInviteInput>;
};
export type MembershipUpsertWithoutInviteInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutInviteInput, Prisma.MembershipUncheckedUpdateWithoutInviteInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutInviteInput, Prisma.MembershipUncheckedCreateWithoutInviteInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutInviteInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutInviteInput, Prisma.MembershipUncheckedUpdateWithoutInviteInput>;
};
export type MembershipUpdateWithoutInviteInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutInviteInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateWithoutUserInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutUserInput = {
    id?: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutUserInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput>;
};
export type MembershipCreateManyUserInputEnvelope = {
    data: Prisma.MembershipCreateManyUserInput | Prisma.MembershipCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type MembershipUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.MembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutUserInput, Prisma.MembershipUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutUserInput, Prisma.MembershipUncheckedCreateWithoutUserInput>;
};
export type MembershipUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.MembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutUserInput, Prisma.MembershipUncheckedUpdateWithoutUserInput>;
};
export type MembershipUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.MembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateManyMutationInput, Prisma.MembershipUncheckedUpdateManyWithoutUserInput>;
};
export type MembershipScalarWhereInput = {
    AND?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
    OR?: Prisma.MembershipScalarWhereInput[];
    NOT?: Prisma.MembershipScalarWhereInput | Prisma.MembershipScalarWhereInput[];
    id?: Prisma.StringFilter<"Membership"> | string;
    userId?: Prisma.StringFilter<"Membership"> | string;
    tenantId?: Prisma.StringFilter<"Membership"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"Membership"> | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFilter<"Membership"> | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"Membership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Membership"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Membership"> | Date | string | null;
};
export type MembershipCreateWithoutSessionsInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutSessionsInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutSessionsInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutSessionsInput, Prisma.MembershipUncheckedCreateWithoutSessionsInput>;
};
export type MembershipUpsertWithoutSessionsInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutSessionsInput, Prisma.MembershipUncheckedUpdateWithoutSessionsInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutSessionsInput, Prisma.MembershipUncheckedCreateWithoutSessionsInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutSessionsInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutSessionsInput, Prisma.MembershipUncheckedUpdateWithoutSessionsInput>;
};
export type MembershipUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateWithoutPrimaryDepartmentInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutPrimaryDepartmentInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput>;
};
export type MembershipCreateManyPrimaryDepartmentInputEnvelope = {
    data: Prisma.MembershipCreateManyPrimaryDepartmentInput | Prisma.MembershipCreateManyPrimaryDepartmentInput[];
    skipDuplicates?: boolean;
};
export type MembershipUpsertWithWhereUniqueWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedUpdateWithoutPrimaryDepartmentInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedCreateWithoutPrimaryDepartmentInput>;
};
export type MembershipUpdateWithWhereUniqueWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutPrimaryDepartmentInput, Prisma.MembershipUncheckedUpdateWithoutPrimaryDepartmentInput>;
};
export type MembershipUpdateManyWithWhereWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateManyMutationInput, Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentInput>;
};
export type MembershipCreateWithoutCreatedLocationInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutCreatedLocationInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutCreatedLocationInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutCreatedLocationInput, Prisma.MembershipUncheckedCreateWithoutCreatedLocationInput>;
};
export type MembershipCreateWithoutPrimaryLocationInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutPrimaryLocationInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutPrimaryLocationInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput>;
};
export type MembershipCreateManyPrimaryLocationInputEnvelope = {
    data: Prisma.MembershipCreateManyPrimaryLocationInput | Prisma.MembershipCreateManyPrimaryLocationInput[];
    skipDuplicates?: boolean;
};
export type MembershipUpsertWithoutCreatedLocationInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutCreatedLocationInput, Prisma.MembershipUncheckedUpdateWithoutCreatedLocationInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutCreatedLocationInput, Prisma.MembershipUncheckedCreateWithoutCreatedLocationInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutCreatedLocationInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutCreatedLocationInput, Prisma.MembershipUncheckedUpdateWithoutCreatedLocationInput>;
};
export type MembershipUpdateWithoutCreatedLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutCreatedLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUpsertWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.MembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedUpdateWithoutPrimaryLocationInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedCreateWithoutPrimaryLocationInput>;
};
export type MembershipUpdateWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.MembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutPrimaryLocationInput, Prisma.MembershipUncheckedUpdateWithoutPrimaryLocationInput>;
};
export type MembershipUpdateManyWithWhereWithoutPrimaryLocationInput = {
    where: Prisma.MembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateManyMutationInput, Prisma.MembershipUncheckedUpdateManyWithoutPrimaryLocationInput>;
};
export type MembershipCreateWithoutStaffProfileInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutStaffProfileInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutStaffProfileInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutStaffProfileInput, Prisma.MembershipUncheckedCreateWithoutStaffProfileInput>;
};
export type MembershipUpsertWithoutStaffProfileInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutStaffProfileInput, Prisma.MembershipUncheckedUpdateWithoutStaffProfileInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutStaffProfileInput, Prisma.MembershipUncheckedCreateWithoutStaffProfileInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutStaffProfileInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutStaffProfileInput, Prisma.MembershipUncheckedUpdateWithoutStaffProfileInput>;
};
export type MembershipUpdateWithoutStaffProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutStaffProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateWithoutPatientsInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutPatientsInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutPatientsInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPatientsInput, Prisma.MembershipUncheckedCreateWithoutPatientsInput>;
};
export type MembershipUpsertWithoutPatientsInput = {
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutPatientsInput, Prisma.MembershipUncheckedUpdateWithoutPatientsInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutPatientsInput, Prisma.MembershipUncheckedCreateWithoutPatientsInput>;
    where?: Prisma.MembershipWhereInput;
};
export type MembershipUpdateToOneWithWhereWithoutPatientsInput = {
    where?: Prisma.MembershipWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutPatientsInput, Prisma.MembershipUncheckedUpdateWithoutPatientsInput>;
};
export type MembershipUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutPatientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipCreateWithoutTenantInput = {
    id?: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationCreateNestedManyWithoutMemberCreatedByInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    patients?: Prisma.PatientCreateNestedManyWithoutRegisteredByMembershipInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryMembershipsInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryMembershipsInput;
    roles?: Prisma.MembershipRoleCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileCreateNestedOneWithoutMembershipInput;
};
export type MembershipUncheckedCreateWithoutTenantInput = {
    id?: string;
    userId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    createdLocation?: Prisma.LocationUncheckedCreateNestedManyWithoutMemberCreatedByInput;
    patients?: Prisma.PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput;
    roles?: Prisma.MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutMembershipInput;
    invite?: Prisma.MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput;
    staffProfile?: Prisma.StaffProfileUncheckedCreateNestedOneWithoutMembershipInput;
};
export type MembershipCreateOrConnectWithoutTenantInput = {
    where: Prisma.MembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput>;
};
export type MembershipCreateManyTenantInputEnvelope = {
    data: Prisma.MembershipCreateManyTenantInput | Prisma.MembershipCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type MembershipUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipUpdateWithoutTenantInput, Prisma.MembershipUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.MembershipCreateWithoutTenantInput, Prisma.MembershipUncheckedCreateWithoutTenantInput>;
};
export type MembershipUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipUpdateWithoutTenantInput, Prisma.MembershipUncheckedUpdateWithoutTenantInput>;
};
export type MembershipUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.MembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipUpdateManyMutationInput, Prisma.MembershipUncheckedUpdateManyWithoutTenantInput>;
};
export type MembershipCreateManyUserInput = {
    id?: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipCreateManyPrimaryDepartmentInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipUpdateWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateManyWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipCreateManyPrimaryLocationInput = {
    id?: string;
    userId: string;
    tenantId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateManyWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipCreateManyTenantInput = {
    id?: string;
    userId: string;
    type?: $Enums.MembershipType;
    status?: $Enums.MembershipStatus;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUpdateManyWithoutMemberCreatedByNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    patients?: Prisma.PatientUpdateManyWithoutRegisteredByMembershipNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryMembershipsNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput;
    roles?: Prisma.MembershipRoleUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdLocation?: Prisma.LocationUncheckedUpdateManyWithoutMemberCreatedByNestedInput;
    patients?: Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput;
    roles?: Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutMembershipNestedInput;
    invite?: Prisma.MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput;
    staffProfile?: Prisma.StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput;
};
export type MembershipUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type MembershipCountOutputType
 */
export type MembershipCountOutputType = {
    createdLocation: number;
    patients: number;
    roles: number;
    sessions: number;
};
export type MembershipCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdLocation?: boolean | MembershipCountOutputTypeCountCreatedLocationArgs;
    patients?: boolean | MembershipCountOutputTypeCountPatientsArgs;
    roles?: boolean | MembershipCountOutputTypeCountRolesArgs;
    sessions?: boolean | MembershipCountOutputTypeCountSessionsArgs;
};
/**
 * MembershipCountOutputType without action
 */
export type MembershipCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipCountOutputType
     */
    select?: Prisma.MembershipCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MembershipCountOutputType without action
 */
export type MembershipCountOutputTypeCountCreatedLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LocationWhereInput;
};
/**
 * MembershipCountOutputType without action
 */
export type MembershipCountOutputTypeCountPatientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientWhereInput;
};
/**
 * MembershipCountOutputType without action
 */
export type MembershipCountOutputTypeCountRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipRoleWhereInput;
};
/**
 * MembershipCountOutputType without action
 */
export type MembershipCountOutputTypeCountSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionWhereInput;
};
export type MembershipSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    tenantId?: boolean;
    type?: boolean;
    status?: boolean;
    primaryLocationId?: boolean;
    primaryDepartmentId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    createdLocation?: boolean | Prisma.Membership$createdLocationArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patients?: boolean | Prisma.Membership$patientsArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.Membership$primaryLocationArgs<ExtArgs>;
    primaryDepartment?: boolean | Prisma.Membership$primaryDepartmentArgs<ExtArgs>;
    roles?: boolean | Prisma.Membership$rolesArgs<ExtArgs>;
    sessions?: boolean | Prisma.Membership$sessionsArgs<ExtArgs>;
    invite?: boolean | Prisma.Membership$inviteArgs<ExtArgs>;
    staffProfile?: boolean | Prisma.Membership$staffProfileArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["membership"]>;
export type MembershipSelectScalar = {
    id?: boolean;
    userId?: boolean;
    tenantId?: boolean;
    type?: boolean;
    status?: boolean;
    primaryLocationId?: boolean;
    primaryDepartmentId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type MembershipOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "tenantId" | "type" | "status" | "primaryLocationId" | "primaryDepartmentId" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["membership"]>;
export type MembershipInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdLocation?: boolean | Prisma.Membership$createdLocationArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patients?: boolean | Prisma.Membership$patientsArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.Membership$primaryLocationArgs<ExtArgs>;
    primaryDepartment?: boolean | Prisma.Membership$primaryDepartmentArgs<ExtArgs>;
    roles?: boolean | Prisma.Membership$rolesArgs<ExtArgs>;
    sessions?: boolean | Prisma.Membership$sessionsArgs<ExtArgs>;
    invite?: boolean | Prisma.Membership$inviteArgs<ExtArgs>;
    staffProfile?: boolean | Prisma.Membership$staffProfileArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $MembershipPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Membership";
    objects: {
        createdLocation: Prisma.$LocationPayload<ExtArgs>[];
        user: Prisma.$UserPayload<ExtArgs>;
        tenant: Prisma.$TenantPayload<ExtArgs>;
        patients: Prisma.$PatientPayload<ExtArgs>[];
        primaryLocation: Prisma.$LocationPayload<ExtArgs> | null;
        primaryDepartment: Prisma.$DepartmentPayload<ExtArgs> | null;
        roles: Prisma.$MembershipRolePayload<ExtArgs>[];
        sessions: Prisma.$SessionPayload<ExtArgs>[];
        invite: Prisma.$MembershipInvitePayload<ExtArgs> | null;
        staffProfile: Prisma.$StaffProfilePayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        tenantId: string;
        type: $Enums.MembershipType;
        status: $Enums.MembershipStatus;
        primaryLocationId: string | null;
        primaryDepartmentId: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["membership"]>;
    composites: {};
};
export type MembershipGetPayload<S extends boolean | null | undefined | MembershipDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MembershipPayload, S>;
export type MembershipCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MembershipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MembershipCountAggregateInputType | true;
};
export interface MembershipDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Membership'];
        meta: {
            name: 'Membership';
        };
    };
    /**
     * Find zero or one Membership that matches the filter.
     * @param {MembershipFindUniqueArgs} args - Arguments to find a Membership
     * @example
     * // Get one Membership
     * const membership = await prisma.membership.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MembershipFindUniqueArgs>(args: Prisma.SelectSubset<T, MembershipFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Membership that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MembershipFindUniqueOrThrowArgs} args - Arguments to find a Membership
     * @example
     * // Get one Membership
     * const membership = await prisma.membership.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MembershipFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MembershipFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Membership that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipFindFirstArgs} args - Arguments to find a Membership
     * @example
     * // Get one Membership
     * const membership = await prisma.membership.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MembershipFindFirstArgs>(args?: Prisma.SelectSubset<T, MembershipFindFirstArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Membership that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipFindFirstOrThrowArgs} args - Arguments to find a Membership
     * @example
     * // Get one Membership
     * const membership = await prisma.membership.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MembershipFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MembershipFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Memberships that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Memberships
     * const memberships = await prisma.membership.findMany()
     *
     * // Get first 10 Memberships
     * const memberships = await prisma.membership.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const membershipWithIdOnly = await prisma.membership.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MembershipFindManyArgs>(args?: Prisma.SelectSubset<T, MembershipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Membership.
     * @param {MembershipCreateArgs} args - Arguments to create a Membership.
     * @example
     * // Create one Membership
     * const Membership = await prisma.membership.create({
     *   data: {
     *     // ... data to create a Membership
     *   }
     * })
     *
     */
    create<T extends MembershipCreateArgs>(args: Prisma.SelectSubset<T, MembershipCreateArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Memberships.
     * @param {MembershipCreateManyArgs} args - Arguments to create many Memberships.
     * @example
     * // Create many Memberships
     * const membership = await prisma.membership.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MembershipCreateManyArgs>(args?: Prisma.SelectSubset<T, MembershipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Membership.
     * @param {MembershipDeleteArgs} args - Arguments to delete one Membership.
     * @example
     * // Delete one Membership
     * const Membership = await prisma.membership.delete({
     *   where: {
     *     // ... filter to delete one Membership
     *   }
     * })
     *
     */
    delete<T extends MembershipDeleteArgs>(args: Prisma.SelectSubset<T, MembershipDeleteArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Membership.
     * @param {MembershipUpdateArgs} args - Arguments to update one Membership.
     * @example
     * // Update one Membership
     * const membership = await prisma.membership.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MembershipUpdateArgs>(args: Prisma.SelectSubset<T, MembershipUpdateArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Memberships.
     * @param {MembershipDeleteManyArgs} args - Arguments to filter Memberships to delete.
     * @example
     * // Delete a few Memberships
     * const { count } = await prisma.membership.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MembershipDeleteManyArgs>(args?: Prisma.SelectSubset<T, MembershipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Memberships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Memberships
     * const membership = await prisma.membership.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MembershipUpdateManyArgs>(args: Prisma.SelectSubset<T, MembershipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Membership.
     * @param {MembershipUpsertArgs} args - Arguments to update or create a Membership.
     * @example
     * // Update or create a Membership
     * const membership = await prisma.membership.upsert({
     *   create: {
     *     // ... data to create a Membership
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Membership we want to update
     *   }
     * })
     */
    upsert<T extends MembershipUpsertArgs>(args: Prisma.SelectSubset<T, MembershipUpsertArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Memberships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipCountArgs} args - Arguments to filter Memberships to count.
     * @example
     * // Count the number of Memberships
     * const count = await prisma.membership.count({
     *   where: {
     *     // ... the filter for the Memberships we want to count
     *   }
     * })
    **/
    count<T extends MembershipCountArgs>(args?: Prisma.Subset<T, MembershipCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MembershipCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Membership.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MembershipAggregateArgs>(args: Prisma.Subset<T, MembershipAggregateArgs>): Prisma.PrismaPromise<GetMembershipAggregateType<T>>;
    /**
     * Group by Membership.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MembershipGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MembershipGroupByArgs['orderBy'];
    } : {
        orderBy?: MembershipGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MembershipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Membership model
     */
    readonly fields: MembershipFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Membership.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MembershipClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    createdLocation<T extends Prisma.Membership$createdLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$createdLocationArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patients<T extends Prisma.Membership$patientsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$patientsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryLocation<T extends Prisma.Membership$primaryLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$primaryLocationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    primaryDepartment<T extends Prisma.Membership$primaryDepartmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$primaryDepartmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    roles<T extends Prisma.Membership$rolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$rolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    sessions<T extends Prisma.Membership$sessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invite<T extends Prisma.Membership$inviteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$inviteArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    staffProfile<T extends Prisma.Membership$staffProfileArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Membership$staffProfileArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Membership model
 */
export interface MembershipFieldRefs {
    readonly id: Prisma.FieldRef<"Membership", 'String'>;
    readonly userId: Prisma.FieldRef<"Membership", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Membership", 'String'>;
    readonly type: Prisma.FieldRef<"Membership", 'MembershipType'>;
    readonly status: Prisma.FieldRef<"Membership", 'MembershipStatus'>;
    readonly primaryLocationId: Prisma.FieldRef<"Membership", 'String'>;
    readonly primaryDepartmentId: Prisma.FieldRef<"Membership", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Membership", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Membership", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Membership", 'DateTime'>;
}
/**
 * Membership findUnique
 */
export type MembershipFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Membership to fetch.
     */
    where: Prisma.MembershipWhereUniqueInput;
};
/**
 * Membership findUniqueOrThrow
 */
export type MembershipFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Membership to fetch.
     */
    where: Prisma.MembershipWhereUniqueInput;
};
/**
 * Membership findFirst
 */
export type MembershipFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Membership to fetch.
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Memberships to fetch.
     */
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Memberships.
     */
    cursor?: Prisma.MembershipWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Memberships from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Memberships.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Memberships.
     */
    distinct?: Prisma.MembershipScalarFieldEnum | Prisma.MembershipScalarFieldEnum[];
};
/**
 * Membership findFirstOrThrow
 */
export type MembershipFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Membership to fetch.
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Memberships to fetch.
     */
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Memberships.
     */
    cursor?: Prisma.MembershipWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Memberships from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Memberships.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Memberships.
     */
    distinct?: Prisma.MembershipScalarFieldEnum | Prisma.MembershipScalarFieldEnum[];
};
/**
 * Membership findMany
 */
export type MembershipFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Memberships to fetch.
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Memberships to fetch.
     */
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Memberships.
     */
    cursor?: Prisma.MembershipWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Memberships from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Memberships.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Memberships.
     */
    distinct?: Prisma.MembershipScalarFieldEnum | Prisma.MembershipScalarFieldEnum[];
};
/**
 * Membership create
 */
export type MembershipCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Membership.
     */
    data: Prisma.XOR<Prisma.MembershipCreateInput, Prisma.MembershipUncheckedCreateInput>;
};
/**
 * Membership createMany
 */
export type MembershipCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Memberships.
     */
    data: Prisma.MembershipCreateManyInput | Prisma.MembershipCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Membership update
 */
export type MembershipUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Membership.
     */
    data: Prisma.XOR<Prisma.MembershipUpdateInput, Prisma.MembershipUncheckedUpdateInput>;
    /**
     * Choose, which Membership to update.
     */
    where: Prisma.MembershipWhereUniqueInput;
};
/**
 * Membership updateMany
 */
export type MembershipUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Memberships.
     */
    data: Prisma.XOR<Prisma.MembershipUpdateManyMutationInput, Prisma.MembershipUncheckedUpdateManyInput>;
    /**
     * Filter which Memberships to update
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * Limit how many Memberships to update.
     */
    limit?: number;
};
/**
 * Membership upsert
 */
export type MembershipUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Membership to update in case it exists.
     */
    where: Prisma.MembershipWhereUniqueInput;
    /**
     * In case the Membership found by the `where` argument doesn't exist, create a new Membership with this data.
     */
    create: Prisma.XOR<Prisma.MembershipCreateInput, Prisma.MembershipUncheckedCreateInput>;
    /**
     * In case the Membership was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MembershipUpdateInput, Prisma.MembershipUncheckedUpdateInput>;
};
/**
 * Membership delete
 */
export type MembershipDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Membership to delete.
     */
    where: Prisma.MembershipWhereUniqueInput;
};
/**
 * Membership deleteMany
 */
export type MembershipDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Memberships to delete
     */
    where?: Prisma.MembershipWhereInput;
    /**
     * Limit how many Memberships to delete.
     */
    limit?: number;
};
/**
 * Membership.createdLocation
 */
export type Membership$createdLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Membership.patients
 */
export type Membership$patientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Membership.primaryLocation
 */
export type Membership$primaryLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Membership.primaryDepartment
 */
export type Membership$primaryDepartmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Membership.roles
 */
export type Membership$rolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Membership.sessions
 */
export type Membership$sessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Membership.invite
 */
export type Membership$inviteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Membership.staffProfile
 */
export type Membership$staffProfileArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Membership without action
 */
export type MembershipDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Membership.d.ts.map