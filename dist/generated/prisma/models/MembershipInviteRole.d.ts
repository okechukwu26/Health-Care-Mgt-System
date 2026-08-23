import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MembershipInviteRole
 *
 */
export type MembershipInviteRoleModel = runtime.Types.Result.DefaultSelection<Prisma.$MembershipInviteRolePayload>;
export type AggregateMembershipInviteRole = {
    _count: MembershipInviteRoleCountAggregateOutputType | null;
    _min: MembershipInviteRoleMinAggregateOutputType | null;
    _max: MembershipInviteRoleMaxAggregateOutputType | null;
};
export type MembershipInviteRoleMinAggregateOutputType = {
    id: string | null;
    membershipInviteId: string | null;
    roleId: string | null;
    locationId: string | null;
    createdAt: Date | null;
};
export type MembershipInviteRoleMaxAggregateOutputType = {
    id: string | null;
    membershipInviteId: string | null;
    roleId: string | null;
    locationId: string | null;
    createdAt: Date | null;
};
export type MembershipInviteRoleCountAggregateOutputType = {
    id: number;
    membershipInviteId: number;
    roleId: number;
    locationId: number;
    createdAt: number;
    _all: number;
};
export type MembershipInviteRoleMinAggregateInputType = {
    id?: true;
    membershipInviteId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
};
export type MembershipInviteRoleMaxAggregateInputType = {
    id?: true;
    membershipInviteId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
};
export type MembershipInviteRoleCountAggregateInputType = {
    id?: true;
    membershipInviteId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
    _all?: true;
};
export type MembershipInviteRoleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipInviteRole to aggregate.
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInviteRoles to fetch.
     */
    orderBy?: Prisma.MembershipInviteRoleOrderByWithRelationInput | Prisma.MembershipInviteRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MembershipInviteRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInviteRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInviteRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MembershipInviteRoles
    **/
    _count?: true | MembershipInviteRoleCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MembershipInviteRoleMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MembershipInviteRoleMaxAggregateInputType;
};
export type GetMembershipInviteRoleAggregateType<T extends MembershipInviteRoleAggregateArgs> = {
    [P in keyof T & keyof AggregateMembershipInviteRole]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMembershipInviteRole[P]> : Prisma.GetScalarType<T[P], AggregateMembershipInviteRole[P]>;
};
export type MembershipInviteRoleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteRoleWhereInput;
    orderBy?: Prisma.MembershipInviteRoleOrderByWithAggregationInput | Prisma.MembershipInviteRoleOrderByWithAggregationInput[];
    by: Prisma.MembershipInviteRoleScalarFieldEnum[] | Prisma.MembershipInviteRoleScalarFieldEnum;
    having?: Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MembershipInviteRoleCountAggregateInputType | true;
    _min?: MembershipInviteRoleMinAggregateInputType;
    _max?: MembershipInviteRoleMaxAggregateInputType;
};
export type MembershipInviteRoleGroupByOutputType = {
    id: string;
    membershipInviteId: string;
    roleId: string;
    locationId: string | null;
    createdAt: Date;
    _count: MembershipInviteRoleCountAggregateOutputType | null;
    _min: MembershipInviteRoleMinAggregateOutputType | null;
    _max: MembershipInviteRoleMaxAggregateOutputType | null;
};
export type GetMembershipInviteRoleGroupByPayload<T extends MembershipInviteRoleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MembershipInviteRoleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MembershipInviteRoleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MembershipInviteRoleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MembershipInviteRoleGroupByOutputType[P]>;
}>>;
export type MembershipInviteRoleWhereInput = {
    AND?: Prisma.MembershipInviteRoleWhereInput | Prisma.MembershipInviteRoleWhereInput[];
    OR?: Prisma.MembershipInviteRoleWhereInput[];
    NOT?: Prisma.MembershipInviteRoleWhereInput | Prisma.MembershipInviteRoleWhereInput[];
    id?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    membershipInviteId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipInviteRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipInviteRole"> | Date | string;
    membershipInvite?: Prisma.XOR<Prisma.MembershipInviteScalarRelationFilter, Prisma.MembershipInviteWhereInput>;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
};
export type MembershipInviteRoleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    membershipInviteId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    membershipInvite?: Prisma.MembershipInviteOrderByWithRelationInput;
    role?: Prisma.RoleOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    _relevance?: Prisma.MembershipInviteRoleOrderByRelevanceInput;
};
export type MembershipInviteRoleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    membershipInviteId_roleId_locationId?: Prisma.MembershipInviteRoleMembershipInviteIdRoleIdLocationIdCompoundUniqueInput;
    AND?: Prisma.MembershipInviteRoleWhereInput | Prisma.MembershipInviteRoleWhereInput[];
    OR?: Prisma.MembershipInviteRoleWhereInput[];
    NOT?: Prisma.MembershipInviteRoleWhereInput | Prisma.MembershipInviteRoleWhereInput[];
    membershipInviteId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipInviteRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipInviteRole"> | Date | string;
    membershipInvite?: Prisma.XOR<Prisma.MembershipInviteScalarRelationFilter, Prisma.MembershipInviteWhereInput>;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
}, "id" | "membershipInviteId_roleId_locationId">;
export type MembershipInviteRoleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    membershipInviteId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.MembershipInviteRoleCountOrderByAggregateInput;
    _max?: Prisma.MembershipInviteRoleMaxOrderByAggregateInput;
    _min?: Prisma.MembershipInviteRoleMinOrderByAggregateInput;
};
export type MembershipInviteRoleScalarWhereWithAggregatesInput = {
    AND?: Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput | Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput[];
    OR?: Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput | Prisma.MembershipInviteRoleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MembershipInviteRole"> | string;
    membershipInviteId?: Prisma.StringWithAggregatesFilter<"MembershipInviteRole"> | string;
    roleId?: Prisma.StringWithAggregatesFilter<"MembershipInviteRole"> | string;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"MembershipInviteRole"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipInviteRole"> | Date | string;
};
export type MembershipInviteRoleCreateInput = {
    id?: string;
    createdAt?: Date | string;
    membershipInvite: Prisma.MembershipInviteCreateNestedOneWithoutRolesInput;
    role: Prisma.RoleCreateNestedOneWithoutMembershipInviteRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipInviteRolesInput;
};
export type MembershipInviteRoleUncheckedCreateInput = {
    id?: string;
    membershipInviteId: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membershipInvite?: Prisma.MembershipInviteUpdateOneRequiredWithoutRolesNestedInput;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipInviteRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipInviteRolesNestedInput;
};
export type MembershipInviteRoleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleCreateManyInput = {
    id?: string;
    membershipInviteId: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleListRelationFilter = {
    every?: Prisma.MembershipInviteRoleWhereInput;
    some?: Prisma.MembershipInviteRoleWhereInput;
    none?: Prisma.MembershipInviteRoleWhereInput;
};
export type MembershipInviteRoleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MembershipInviteRoleOrderByRelevanceInput = {
    fields: Prisma.MembershipInviteRoleOrderByRelevanceFieldEnum | Prisma.MembershipInviteRoleOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MembershipInviteRoleMembershipInviteIdRoleIdLocationIdCompoundUniqueInput = {
    membershipInviteId: string;
    roleId: string;
    locationId: string;
};
export type MembershipInviteRoleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipInviteId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipInviteRoleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipInviteId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipInviteRoleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipInviteId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipInviteRoleCreateNestedManyWithoutMembershipInviteInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput> | Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyMembershipInviteInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUncheckedCreateNestedManyWithoutMembershipInviteInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput> | Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyMembershipInviteInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUpdateManyWithoutMembershipInviteNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput> | Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutMembershipInviteInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyMembershipInviteInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutMembershipInviteInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutMembershipInviteInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput> | Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutMembershipInviteInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyMembershipInviteInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutMembershipInviteInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutMembershipInviteInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutMembershipInviteInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipInviteRoleCreateWithoutRoleInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyRoleInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUncheckedCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipInviteRoleCreateWithoutRoleInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyRoleInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipInviteRoleCreateWithoutRoleInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutRoleInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyRoleInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutRoleInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutRoleInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipInviteRoleCreateWithoutRoleInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutRoleInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyRoleInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutRoleInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutRoleInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipInviteRoleCreateWithoutLocationInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyLocationInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipInviteRoleCreateWithoutLocationInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyLocationInputEnvelope;
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
};
export type MembershipInviteRoleUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipInviteRoleCreateWithoutLocationInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutLocationInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyLocationInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutLocationInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutLocationInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipInviteRoleCreateWithoutLocationInput[] | Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipInviteRoleCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutLocationInput | Prisma.MembershipInviteRoleUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.MembershipInviteRoleCreateManyLocationInputEnvelope;
    set?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    delete?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    connect?: Prisma.MembershipInviteRoleWhereUniqueInput | Prisma.MembershipInviteRoleWhereUniqueInput[];
    update?: Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutLocationInput | Prisma.MembershipInviteRoleUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutLocationInput | Prisma.MembershipInviteRoleUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
};
export type MembershipInviteRoleCreateWithoutMembershipInviteInput = {
    id?: string;
    createdAt?: Date | string;
    role: Prisma.RoleCreateNestedOneWithoutMembershipInviteRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipInviteRolesInput;
};
export type MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput = {
    id?: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleCreateOrConnectWithoutMembershipInviteInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput>;
};
export type MembershipInviteRoleCreateManyMembershipInviteInputEnvelope = {
    data: Prisma.MembershipInviteRoleCreateManyMembershipInviteInput | Prisma.MembershipInviteRoleCreateManyMembershipInviteInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteRoleUpsertWithWhereUniqueWithoutMembershipInviteInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutMembershipInviteInput>;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutMembershipInviteInput>;
};
export type MembershipInviteRoleUpdateWithWhereUniqueWithoutMembershipInviteInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutMembershipInviteInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutMembershipInviteInput>;
};
export type MembershipInviteRoleUpdateManyWithWhereWithoutMembershipInviteInput = {
    where: Prisma.MembershipInviteRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateManyMutationInput, Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteInput>;
};
export type MembershipInviteRoleScalarWhereInput = {
    AND?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
    OR?: Prisma.MembershipInviteRoleScalarWhereInput[];
    NOT?: Prisma.MembershipInviteRoleScalarWhereInput | Prisma.MembershipInviteRoleScalarWhereInput[];
    id?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    membershipInviteId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipInviteRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipInviteRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipInviteRole"> | Date | string;
};
export type MembershipInviteRoleCreateWithoutRoleInput = {
    id?: string;
    createdAt?: Date | string;
    membershipInvite: Prisma.MembershipInviteCreateNestedOneWithoutRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipInviteRolesInput;
};
export type MembershipInviteRoleUncheckedCreateWithoutRoleInput = {
    id?: string;
    membershipInviteId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleCreateOrConnectWithoutRoleInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput>;
};
export type MembershipInviteRoleCreateManyRoleInputEnvelope = {
    data: Prisma.MembershipInviteRoleCreateManyRoleInput | Prisma.MembershipInviteRoleCreateManyRoleInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteRoleUpsertWithWhereUniqueWithoutRoleInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutRoleInput>;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutRoleInput>;
};
export type MembershipInviteRoleUpdateWithWhereUniqueWithoutRoleInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutRoleInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutRoleInput>;
};
export type MembershipInviteRoleUpdateManyWithWhereWithoutRoleInput = {
    where: Prisma.MembershipInviteRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateManyMutationInput, Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutRoleInput>;
};
export type MembershipInviteRoleCreateWithoutLocationInput = {
    id?: string;
    createdAt?: Date | string;
    membershipInvite: Prisma.MembershipInviteCreateNestedOneWithoutRolesInput;
    role: Prisma.RoleCreateNestedOneWithoutMembershipInviteRolesInput;
};
export type MembershipInviteRoleUncheckedCreateWithoutLocationInput = {
    id?: string;
    membershipInviteId: string;
    roleId: string;
    createdAt?: Date | string;
};
export type MembershipInviteRoleCreateOrConnectWithoutLocationInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput>;
};
export type MembershipInviteRoleCreateManyLocationInputEnvelope = {
    data: Prisma.MembershipInviteRoleCreateManyLocationInput | Prisma.MembershipInviteRoleCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type MembershipInviteRoleUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedCreateWithoutLocationInput>;
};
export type MembershipInviteRoleUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateWithoutLocationInput, Prisma.MembershipInviteRoleUncheckedUpdateWithoutLocationInput>;
};
export type MembershipInviteRoleUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.MembershipInviteRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateManyMutationInput, Prisma.MembershipInviteRoleUncheckedUpdateManyWithoutLocationInput>;
};
export type MembershipInviteRoleCreateManyMembershipInviteInput = {
    id?: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleUpdateWithoutMembershipInviteInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipInviteRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipInviteRolesNestedInput;
};
export type MembershipInviteRoleUncheckedUpdateWithoutMembershipInviteInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutMembershipInviteInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleCreateManyRoleInput = {
    id?: string;
    membershipInviteId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipInviteRoleUpdateWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membershipInvite?: Prisma.MembershipInviteUpdateOneRequiredWithoutRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipInviteRolesNestedInput;
};
export type MembershipInviteRoleUncheckedUpdateWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleCreateManyLocationInput = {
    id?: string;
    membershipInviteId: string;
    roleId: string;
    createdAt?: Date | string;
};
export type MembershipInviteRoleUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membershipInvite?: Prisma.MembershipInviteUpdateOneRequiredWithoutRolesNestedInput;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipInviteRolesNestedInput;
};
export type MembershipInviteRoleUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipInviteId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipInviteRoleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    membershipInviteId?: boolean;
    roleId?: boolean;
    locationId?: boolean;
    createdAt?: boolean;
    membershipInvite?: boolean | Prisma.MembershipInviteDefaultArgs<ExtArgs>;
    role?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.MembershipInviteRole$locationArgs<ExtArgs>;
}, ExtArgs["result"]["membershipInviteRole"]>;
export type MembershipInviteRoleSelectScalar = {
    id?: boolean;
    membershipInviteId?: boolean;
    roleId?: boolean;
    locationId?: boolean;
    createdAt?: boolean;
};
export type MembershipInviteRoleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "membershipInviteId" | "roleId" | "locationId" | "createdAt", ExtArgs["result"]["membershipInviteRole"]>;
export type MembershipInviteRoleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    membershipInvite?: boolean | Prisma.MembershipInviteDefaultArgs<ExtArgs>;
    role?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.MembershipInviteRole$locationArgs<ExtArgs>;
};
export type $MembershipInviteRolePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MembershipInviteRole";
    objects: {
        membershipInvite: Prisma.$MembershipInvitePayload<ExtArgs>;
        role: Prisma.$RolePayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        membershipInviteId: string;
        roleId: string;
        locationId: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["membershipInviteRole"]>;
    composites: {};
};
export type MembershipInviteRoleGetPayload<S extends boolean | null | undefined | MembershipInviteRoleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload, S>;
export type MembershipInviteRoleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MembershipInviteRoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MembershipInviteRoleCountAggregateInputType | true;
};
export interface MembershipInviteRoleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MembershipInviteRole'];
        meta: {
            name: 'MembershipInviteRole';
        };
    };
    /**
     * Find zero or one MembershipInviteRole that matches the filter.
     * @param {MembershipInviteRoleFindUniqueArgs} args - Arguments to find a MembershipInviteRole
     * @example
     * // Get one MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MembershipInviteRoleFindUniqueArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MembershipInviteRole that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MembershipInviteRoleFindUniqueOrThrowArgs} args - Arguments to find a MembershipInviteRole
     * @example
     * // Get one MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MembershipInviteRoleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipInviteRole that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleFindFirstArgs} args - Arguments to find a MembershipInviteRole
     * @example
     * // Get one MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MembershipInviteRoleFindFirstArgs>(args?: Prisma.SelectSubset<T, MembershipInviteRoleFindFirstArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipInviteRole that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleFindFirstOrThrowArgs} args - Arguments to find a MembershipInviteRole
     * @example
     * // Get one MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MembershipInviteRoleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MembershipInviteRoleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MembershipInviteRoles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MembershipInviteRoles
     * const membershipInviteRoles = await prisma.membershipInviteRole.findMany()
     *
     * // Get first 10 MembershipInviteRoles
     * const membershipInviteRoles = await prisma.membershipInviteRole.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const membershipInviteRoleWithIdOnly = await prisma.membershipInviteRole.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MembershipInviteRoleFindManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteRoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MembershipInviteRole.
     * @param {MembershipInviteRoleCreateArgs} args - Arguments to create a MembershipInviteRole.
     * @example
     * // Create one MembershipInviteRole
     * const MembershipInviteRole = await prisma.membershipInviteRole.create({
     *   data: {
     *     // ... data to create a MembershipInviteRole
     *   }
     * })
     *
     */
    create<T extends MembershipInviteRoleCreateArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleCreateArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MembershipInviteRoles.
     * @param {MembershipInviteRoleCreateManyArgs} args - Arguments to create many MembershipInviteRoles.
     * @example
     * // Create many MembershipInviteRoles
     * const membershipInviteRole = await prisma.membershipInviteRole.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MembershipInviteRoleCreateManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteRoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a MembershipInviteRole.
     * @param {MembershipInviteRoleDeleteArgs} args - Arguments to delete one MembershipInviteRole.
     * @example
     * // Delete one MembershipInviteRole
     * const MembershipInviteRole = await prisma.membershipInviteRole.delete({
     *   where: {
     *     // ... filter to delete one MembershipInviteRole
     *   }
     * })
     *
     */
    delete<T extends MembershipInviteRoleDeleteArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleDeleteArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MembershipInviteRole.
     * @param {MembershipInviteRoleUpdateArgs} args - Arguments to update one MembershipInviteRole.
     * @example
     * // Update one MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MembershipInviteRoleUpdateArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleUpdateArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MembershipInviteRoles.
     * @param {MembershipInviteRoleDeleteManyArgs} args - Arguments to filter MembershipInviteRoles to delete.
     * @example
     * // Delete a few MembershipInviteRoles
     * const { count } = await prisma.membershipInviteRole.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MembershipInviteRoleDeleteManyArgs>(args?: Prisma.SelectSubset<T, MembershipInviteRoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MembershipInviteRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MembershipInviteRoles
     * const membershipInviteRole = await prisma.membershipInviteRole.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MembershipInviteRoleUpdateManyArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one MembershipInviteRole.
     * @param {MembershipInviteRoleUpsertArgs} args - Arguments to update or create a MembershipInviteRole.
     * @example
     * // Update or create a MembershipInviteRole
     * const membershipInviteRole = await prisma.membershipInviteRole.upsert({
     *   create: {
     *     // ... data to create a MembershipInviteRole
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MembershipInviteRole we want to update
     *   }
     * })
     */
    upsert<T extends MembershipInviteRoleUpsertArgs>(args: Prisma.SelectSubset<T, MembershipInviteRoleUpsertArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipInviteRolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MembershipInviteRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleCountArgs} args - Arguments to filter MembershipInviteRoles to count.
     * @example
     * // Count the number of MembershipInviteRoles
     * const count = await prisma.membershipInviteRole.count({
     *   where: {
     *     // ... the filter for the MembershipInviteRoles we want to count
     *   }
     * })
    **/
    count<T extends MembershipInviteRoleCountArgs>(args?: Prisma.Subset<T, MembershipInviteRoleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MembershipInviteRoleCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MembershipInviteRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MembershipInviteRoleAggregateArgs>(args: Prisma.Subset<T, MembershipInviteRoleAggregateArgs>): Prisma.PrismaPromise<GetMembershipInviteRoleAggregateType<T>>;
    /**
     * Group by MembershipInviteRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipInviteRoleGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MembershipInviteRoleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MembershipInviteRoleGroupByArgs['orderBy'];
    } : {
        orderBy?: MembershipInviteRoleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MembershipInviteRoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipInviteRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MembershipInviteRole model
     */
    readonly fields: MembershipInviteRoleFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MembershipInviteRole.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MembershipInviteRoleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    membershipInvite<T extends Prisma.MembershipInviteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInviteDefaultArgs<ExtArgs>>): Prisma.Prisma__MembershipInviteClient<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    role<T extends Prisma.RoleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoleDefaultArgs<ExtArgs>>): Prisma.Prisma__RoleClient<runtime.Types.Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.MembershipInviteRole$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipInviteRole$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MembershipInviteRole model
 */
