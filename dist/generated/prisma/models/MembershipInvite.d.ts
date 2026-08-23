import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MembershipInvite
 *
 */
export type MembershipInviteModel = runtime.Types.Result.DefaultSelection<Prisma.$MembershipInvitePayload>;
export type AggregateMembershipInvite = {
    _count: MembershipInviteCountAggregateOutputType | null;
    _min: MembershipInviteMinAggregateOutputType | null;
    _max: MembershipInviteMaxAggregateOutputType | null;
};
export type MembershipInviteMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    email: string | null;
    membershipId: string | null;
    firstName: string | null;
    lastName: string | null;
    type: $Enums.MembershipType | null;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    status: $Enums.InviteStatus | null;
    tokenHash: string | null;
    invitedById: string | null;
    acceptedAt: Date | null;
    acceptedById: string | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type MembershipInviteMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    email: string | null;
    membershipId: string | null;
    firstName: string | null;
    lastName: string | null;
    type: $Enums.MembershipType | null;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    status: $Enums.InviteStatus | null;
    tokenHash: string | null;
    invitedById: string | null;
    acceptedAt: Date | null;
    acceptedById: string | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type MembershipInviteCountAggregateOutputType = {
    id: number;
    tenantId: number;
    email: number;
    membershipId: number;
    firstName: number;
    lastName: number;
    type: number;
    primaryLocationId: number;
    primaryDepartmentId: number;
    status: number;
    tokenHash: number;
    invitedById: number;
    acceptedAt: number;
    acceptedById: number;
    expiresAt: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type MembershipInviteMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    email?: true;
    membershipId?: true;
    firstName?: true;
    lastName?: true;
    type?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    status?: true;
    tokenHash?: true;
    invitedById?: true;
    acceptedAt?: true;
    acceptedById?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type MembershipInviteMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    email?: true;
    membershipId?: true;
    firstName?: true;
    lastName?: true;
    type?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    status?: true;
    tokenHash?: true;
    invitedById?: true;
    acceptedAt?: true;
    acceptedById?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type MembershipInviteCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    email?: true;
    membershipId?: true;
    firstName?: true;
    lastName?: true;
    type?: true;
    primaryLocationId?: true;
    primaryDepartmentId?: true;
    status?: true;
    tokenHash?: true;
    invitedById?: true;
    acceptedAt?: true;
    acceptedById?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type MembershipInviteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipInvite to aggregate.
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInvites to fetch.
     */
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInvites from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInvites.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MembershipInvites
    **/
    _count?: true | MembershipInviteCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MembershipInviteMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MembershipInviteMaxAggregateInputType;
};
export type GetMembershipInviteAggregateType<T extends MembershipInviteAggregateArgs> = {
    [P in keyof T & keyof AggregateMembershipInvite]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMembershipInvite[P]> : Prisma.GetScalarType<T[P], AggregateMembershipInvite[P]>;
};
export type MembershipInviteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
    orderBy?: Prisma.MembershipInviteOrderByWithAggregationInput | Prisma.MembershipInviteOrderByWithAggregationInput[];
    by: Prisma.MembershipInviteScalarFieldEnum[] | Prisma.MembershipInviteScalarFieldEnum;
    having?: Prisma.MembershipInviteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MembershipInviteCountAggregateInputType | true;
    _min?: MembershipInviteMinAggregateInputType;
    _max?: MembershipInviteMaxAggregateInputType;
};
export type MembershipInviteGroupByOutputType = {
    id: string;
    tenantId: string;
    email: string;
    membershipId: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId: string | null;
    primaryDepartmentId: string | null;
    status: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt: Date | null;
    acceptedById: string | null;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: MembershipInviteCountAggregateOutputType | null;
    _min: MembershipInviteMinAggregateOutputType | null;
    _max: MembershipInviteMaxAggregateOutputType | null;
};
export type GetMembershipInviteGroupByPayload<T extends MembershipInviteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MembershipInviteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MembershipInviteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MembershipInviteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MembershipInviteGroupByOutputType[P]>;
}>>;
export type MembershipInviteWhereInput = {
    AND?: Prisma.MembershipInviteWhereInput | Prisma.MembershipInviteWhereInput[];
    OR?: Prisma.MembershipInviteWhereInput[];
    NOT?: Prisma.MembershipInviteWhereInput | Prisma.MembershipInviteWhereInput[];
    id?: Prisma.StringFilter<"MembershipInvite"> | string;
    tenantId?: Prisma.StringFilter<"MembershipInvite"> | string;
    email?: Prisma.StringFilter<"MembershipInvite"> | string;
    membershipId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    firstName?: Prisma.StringFilter<"MembershipInvite"> | string;
    lastName?: Prisma.StringFilter<"MembershipInvite"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"MembershipInvite"> | $Enums.MembershipType;
    primaryLocationId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    status?: Prisma.EnumInviteStatusFilter<"MembershipInvite"> | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFilter<"MembershipInvite"> | string;
    invitedById?: Prisma.StringFilter<"MembershipInvite"> | string;
    acceptedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
    acceptedById?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    expiresAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    membership?: Prisma.XOR<Prisma.MembershipNullableScalarRelationFilter, Prisma.MembershipWhereInput> | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    primaryDepartment?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    roles?: Prisma.MembershipInviteRoleListRelationFilter;
    invitedBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    acceptedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type MembershipInviteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    invitedById?: Prisma.SortOrder;
    acceptedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    acceptedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    membership?: Prisma.MembershipOrderByWithRelationInput;
    primaryLocation?: Prisma.LocationOrderByWithRelationInput;
    primaryDepartment?: Prisma.DepartmentOrderByWithRelationInput;
    roles?: Prisma.MembershipInviteRoleOrderByRelationAggregateInput;
    invitedBy?: Prisma.UserOrderByWithRelationInput;
    acceptedBy?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.MembershipInviteOrderByRelevanceInput;
};
export type MembershipInviteWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    membershipId?: string;
    tokenHash?: string;
    tenantId_email_status?: Prisma.MembershipInviteTenantIdEmailStatusCompoundUniqueInput;
    AND?: Prisma.MembershipInviteWhereInput | Prisma.MembershipInviteWhereInput[];
    OR?: Prisma.MembershipInviteWhereInput[];
    NOT?: Prisma.MembershipInviteWhereInput | Prisma.MembershipInviteWhereInput[];
    tenantId?: Prisma.StringFilter<"MembershipInvite"> | string;
    email?: Prisma.StringFilter<"MembershipInvite"> | string;
    firstName?: Prisma.StringFilter<"MembershipInvite"> | string;
    lastName?: Prisma.StringFilter<"MembershipInvite"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"MembershipInvite"> | $Enums.MembershipType;
    primaryLocationId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    status?: Prisma.EnumInviteStatusFilter<"MembershipInvite"> | $Enums.InviteStatus;
    invitedById?: Prisma.StringFilter<"MembershipInvite"> | string;
    acceptedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
    acceptedById?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    expiresAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    membership?: Prisma.XOR<Prisma.MembershipNullableScalarRelationFilter, Prisma.MembershipWhereInput> | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    primaryDepartment?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    roles?: Prisma.MembershipInviteRoleListRelationFilter;
    invitedBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    acceptedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "membershipId" | "tokenHash" | "tenantId_email_status">;