export interface MembershipInviteRoleFieldRefs {
    readonly id: Prisma.FieldRef<"MembershipInviteRole", 'String'>;
    readonly membershipInviteId: Prisma.FieldRef<"MembershipInviteRole", 'String'>;
    readonly roleId: Prisma.FieldRef<"MembershipInviteRole", 'String'>;
    readonly locationId: Prisma.FieldRef<"MembershipInviteRole", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MembershipInviteRole", 'DateTime'>;
}
/**
 * MembershipInviteRole findUnique
 */
export type MembershipInviteRoleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInviteRole to fetch.
     */
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
};
/**
 * MembershipInviteRole findUniqueOrThrow
 */
export type MembershipInviteRoleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInviteRole to fetch.
     */
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
};
/**
 * MembershipInviteRole findFirst
 */
export type MembershipInviteRoleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInviteRole to fetch.
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInviteRoles to fetch.
     */
    orderBy?: Prisma.MembershipInviteRoleOrderByWithRelationInput | Prisma.MembershipInviteRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipInviteRoles.
     */
    cursor?: Prisma.MembershipInviteRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInviteRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInviteRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInviteRoles.
     */
    distinct?: Prisma.MembershipInviteRoleScalarFieldEnum | Prisma.MembershipInviteRoleScalarFieldEnum[];
};
/**
 * MembershipInviteRole findFirstOrThrow
 */
export type MembershipInviteRoleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInviteRole to fetch.
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInviteRoles to fetch.
     */
    orderBy?: Prisma.MembershipInviteRoleOrderByWithRelationInput | Prisma.MembershipInviteRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipInviteRoles.
     */
    cursor?: Prisma.MembershipInviteRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInviteRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInviteRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInviteRoles.
     */
    distinct?: Prisma.MembershipInviteRoleScalarFieldEnum | Prisma.MembershipInviteRoleScalarFieldEnum[];
};
/**
 * MembershipInviteRole findMany
 */
export type MembershipInviteRoleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipInviteRoles to fetch.
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipInviteRoles to fetch.
     */
    orderBy?: Prisma.MembershipInviteRoleOrderByWithRelationInput | Prisma.MembershipInviteRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MembershipInviteRoles.
     */
    cursor?: Prisma.MembershipInviteRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipInviteRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipInviteRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipInviteRoles.
     */
    distinct?: Prisma.MembershipInviteRoleScalarFieldEnum | Prisma.MembershipInviteRoleScalarFieldEnum[];
};
/**
 * MembershipInviteRole create
 */
export type MembershipInviteRoleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a MembershipInviteRole.
     */
    data: Prisma.XOR<Prisma.MembershipInviteRoleCreateInput, Prisma.MembershipInviteRoleUncheckedCreateInput>;
};
/**
 * MembershipInviteRole createMany
 */