export type MembershipInviteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    invitedById?: Prisma.SortOrder;
    acceptedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    acceptedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MembershipInviteCountOrderByAggregateInput;
    _max?: Prisma.MembershipInviteMaxOrderByAggregateInput;
    _min?: Prisma.MembershipInviteMinOrderByAggregateInput;
};
export type MembershipInviteScalarWhereWithAggregatesInput = {
    AND?: Prisma.MembershipInviteScalarWhereWithAggregatesInput | Prisma.MembershipInviteScalarWhereWithAggregatesInput[];
    OR?: Prisma.MembershipInviteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MembershipInviteScalarWhereWithAggregatesInput | Prisma.MembershipInviteScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    email?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    membershipId?: Prisma.StringNullableWithAggregatesFilter<"MembershipInvite"> | string | null;
    firstName?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    lastName?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    type?: Prisma.EnumMembershipTypeWithAggregatesFilter<"MembershipInvite"> | $Enums.MembershipType;
    primaryLocationId?: Prisma.StringNullableWithAggregatesFilter<"MembershipInvite"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableWithAggregatesFilter<"MembershipInvite"> | string | null;
    status?: Prisma.EnumInviteStatusWithAggregatesFilter<"MembershipInvite"> | $Enums.InviteStatus;
    tokenHash?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    invitedById?: Prisma.StringWithAggregatesFilter<"MembershipInvite"> | string;
    acceptedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MembershipInvite"> | Date | string | null;
    acceptedById?: Prisma.StringNullableWithAggregatesFilter<"MembershipInvite"> | string | null;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipInvite"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipInvite"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipInvite"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MembershipInvite"> | Date | string | null;
};
export type MembershipInviteCreateInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteCreateManyInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteNullableScalarRelationFilter = {
    is?: Prisma.MembershipInviteWhereInput | null;
    isNot?: Prisma.MembershipInviteWhereInput | null;
};
export type MembershipInviteOrderByRelevanceInput = {
    fields: Prisma.MembershipInviteOrderByRelevanceFieldEnum | Prisma.MembershipInviteOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MembershipInviteTenantIdEmailStatusCompoundUniqueInput = {
    tenantId: string;
    email: string;
    status: $Enums.InviteStatus;
};
export type MembershipInviteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    invitedById?: Prisma.SortOrder;
    acceptedAt?: Prisma.SortOrder;
    acceptedById?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipInviteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    invitedById?: Prisma.SortOrder;
    acceptedAt?: Prisma.SortOrder;
    acceptedById?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipInviteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    primaryDepartmentId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    invitedById?: Prisma.SortOrder;
    acceptedAt?: Prisma.SortOrder;
    acceptedById?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type MembershipInviteScalarRelationFilter = {
    is?: Prisma.MembershipInviteWhereInput;
    isNot?: Prisma.MembershipInviteWhereInput;
};
export type MembershipInviteListRelationFilter = {
    every?: Prisma.MembershipInviteWhereInput;
    some?: Prisma.MembershipInviteWhereInput;
    none?: Prisma.MembershipInviteWhereInput;
};
export type MembershipInviteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MembershipInviteCreateNestedOneWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutMembershipInput;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
};
export type MembershipInviteUncheckedCreateNestedOneWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutMembershipInput;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
};
export type MembershipInviteUpdateOneWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutMembershipInput;
    upsert?: Prisma.MembershipInviteUpsertWithoutMembershipInput;
    disconnect?: Prisma.MembershipInviteWhereInput | boolean;
    delete?: Prisma.MembershipInviteWhereInput | boolean;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipInviteUpdateToOneWithWhereWithoutMembershipInput, Prisma.MembershipInviteUpdateWithoutMembershipInput>, Prisma.MembershipInviteUncheckedUpdateWithoutMembershipInput>;
};
export type MembershipInviteUncheckedUpdateOneWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutMembershipInput;
    upsert?: Prisma.MembershipInviteUpsertWithoutMembershipInput;
    disconnect?: Prisma.MembershipInviteWhereInput | boolean;
    delete?: Prisma.MembershipInviteWhereInput | boolean;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipInviteUpdateToOneWithWhereWithoutMembershipInput, Prisma.MembershipInviteUpdateWithoutMembershipInput>, Prisma.MembershipInviteUncheckedUpdateWithoutMembershipInput>;
};
export type EnumInviteStatusFieldUpdateOperationsInput = {
    set?: $Enums.InviteStatus;
};
export type MembershipInviteCreateNestedOneWithoutRolesInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutRolesInput, Prisma.MembershipInviteUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutRolesInput;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
};
export type MembershipInviteUpdateOneRequiredWithoutRolesNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutRolesInput, Prisma.MembershipInviteUncheckedCreateWithoutRolesInput>;
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutRolesInput;
    upsert?: Prisma.MembershipInviteUpsertWithoutRolesInput;
    connect?: Prisma.MembershipInviteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipInviteUpdateToOneWithWhereWithoutRolesInput, Prisma.MembershipInviteUpdateWithoutRolesInput>, Prisma.MembershipInviteUncheckedUpdateWithoutRolesInput>;
};
export type MembershipInviteCreateNestedManyWithoutInvitedByInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput> | Prisma.MembershipInviteCreateWithoutInvitedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput | Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyInvitedByInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteCreateNestedManyWithoutAcceptedByInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput> | Prisma.MembershipInviteCreateWithoutAcceptedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput | Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyAcceptedByInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput> | Prisma.MembershipInviteCreateWithoutInvitedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput | Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyInvitedByInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput> | Prisma.MembershipInviteCreateWithoutAcceptedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput | Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyAcceptedByInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUpdateManyWithoutInvitedByNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput> | Prisma.MembershipInviteCreateWithoutInvitedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput | Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutInvitedByInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutInvitedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyInvitedByInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutInvitedByInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutInvitedByInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutInvitedByInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutInvitedByInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUpdateManyWithoutAcceptedByNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput> | Prisma.MembershipInviteCreateWithoutAcceptedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput | Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutAcceptedByInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutAcceptedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyAcceptedByInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutAcceptedByInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutAcceptedByInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutAcceptedByInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutAcceptedByInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput> | Prisma.MembershipInviteCreateWithoutInvitedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput | Prisma.MembershipInviteCreateOrConnectWithoutInvitedByInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutInvitedByInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutInvitedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyInvitedByInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutInvitedByInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutInvitedByInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutInvitedByInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutInvitedByInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput> | Prisma.MembershipInviteCreateWithoutAcceptedByInput[] | Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput | Prisma.MembershipInviteCreateOrConnectWithoutAcceptedByInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutAcceptedByInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutAcceptedByInput[];
    createMany?: Prisma.MembershipInviteCreateManyAcceptedByInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutAcceptedByInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutAcceptedByInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutAcceptedByInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutAcceptedByInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryDepartmentInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryDepartmentInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryDepartmentInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryDepartmentInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryDepartmentInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput> | Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryDepartmentInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryDepartmentInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryDepartmentInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryDepartmentInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryDepartmentInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipInviteCreateWithoutPrimaryLocationInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUncheckedCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipInviteCreateWithoutPrimaryLocationInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipInviteCreateWithoutPrimaryLocationInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput> | Prisma.MembershipInviteCreateWithoutPrimaryLocationInput[] | Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput | Prisma.MembershipInviteCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.MembershipInviteCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput> | Prisma.MembershipInviteCreateWithoutTenantInput[] | Prisma.MembershipInviteUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutTenantInput | Prisma.MembershipInviteCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MembershipInviteCreateManyTenantInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput> | Prisma.MembershipInviteCreateWithoutTenantInput[] | Prisma.MembershipInviteUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutTenantInput | Prisma.MembershipInviteCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MembershipInviteCreateManyTenantInputEnvelope;
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
};
export type MembershipInviteUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput> | Prisma.MembershipInviteCreateWithoutTenantInput[] | Prisma.MembershipInviteUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutTenantInput | Prisma.MembershipInviteCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutTenantInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MembershipInviteCreateManyTenantInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutTenantInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutTenantInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput> | Prisma.MembershipInviteCreateWithoutTenantInput[] | Prisma.MembershipInviteUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MembershipInviteCreateOrConnectWithoutTenantInput | Prisma.MembershipInviteCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MembershipInviteUpsertWithWhereUniqueWithoutTenantInput | Prisma.MembershipInviteUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MembershipInviteCreateManyTenantInputEnvelope;
    set?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    delete?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    connect?: Prisma.MembershipInviteWhereUniqueInput | Prisma.MembershipInviteWhereUniqueInput[];
    update?: Prisma.MembershipInviteUpdateWithWhereUniqueWithoutTenantInput | Prisma.MembershipInviteUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MembershipInviteUpdateManyWithWhereWithoutTenantInput | Prisma.MembershipInviteUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
};
export type MembershipInviteCreateWithoutMembershipInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutMembershipInput = {
    id?: string;
    tenantId: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutMembershipInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
};
export type MembershipInviteUpsertWithoutMembershipInput = {
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutMembershipInput, Prisma.MembershipInviteUncheckedUpdateWithoutMembershipInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutMembershipInput, Prisma.MembershipInviteUncheckedCreateWithoutMembershipInput>;
    where?: Prisma.MembershipInviteWhereInput;
};
export type MembershipInviteUpdateToOneWithWhereWithoutMembershipInput = {
    where?: Prisma.MembershipInviteWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutMembershipInput, Prisma.MembershipInviteUncheckedUpdateWithoutMembershipInput>;
};
export type MembershipInviteUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteCreateWithoutRolesInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutRolesInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteCreateOrConnectWithoutRolesInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutRolesInput, Prisma.MembershipInviteUncheckedCreateWithoutRolesInput>;
};
export type MembershipInviteUpsertWithoutRolesInput = {
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutRolesInput, Prisma.MembershipInviteUncheckedUpdateWithoutRolesInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutRolesInput, Prisma.MembershipInviteUncheckedCreateWithoutRolesInput>;
    where?: Prisma.MembershipInviteWhereInput;
};
export type MembershipInviteUpdateToOneWithWhereWithoutRolesInput = {
    where?: Prisma.MembershipInviteWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutRolesInput, Prisma.MembershipInviteUncheckedUpdateWithoutRolesInput>;
};
export type MembershipInviteUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutRolesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteCreateWithoutInvitedByInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutInvitedByInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutInvitedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput>;
};
export type MembershipInviteCreateManyInvitedByInputEnvelope = {
    data: Prisma.MembershipInviteCreateManyInvitedByInput | Prisma.MembershipInviteCreateManyInvitedByInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteCreateWithoutAcceptedByInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
};
export type MembershipInviteUncheckedCreateWithoutAcceptedByInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutAcceptedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput>;
};
export type MembershipInviteCreateManyAcceptedByInputEnvelope = {
    data: Prisma.MembershipInviteCreateManyAcceptedByInput | Prisma.MembershipInviteCreateManyAcceptedByInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteUpsertWithWhereUniqueWithoutInvitedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedUpdateWithoutInvitedByInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedCreateWithoutInvitedByInput>;
};
export type MembershipInviteUpdateWithWhereUniqueWithoutInvitedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutInvitedByInput, Prisma.MembershipInviteUncheckedUpdateWithoutInvitedByInput>;
};
export type MembershipInviteUpdateManyWithWhereWithoutInvitedByInput = {
    where: Prisma.MembershipInviteScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByInput>;
};
export type MembershipInviteScalarWhereInput = {
    AND?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
    OR?: Prisma.MembershipInviteScalarWhereInput[];
    NOT?: Prisma.MembershipInviteScalarWhereInput | Prisma.MembershipInviteScalarWhereInput[];
    id?: Prisma.StringFilter<"MembershipInvite"> | string;
    tenantId?: Prisma.StringFilter<"MembershipInvite"> | string;
    email?: Prisma.StringFilter<"MembershipInvite"> | string;
    membershipId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    firstName?: Prisma.StringFilter<"MembershipInvite"> | string;
    lastName?: Prisma.StringFilter<"MembershipInvite"> | string;
    type?: Prisma.EnumMembershipTypeFilter<"MembershipInvite"> | $Enums.MembershipType;
    primaryLocationId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    primaryDepartmentId?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    status?: Prisma.EnumInviteStatusFilter<"MembershipInvite"> | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFilter<"MembershipInvite"> | string;
    invitedById?: Prisma.StringFilter<"MembershipInvite"> | string;
    acceptedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
    acceptedById?: Prisma.StringNullableFilter<"MembershipInvite"> | string | null;
    expiresAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipInvite"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"MembershipInvite"> | Date | string | null;
};
export type MembershipInviteUpsertWithWhereUniqueWithoutAcceptedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedUpdateWithoutAcceptedByInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedCreateWithoutAcceptedByInput>;
};
export type MembershipInviteUpdateWithWhereUniqueWithoutAcceptedByInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutAcceptedByInput, Prisma.MembershipInviteUncheckedUpdateWithoutAcceptedByInput>;
};
export type MembershipInviteUpdateManyWithWhereWithoutAcceptedByInput = {
    where: Prisma.MembershipInviteScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByInput>;
};
export type MembershipInviteCreateWithoutPrimaryDepartmentInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput>;
};
export type MembershipInviteCreateManyPrimaryDepartmentInputEnvelope = {
    data: Prisma.MembershipInviteCreateManyPrimaryDepartmentInput | Prisma.MembershipInviteCreateManyPrimaryDepartmentInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteUpsertWithWhereUniqueWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedUpdateWithoutPrimaryDepartmentInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryDepartmentInput>;
};
export type MembershipInviteUpdateWithWhereUniqueWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutPrimaryDepartmentInput, Prisma.MembershipInviteUncheckedUpdateWithoutPrimaryDepartmentInput>;
};
export type MembershipInviteUpdateManyWithWhereWithoutPrimaryDepartmentInput = {
    where: Prisma.MembershipInviteScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentInput>;
};
export type MembershipInviteCreateWithoutPrimaryLocationInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutMembershipInvitesInput;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutPrimaryLocationInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutPrimaryLocationInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput>;
};
export type MembershipInviteCreateManyPrimaryLocationInputEnvelope = {
    data: Prisma.MembershipInviteCreateManyPrimaryLocationInput | Prisma.MembershipInviteCreateManyPrimaryLocationInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteUpsertWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedUpdateWithoutPrimaryLocationInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedCreateWithoutPrimaryLocationInput>;
};
export type MembershipInviteUpdateWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutPrimaryLocationInput, Prisma.MembershipInviteUncheckedUpdateWithoutPrimaryLocationInput>;
};
export type MembershipInviteUpdateManyWithWhereWithoutPrimaryLocationInput = {
    where: Prisma.MembershipInviteScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationInput>;
};
export type MembershipInviteCreateWithoutTenantInput = {
    id?: string;
    email: string;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    membership?: Prisma.MembershipCreateNestedOneWithoutInviteInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryInvitesInput;
    primaryDepartment?: Prisma.DepartmentCreateNestedOneWithoutPrimaryInvitesInput;
    roles?: Prisma.MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput;
    invitedBy: Prisma.UserCreateNestedOneWithoutInvitesSentInput;
    acceptedBy?: Prisma.UserCreateNestedOneWithoutInvitesAcceptedInput;
};
export type MembershipInviteUncheckedCreateWithoutTenantInput = {
    id?: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput;
};
export type MembershipInviteCreateOrConnectWithoutTenantInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput>;
};
export type MembershipInviteCreateManyTenantInputEnvelope = {
    data: Prisma.MembershipInviteCreateManyTenantInput | Prisma.MembershipInviteCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutTenantInput, Prisma.MembershipInviteUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.MembershipInviteCreateWithoutTenantInput, Prisma.MembershipInviteUncheckedCreateWithoutTenantInput>;
};
export type MembershipInviteUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MembershipInviteWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateWithoutTenantInput, Prisma.MembershipInviteUncheckedUpdateWithoutTenantInput>;
};
export type MembershipInviteUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.MembershipInviteScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyWithoutTenantInput>;
};
export type MembershipInviteCreateManyInvitedByInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteCreateManyAcceptedByInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteUpdateWithoutInvitedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutInvitedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteUncheckedUpdateManyWithoutInvitedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteUpdateWithoutAcceptedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutAcceptedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteUncheckedUpdateManyWithoutAcceptedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteCreateManyPrimaryDepartmentInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteUpdateWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteCreateManyPrimaryLocationInput = {
    id?: string;
    tenantId: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMembershipInvitesNestedInput;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteUncheckedUpdateManyWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MembershipInviteCreateManyTenantInput = {
    id?: string;
    email: string;
    membershipId?: string | null;
    firstName: string;
    lastName: string;
    type: $Enums.MembershipType;
    primaryLocationId?: string | null;
    primaryDepartmentId?: string | null;
    status?: $Enums.InviteStatus;
    tokenHash: string;
    invitedById: string;
    acceptedAt?: Date | string | null;
    acceptedById?: string | null;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type MembershipInviteUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    membership?: Prisma.MembershipUpdateOneWithoutInviteNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryInvitesNestedInput;
    primaryDepartment?: Prisma.DepartmentUpdateOneWithoutPrimaryInvitesNestedInput;
    roles?: Prisma.MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput;
    invitedBy?: Prisma.UserUpdateOneRequiredWithoutInvitesSentNestedInput;
    acceptedBy?: Prisma.UserUpdateOneWithoutInvitesAcceptedNestedInput;
};
export type MembershipInviteUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    roles?: Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput;
};
export type MembershipInviteUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumMembershipTypeFieldUpdateOperationsInput | $Enums.MembershipType;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryDepartmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumInviteStatusFieldUpdateOperationsInput | $Enums.InviteStatus;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    invitedById?: Prisma.StringFieldUpdateOperationsInput | string;
    acceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    acceptedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type MembershipInviteCountOutputType
 */