export type MembershipInviteRoleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MembershipInviteRoles.
     */
    data: Prisma.MembershipInviteRoleCreateManyInput | Prisma.MembershipInviteRoleCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MembershipInviteRole update
 */
export type MembershipInviteRoleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a MembershipInviteRole.
     */
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateInput, Prisma.MembershipInviteRoleUncheckedUpdateInput>;
    /**
     * Choose, which MembershipInviteRole to update.
     */
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
};
/**
 * MembershipInviteRole updateMany
 */
export type MembershipInviteRoleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MembershipInviteRoles.
     */
    data: Prisma.XOR<Prisma.MembershipInviteRoleUpdateManyMutationInput, Prisma.MembershipInviteRoleUncheckedUpdateManyInput>;
    /**
     * Filter which MembershipInviteRoles to update
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * Limit how many MembershipInviteRoles to update.
     */
    limit?: number;
};
/**
 * MembershipInviteRole upsert
 */
export type MembershipInviteRoleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the MembershipInviteRole to update in case it exists.
     */
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
    /**
     * In case the MembershipInviteRole found by the `where` argument doesn't exist, create a new MembershipInviteRole with this data.
     */
    create: Prisma.XOR<Prisma.MembershipInviteRoleCreateInput, Prisma.MembershipInviteRoleUncheckedCreateInput>;
    /**
     * In case the MembershipInviteRole was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MembershipInviteRoleUpdateInput, Prisma.MembershipInviteRoleUncheckedUpdateInput>;
};
/**
 * MembershipInviteRole delete
 */
export type MembershipInviteRoleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which MembershipInviteRole to delete.
     */
    where: Prisma.MembershipInviteRoleWhereUniqueInput;
};
/**
 * MembershipInviteRole deleteMany
 */
export type MembershipInviteRoleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipInviteRoles to delete
     */
    where?: Prisma.MembershipInviteRoleWhereInput;
    /**
     * Limit how many MembershipInviteRoles to delete.
     */
    limit?: number;
};
/**
 * MembershipInviteRole.location
 */
export type MembershipInviteRole$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MembershipInviteRole without action
 */
export type MembershipInviteRoleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=MembershipInviteRole.d.ts.map