export type MembershipInviteCountOutputType = {
    roles: number;
};
export type MembershipInviteCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    roles?: boolean | MembershipInviteCountOutputTypeCountRolesArgs;
};
/**
 * MembershipInviteCountOutputType without action
 */
export type MembershipInviteCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipInviteCountOutputType
     */
    select?: Prisma.MembershipInviteCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MembershipInviteCountOutputType without action
 */
export type MembershipInviteCountOutputTypeCountRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteRoleWhereInput;
};
export type MembershipInviteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    email?: boolean;
    membershipId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    type?: boolean;
    primaryLocationId?: boolean;
    primaryDepartmentId?: boolean;
    status?: boolean;
    tokenHash?: boolean;
    invitedById?: boolean;
    acceptedAt?: boolean;
    acceptedById?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    membership?: boolean | Prisma.MembershipInvite$membershipArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.MembershipInvite$primaryLocationArgs<ExtArgs>;
    primaryDepartment?: boolean | Prisma.MembershipInvite$primaryDepartmentArgs<ExtArgs>;
    roles?: boolean | Prisma.MembershipInvite$rolesArgs<ExtArgs>;
    invitedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    acceptedBy?: boolean | Prisma.MembershipInvite$acceptedByArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipInviteCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["membershipInvite"]>;
export type MembershipInviteSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    email?: boolean;
    membershipId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    type?: boolean;
    primaryLocationId?: boolean;
    primaryDepartmentId?: boolean;
    status?: boolean;
    tokenHash?: boolean;
    invitedById?: boolean;
    acceptedAt?: boolean;
    acceptedById?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type MembershipInviteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "email" | "membershipId" | "firstName" | "lastName" | "type" | "primaryLocationId" | "primaryDepartmentId" | "status" | "tokenHash" | "invitedById" | "acceptedAt" | "acceptedById" | "expiresAt" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["membershipInvite"]>;
export type MembershipInviteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    membership?: boolean | Prisma.MembershipInvite$membershipArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.MembershipInvite$primaryLocationArgs<ExtArgs>;
    primaryDepartment?: boolean | Prisma.MembershipInvite$primaryDepartmentArgs<ExtArgs>;
    roles?: boolean | Prisma.MembershipInvite$rolesArgs<ExtArgs>;
    invitedBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    acceptedBy?: boolean | Prisma.MembershipInvite$acceptedByArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipInviteCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $MembershipInvitePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MembershipInvite";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        membership: Prisma.$MembershipPayload<ExtArgs> | null;
        primaryLocation: Prisma.$LocationPayload<ExtArgs> | null;
        primaryDepartment: Prisma.$DepartmentPayload<ExtArgs> | null;
        roles: Prisma.$MembershipInviteRolePayload<ExtArgs>[];
        invitedBy: Prisma.$UserPayload<ExtArgs>;
        acceptedBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        email: string;
        membershipId: string | null;
        firstName: string;
        lastName: string;
        type: $Enums.MembershipType;
        primaryLocationId: string | null;
        primaryDepartmentId: string | null;
        status: $Enums.InviteStatus;
        tokenHash: string;
        invitedById: string;
        acceptedAt: Date | null;
        acceptedById: string | null;
        expiresAt: Date;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["membershipInvite"]>;
    composites: {};
};
export type MembershipInviteGetPayload<S extends boolean | null | undefined | MembershipInviteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload, S>;
export type MembershipInviteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MembershipInviteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MembershipInviteCountAggregateInputType | true;
};
export interface MembershipInviteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MembershipInvite'];
        meta: {
            name: 'MembershipInvite';
        };
    };
    /**
     * Find zero or one MembershipInvite that matches the filter.
     * @param {MembershipInviteFindUniqueArgs} args - Arguments to find a MembershipInvite
     * @example
     * // Get one MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MembershipInviteFindUniqueArgs>(args: Prisma.SelectSubset<T, MembershipInviteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MembershipInvite that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MembershipInviteFindUniqueOrThrowArgs} args - Arguments to find a MembershipInvite
     * @example
     * // Get one MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MembershipInviteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MembershipInviteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipInvite that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteFindFirstArgs} args - Arguments to find a MembershipInvite
     * @example
     * // Get one MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MembershipInviteFindFirstArgs>(args?: Prisma.SelectSubset<T, MembershipInviteFindFirstArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipInvite that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteFindFirstOrThrowArgs} args - Arguments to find a MembershipInvite
     * @example
     * // Get one MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MembershipInviteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MembershipInviteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MembershipInvites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MembershipInvites
     * const membershipInvites = await prisma.membershipInvite.findMany()
     *
     * // Get first 10 MembershipInvites
     * const membershipInvites = await prisma.membershipInvite.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const membershipInviteWithIdOnly = await prisma.membershipInvite.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MembershipInviteFindManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MembershipInvite.
     * @param {MembershipInviteCreateArgs} args - Arguments to create a MembershipInvite.
     * @example
     * // Create one MembershipInvite
     * const MembershipInvite = await prisma.membershipInvite.create({
     *   data: {
     *     // ... data to create a MembershipInvite
     *   }
     * })
     *
     */
    create<T extends MembershipInviteCreateArgs>(args: Prisma.SelectSubset<T, MembershipInviteCreateArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MembershipInvites.
     * @param {MembershipInviteCreateManyArgs} args - Arguments to create many MembershipInvites.
     * @example
     * // Create many MembershipInvites
     * const membershipInvite = await prisma.membershipInvite.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MembershipInviteCreateManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a MembershipInvite.
     * @param {MembershipInviteDeleteArgs} args - Arguments to delete one MembershipInvite.
     * @example
     * // Delete one MembershipInvite
     * const MembershipInvite = await prisma.membershipInvite.delete({
     *   where: {
     *     // ... filter to delete one MembershipInvite
     *   }
     * })
     *
     */
    delete<T extends MembershipInviteDeleteArgs>(args: Prisma.SelectSubset<T, MembershipInviteDeleteArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MembershipInvite.
     * @param {MembershipInviteUpdateArgs} args - Arguments to update one MembershipInvite.
     * @example
     * // Update one MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MembershipInviteUpdateArgs>(args: Prisma.SelectSubset<T, MembershipInviteUpdateArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MembershipInvites.
     * @param {MembershipInviteDeleteManyArgs} args - Arguments to filter MembershipInvites to delete.
     * @example
     * // Delete a few MembershipInvites
     * const { count } = await prisma.membershipInvite.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MembershipInviteDeleteManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MembershipInvites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MembershipInvites
     * const membershipInvite = await prisma.membershipInvite.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MembershipInviteUpdateManyArgs>(args: Prisma.SelectSubset<T, MembershipInviteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one MembershipInvite.
     * @param {MembershipInviteUpsertArgs} args - Arguments to update or create a MembershipInvite.
     * @example
     * // Update or create a MembershipInvite
     * const membershipInvite = await prisma.membershipInvite.upsert({
     *   create: {
     *     // ... data to create a MembershipInvite
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MembershipInvite we want to update
     *   }
     * })
     */
    upsert<T extends MembershipInviteUpsertArgs>(args: Prisma.SelectSubset<T, MembershipInviteUpsertArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MembershipInvites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteCountArgs} args - Arguments to filter MembershipInvites to count.
     * @example
     * // Count the number of MembershipInvites
     * const count = await prisma.membershipInvite.count({
     *   where: {
     *     // ... the filter for the MembershipInvites we want to count
     *   }
     * })
    **/
    count<T extends MembershipInviteCountArgs>(args?: Prisma.Subset<T, MembershipInviteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MembershipInviteCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MembershipInvite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MembershipInviteAggregateArgs>(args: Prisma.Subset<T, MembershipInviteAggregateArgs>): Prisma.PrismaPromise<GetMembershipInviteAggregateType<T>>;
    /**
     * Group by MembershipInvite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MembershipInviteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MembershipInviteGroupByArgs['orderBy'];
    } : {
        orderBy?: MembershipInviteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MembershipInviteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipInviteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MembershipInvite model
     */
    readonly fields: MembershipInviteFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MembershipInvite.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MembershipInviteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    membership<T extends Prisma.MembershipInvite$membershipArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInvite$membershipArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    primaryLocation<T extends Prisma.MembershipInvite$primaryLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInvite$primaryLocationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    primaryDepartment<T extends Prisma.MembershipInvite$primaryDepartmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInvite$primaryDepartmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    roles<T extends Prisma.MembershipInvite$rolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInvite$rolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invitedBy<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    acceptedBy<T extends Prisma.MembershipInvite$acceptedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInvite$acceptedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MembershipInvite model
 */
export interface MembershipInviteFieldRefs {
    readonly id: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly tenantId: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly email: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly membershipId: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly firstName: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly lastName: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly type: Prisma.FieldRef<"MembershipInvite", 'MembershipType'>;
    readonly primaryLocationId: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly primaryDepartmentId: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly status: Prisma.FieldRef<"MembershipInvite", 'InviteStatus'>;
    readonly tokenHash: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly invitedById: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly acceptedAt: Prisma.FieldRef<"MembershipInvite", 'DateTime'>;
    readonly acceptedById: Prisma.FieldRef<"MembershipInvite", 'String'>;
    readonly expiresAt: Prisma.FieldRef<"MembershipInvite", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"MembershipInvite", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MembershipInvite", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"MembershipInvite", 'DateTime'>;
}
/**
 * MembershipInvite findUnique
 */
export type MembershipInviteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInvite to fetch.
     */
    where: Prisma.MembershipInviteWhereUniqueInput;
};
/**
 * MembershipInvite findUniqueOrThrow
 */
export type MembershipInviteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInvite to fetch.
     */
    where: Prisma.MembershipInviteWhereUniqueInput;
};
/**
 * MembershipInvite findFirst
 */
export type MembershipInviteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInvite to fetch.
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInvites to fetch.
     */
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipInvites.
     */
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInvites from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInvites.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInvites.
     */
    distinct?: Prisma.MembershipInviteScalarFieldEnum | Prisma.MembershipInviteScalarFieldEnum[];
};
/**
 * MembershipInvite findFirstOrThrow
 */
export type MembershipInviteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInvite to fetch.
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInvites to fetch.
     */
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipInvites.
     */
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInvites from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInvites.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInvites.
     */
    distinct?: Prisma.MembershipInviteScalarFieldEnum | Prisma.MembershipInviteScalarFieldEnum[];
};
/**
 * MembershipInvite findMany
 */
export type MembershipInviteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInvites to fetch.
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInvites to fetch.
     */
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MembershipInvites.
     */
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInvites from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInvites.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInvites.
     */
    distinct?: Prisma.MembershipInviteScalarFieldEnum | Prisma.MembershipInviteScalarFieldEnum[];
};
/**
 * MembershipInvite create
 */
export type MembershipInviteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a MembershipInvite.
     */
    data: Prisma.XOR<Prisma.MembershipInviteCreateInput, Prisma.MembershipInviteUncheckedCreateInput>;
};
/**
 * MembershipInvite createMany
 */
export type MembershipInviteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MembershipInvites.
     */
    data: Prisma.MembershipInviteCreateManyInput | Prisma.MembershipInviteCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MembershipInvite update
 */
export type MembershipInviteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a MembershipInvite.
     */
    data: Prisma.XOR<Prisma.MembershipInviteUpdateInput, Prisma.MembershipInviteUncheckedUpdateInput>;
    /**
     * Choose, which MembershipInvite to update.
     */
    where: Prisma.MembershipInviteWhereUniqueInput;
};
/**
 * MembershipInvite updateMany
 */
export type MembershipInviteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MembershipInvites.
     */
    data: Prisma.XOR<Prisma.MembershipInviteUpdateManyMutationInput, Prisma.MembershipInviteUncheckedUpdateManyInput>;
    /**
     * Filter which MembershipInvites to update
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * Limit how many MembershipInvites to update.
     */
    limit?: number;
};
/**
 * MembershipInvite upsert
 */
export type MembershipInviteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the MembershipInvite to update in case it exists.
     */
    where: Prisma.MembershipInviteWhereUniqueInput;
    /**
     * In case the MembershipInvite found by the `where` argument doesn't exist, create a new MembershipInvite with this data.
     */
    create: Prisma.XOR<Prisma.MembershipInviteCreateInput, Prisma.MembershipInviteUncheckedCreateInput>;
    /**
     * In case the MembershipInvite was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MembershipInviteUpdateInput, Prisma.MembershipInviteUncheckedUpdateInput>;
};
/**
 * MembershipInvite delete
 */
export type MembershipInviteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which MembershipInvite to delete.
     */
    where: Prisma.MembershipInviteWhereUniqueInput;
};
/**
 * MembershipInvite deleteMany
 */
export type MembershipInviteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipInvites to delete
     */
    where?: Prisma.MembershipInviteWhereInput;
    /**
     * Limit how many MembershipInvites to delete.
     */
    limit?: number;
};
/**
 * MembershipInvite.membership
 */
export type MembershipInvite$membershipArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * MembershipInvite.primaryLocation
 */
export type MembershipInvite$primaryLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MembershipInvite.primaryDepartment
 */
export type MembershipInvite$primaryDepartmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MembershipInvite.roles
 */
export type MembershipInvite$rolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MembershipInvite.acceptedBy
 */
export type MembershipInvite$acceptedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * MembershipInvite without action
 */
export type MembershipInviteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=MembershipInvite.d.ts.map