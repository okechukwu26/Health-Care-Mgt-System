import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MembershipRole
 *
 */
export type MembershipRoleModel = runtime.Types.Result.DefaultSelection<Prisma.$MembershipRolePayload>;
export type AggregateMembershipRole = {
    _count: MembershipRoleCountAggregateOutputType | null;
    _min: MembershipRoleMinAggregateOutputType | null;
    _max: MembershipRoleMaxAggregateOutputType | null;
};
export type MembershipRoleMinAggregateOutputType = {
    id: string | null;
    membershipId: string | null;
    roleId: string | null;
    locationId: string | null;
    createdAt: Date | null;
};
export type MembershipRoleMaxAggregateOutputType = {
    id: string | null;
    membershipId: string | null;
    roleId: string | null;
    locationId: string | null;
    createdAt: Date | null;
};
export type MembershipRoleCountAggregateOutputType = {
    id: number;
    membershipId: number;
    roleId: number;
    locationId: number;
    createdAt: number;
    _all: number;
};
export type MembershipRoleMinAggregateInputType = {
    id?: true;
    membershipId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
};
export type MembershipRoleMaxAggregateInputType = {
    id?: true;
    membershipId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
};
export type MembershipRoleCountAggregateInputType = {
    id?: true;
    membershipId?: true;
    roleId?: true;
    locationId?: true;
    createdAt?: true;
    _all?: true;
};
export type MembershipRoleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipRole to aggregate.
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipRoles to fetch.
     */
    orderBy?: Prisma.MembershipRoleOrderByWithRelationInput | Prisma.MembershipRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MembershipRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MembershipRoles
    **/
    _count?: true | MembershipRoleCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MembershipRoleMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MembershipRoleMaxAggregateInputType;
};
export type GetMembershipRoleAggregateType<T extends MembershipRoleAggregateArgs> = {
    [P in keyof T & keyof AggregateMembershipRole]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMembershipRole[P]> : Prisma.GetScalarType<T[P], AggregateMembershipRole[P]>;
};
export type MembershipRoleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipRoleWhereInput;
    orderBy?: Prisma.MembershipRoleOrderByWithAggregationInput | Prisma.MembershipRoleOrderByWithAggregationInput[];
    by: Prisma.MembershipRoleScalarFieldEnum[] | Prisma.MembershipRoleScalarFieldEnum;
    having?: Prisma.MembershipRoleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MembershipRoleCountAggregateInputType | true;
    _min?: MembershipRoleMinAggregateInputType;
    _max?: MembershipRoleMaxAggregateInputType;
};
export type MembershipRoleGroupByOutputType = {
    id: string;
    membershipId: string;
    roleId: string;
    locationId: string | null;
    createdAt: Date;
    _count: MembershipRoleCountAggregateOutputType | null;
    _min: MembershipRoleMinAggregateOutputType | null;
    _max: MembershipRoleMaxAggregateOutputType | null;
};
export type GetMembershipRoleGroupByPayload<T extends MembershipRoleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MembershipRoleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MembershipRoleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MembershipRoleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MembershipRoleGroupByOutputType[P]>;
}>>;
export type MembershipRoleWhereInput = {
    AND?: Prisma.MembershipRoleWhereInput | Prisma.MembershipRoleWhereInput[];
    OR?: Prisma.MembershipRoleWhereInput[];
    NOT?: Prisma.MembershipRoleWhereInput | Prisma.MembershipRoleWhereInput[];
    id?: Prisma.StringFilter<"MembershipRole"> | string;
    membershipId?: Prisma.StringFilter<"MembershipRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipRole"> | Date | string;
    membership?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
};
export type MembershipRoleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    membership?: Prisma.MembershipOrderByWithRelationInput;
    role?: Prisma.RoleOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    _relevance?: Prisma.MembershipRoleOrderByRelevanceInput;
};
export type MembershipRoleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    membershipId_roleId_locationId?: Prisma.MembershipRoleMembershipIdRoleIdLocationIdCompoundUniqueInput;
    AND?: Prisma.MembershipRoleWhereInput | Prisma.MembershipRoleWhereInput[];
    OR?: Prisma.MembershipRoleWhereInput[];
    NOT?: Prisma.MembershipRoleWhereInput | Prisma.MembershipRoleWhereInput[];
    membershipId?: Prisma.StringFilter<"MembershipRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipRole"> | Date | string;
    membership?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    role?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
}, "id" | "membershipId_roleId_locationId">;
export type MembershipRoleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.MembershipRoleCountOrderByAggregateInput;
    _max?: Prisma.MembershipRoleMaxOrderByAggregateInput;
    _min?: Prisma.MembershipRoleMinOrderByAggregateInput;
};
export type MembershipRoleScalarWhereWithAggregatesInput = {
    AND?: Prisma.MembershipRoleScalarWhereWithAggregatesInput | Prisma.MembershipRoleScalarWhereWithAggregatesInput[];
    OR?: Prisma.MembershipRoleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MembershipRoleScalarWhereWithAggregatesInput | Prisma.MembershipRoleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MembershipRole"> | string;
    membershipId?: Prisma.StringWithAggregatesFilter<"MembershipRole"> | string;
    roleId?: Prisma.StringWithAggregatesFilter<"MembershipRole"> | string;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"MembershipRole"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipRole"> | Date | string;
};
export type MembershipRoleCreateInput = {
    id?: string;
    createdAt?: Date | string;
    membership: Prisma.MembershipCreateNestedOneWithoutRolesInput;
    role: Prisma.RoleCreateNestedOneWithoutMembershipRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipRolesInput;
};
export type MembershipRoleUncheckedCreateInput = {
    id?: string;
    membershipId: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutRolesNestedInput;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipRolesNestedInput;
};
export type MembershipRoleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleCreateManyInput = {
    id?: string;
    membershipId: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleListRelationFilter = {
    every?: Prisma.MembershipRoleWhereInput;
    some?: Prisma.MembershipRoleWhereInput;
    none?: Prisma.MembershipRoleWhereInput;
};
export type MembershipRoleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MembershipRoleOrderByRelevanceInput = {
    fields: Prisma.MembershipRoleOrderByRelevanceFieldEnum | Prisma.MembershipRoleOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MembershipRoleMembershipIdRoleIdLocationIdCompoundUniqueInput = {
    membershipId: string;
    roleId: string;
    locationId: string;
};
export type MembershipRoleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipRoleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipRoleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    roleId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MembershipRoleCreateNestedManyWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput> | Prisma.MembershipRoleCreateWithoutMembershipInput[] | Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput | Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput[];
    createMany?: Prisma.MembershipRoleCreateManyMembershipInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUncheckedCreateNestedManyWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput> | Prisma.MembershipRoleCreateWithoutMembershipInput[] | Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput | Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput[];
    createMany?: Prisma.MembershipRoleCreateManyMembershipInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUpdateManyWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput> | Prisma.MembershipRoleCreateWithoutMembershipInput[] | Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput | Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutMembershipInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutMembershipInput[];
    createMany?: Prisma.MembershipRoleCreateManyMembershipInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutMembershipInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutMembershipInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutMembershipInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutMembershipInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleUncheckedUpdateManyWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput> | Prisma.MembershipRoleCreateWithoutMembershipInput[] | Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput | Prisma.MembershipRoleCreateOrConnectWithoutMembershipInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutMembershipInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutMembershipInput[];
    createMany?: Prisma.MembershipRoleCreateManyMembershipInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutMembershipInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutMembershipInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutMembershipInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutMembershipInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipRoleCreateWithoutRoleInput[] | Prisma.MembershipRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipRoleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.MembershipRoleCreateManyRoleInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUncheckedCreateNestedManyWithoutRoleInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipRoleCreateWithoutRoleInput[] | Prisma.MembershipRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipRoleCreateOrConnectWithoutRoleInput[];
    createMany?: Prisma.MembershipRoleCreateManyRoleInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipRoleCreateWithoutRoleInput[] | Prisma.MembershipRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipRoleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutRoleInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.MembershipRoleCreateManyRoleInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutRoleInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutRoleInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput> | Prisma.MembershipRoleCreateWithoutRoleInput[] | Prisma.MembershipRoleUncheckedCreateWithoutRoleInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutRoleInput | Prisma.MembershipRoleCreateOrConnectWithoutRoleInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutRoleInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutRoleInput[];
    createMany?: Prisma.MembershipRoleCreateManyRoleInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutRoleInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutRoleInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutRoleInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutRoleInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipRoleCreateWithoutLocationInput[] | Prisma.MembershipRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipRoleCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.MembershipRoleCreateManyLocationInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipRoleCreateWithoutLocationInput[] | Prisma.MembershipRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipRoleCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.MembershipRoleCreateManyLocationInputEnvelope;
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
};
export type MembershipRoleUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipRoleCreateWithoutLocationInput[] | Prisma.MembershipRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipRoleCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutLocationInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.MembershipRoleCreateManyLocationInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutLocationInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutLocationInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput> | Prisma.MembershipRoleCreateWithoutLocationInput[] | Prisma.MembershipRoleUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.MembershipRoleCreateOrConnectWithoutLocationInput | Prisma.MembershipRoleCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.MembershipRoleUpsertWithWhereUniqueWithoutLocationInput | Prisma.MembershipRoleUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.MembershipRoleCreateManyLocationInputEnvelope;
    set?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    disconnect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    delete?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    connect?: Prisma.MembershipRoleWhereUniqueInput | Prisma.MembershipRoleWhereUniqueInput[];
    update?: Prisma.MembershipRoleUpdateWithWhereUniqueWithoutLocationInput | Prisma.MembershipRoleUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.MembershipRoleUpdateManyWithWhereWithoutLocationInput | Prisma.MembershipRoleUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
};
export type MembershipRoleCreateWithoutMembershipInput = {
    id?: string;
    createdAt?: Date | string;
    role: Prisma.RoleCreateNestedOneWithoutMembershipRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipRolesInput;
};
export type MembershipRoleUncheckedCreateWithoutMembershipInput = {
    id?: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleCreateOrConnectWithoutMembershipInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput>;
};
export type MembershipRoleCreateManyMembershipInputEnvelope = {
    data: Prisma.MembershipRoleCreateManyMembershipInput | Prisma.MembershipRoleCreateManyMembershipInput[];
    skipDuplicates?: boolean;
};
export type MembershipRoleUpsertWithWhereUniqueWithoutMembershipInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutMembershipInput, Prisma.MembershipRoleUncheckedUpdateWithoutMembershipInput>;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutMembershipInput, Prisma.MembershipRoleUncheckedCreateWithoutMembershipInput>;
};
export type MembershipRoleUpdateWithWhereUniqueWithoutMembershipInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutMembershipInput, Prisma.MembershipRoleUncheckedUpdateWithoutMembershipInput>;
};
export type MembershipRoleUpdateManyWithWhereWithoutMembershipInput = {
    where: Prisma.MembershipRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateManyMutationInput, Prisma.MembershipRoleUncheckedUpdateManyWithoutMembershipInput>;
};
export type MembershipRoleScalarWhereInput = {
    AND?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
    OR?: Prisma.MembershipRoleScalarWhereInput[];
    NOT?: Prisma.MembershipRoleScalarWhereInput | Prisma.MembershipRoleScalarWhereInput[];
    id?: Prisma.StringFilter<"MembershipRole"> | string;
    membershipId?: Prisma.StringFilter<"MembershipRole"> | string;
    roleId?: Prisma.StringFilter<"MembershipRole"> | string;
    locationId?: Prisma.StringNullableFilter<"MembershipRole"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MembershipRole"> | Date | string;
};
export type MembershipRoleCreateWithoutRoleInput = {
    id?: string;
    createdAt?: Date | string;
    membership: Prisma.MembershipCreateNestedOneWithoutRolesInput;
    location?: Prisma.LocationCreateNestedOneWithoutMembershipRolesInput;
};
export type MembershipRoleUncheckedCreateWithoutRoleInput = {
    id?: string;
    membershipId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleCreateOrConnectWithoutRoleInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput>;
};
export type MembershipRoleCreateManyRoleInputEnvelope = {
    data: Prisma.MembershipRoleCreateManyRoleInput | Prisma.MembershipRoleCreateManyRoleInput[];
    skipDuplicates?: boolean;
};
export type MembershipRoleUpsertWithWhereUniqueWithoutRoleInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutRoleInput, Prisma.MembershipRoleUncheckedUpdateWithoutRoleInput>;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutRoleInput, Prisma.MembershipRoleUncheckedCreateWithoutRoleInput>;
};
export type MembershipRoleUpdateWithWhereUniqueWithoutRoleInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutRoleInput, Prisma.MembershipRoleUncheckedUpdateWithoutRoleInput>;
};
export type MembershipRoleUpdateManyWithWhereWithoutRoleInput = {
    where: Prisma.MembershipRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateManyMutationInput, Prisma.MembershipRoleUncheckedUpdateManyWithoutRoleInput>;
};
export type MembershipRoleCreateWithoutLocationInput = {
    id?: string;
    createdAt?: Date | string;
    membership: Prisma.MembershipCreateNestedOneWithoutRolesInput;
    role: Prisma.RoleCreateNestedOneWithoutMembershipRolesInput;
};
export type MembershipRoleUncheckedCreateWithoutLocationInput = {
    id?: string;
    membershipId: string;
    roleId: string;
    createdAt?: Date | string;
};
export type MembershipRoleCreateOrConnectWithoutLocationInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput>;
};
export type MembershipRoleCreateManyLocationInputEnvelope = {
    data: Prisma.MembershipRoleCreateManyLocationInput | Prisma.MembershipRoleCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type MembershipRoleUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutLocationInput, Prisma.MembershipRoleUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.MembershipRoleCreateWithoutLocationInput, Prisma.MembershipRoleUncheckedCreateWithoutLocationInput>;
};
export type MembershipRoleUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.MembershipRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateWithoutLocationInput, Prisma.MembershipRoleUncheckedUpdateWithoutLocationInput>;
};
export type MembershipRoleUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.MembershipRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipRoleUpdateManyMutationInput, Prisma.MembershipRoleUncheckedUpdateManyWithoutLocationInput>;
};
export type MembershipRoleCreateManyMembershipInput = {
    id?: string;
    roleId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipRolesNestedInput;
};
export type MembershipRoleUncheckedUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleUncheckedUpdateManyWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleCreateManyRoleInput = {
    id?: string;
    membershipId: string;
    locationId?: string | null;
    createdAt?: Date | string;
};
export type MembershipRoleUpdateWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutRolesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutMembershipRolesNestedInput;
};
export type MembershipRoleUncheckedUpdateWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleUncheckedUpdateManyWithoutRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleCreateManyLocationInput = {
    id?: string;
    membershipId: string;
    roleId: string;
    createdAt?: Date | string;
};
export type MembershipRoleUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutRolesNestedInput;
    role?: Prisma.RoleUpdateOneRequiredWithoutMembershipRolesNestedInput;
};
export type MembershipRoleUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    roleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipRoleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    membershipId?: boolean;
    roleId?: boolean;
    locationId?: boolean;
    createdAt?: boolean;
    membership?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    role?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.MembershipRole$locationArgs<ExtArgs>;
}, ExtArgs["result"]["membershipRole"]>;
export type MembershipRoleSelectScalar = {
    id?: boolean;
    membershipId?: boolean;
    roleId?: boolean;
    locationId?: boolean;
    createdAt?: boolean;
};
export type MembershipRoleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "membershipId" | "roleId" | "locationId" | "createdAt", ExtArgs["result"]["membershipRole"]>;
export type MembershipRoleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    membership?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    role?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.MembershipRole$locationArgs<ExtArgs>;
};
export type $MembershipRolePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MembershipRole";
    objects: {
        membership: Prisma.$MembershipPayload<ExtArgs>;
        role: Prisma.$RolePayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        membershipId: string;
        roleId: string;
        locationId: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["membershipRole"]>;
    composites: {};
};
export type MembershipRoleGetPayload<S extends boolean | null | undefined | MembershipRoleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload, S>;
export type MembershipRoleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MembershipRoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MembershipRoleCountAggregateInputType | true;
};
export interface MembershipRoleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MembershipRole'];
        meta: {
            name: 'MembershipRole';
        };
    };
    /**
     * Find zero or one MembershipRole that matches the filter.
     * @param {MembershipRoleFindUniqueArgs} args - Arguments to find a MembershipRole
     * @example
     * // Get one MembershipRole
     * const membershipRole = await prisma.membershipRole.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MembershipRoleFindUniqueArgs>(args: Prisma.SelectSubset<T, MembershipRoleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MembershipRole that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MembershipRoleFindUniqueOrThrowArgs} args - Arguments to find a MembershipRole
     * @example
     * // Get one MembershipRole
     * const membershipRole = await prisma.membershipRole.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MembershipRoleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MembershipRoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipRole that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleFindFirstArgs} args - Arguments to find a MembershipRole
     * @example
     * // Get one MembershipRole
     * const membershipRole = await prisma.membershipRole.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MembershipRoleFindFirstArgs>(args?: Prisma.SelectSubset<T, MembershipRoleFindFirstArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MembershipRole that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleFindFirstOrThrowArgs} args - Arguments to find a MembershipRole
     * @example
     * // Get one MembershipRole
     * const membershipRole = await prisma.membershipRole.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MembershipRoleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MembershipRoleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MembershipRoles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MembershipRoles
     * const membershipRoles = await prisma.membershipRole.findMany()
     *
     * // Get first 10 MembershipRoles
     * const membershipRoles = await prisma.membershipRole.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const membershipRoleWithIdOnly = await prisma.membershipRole.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MembershipRoleFindManyArgs>(args?: Prisma.SelectSubset<T, MembershipRoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MembershipRole.
     * @param {MembershipRoleCreateArgs} args - Arguments to create a MembershipRole.
     * @example
     * // Create one MembershipRole
     * const MembershipRole = await prisma.membershipRole.create({
     *   data: {
     *     // ... data to create a MembershipRole
     *   }
     * })
     *
     */
    create<T extends MembershipRoleCreateArgs>(args: Prisma.SelectSubset<T, MembershipRoleCreateArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MembershipRoles.
     * @param {MembershipRoleCreateManyArgs} args - Arguments to create many MembershipRoles.
     * @example
     * // Create many MembershipRoles
     * const membershipRole = await prisma.membershipRole.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MembershipRoleCreateManyArgs>(args?: Prisma.SelectSubset<T, MembershipRoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a MembershipRole.
     * @param {MembershipRoleDeleteArgs} args - Arguments to delete one MembershipRole.
     * @example
     * // Delete one MembershipRole
     * const MembershipRole = await prisma.membershipRole.delete({
     *   where: {
     *     // ... filter to delete one MembershipRole
     *   }
     * })
     *
     */
    delete<T extends MembershipRoleDeleteArgs>(args: Prisma.SelectSubset<T, MembershipRoleDeleteArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MembershipRole.
     * @param {MembershipRoleUpdateArgs} args - Arguments to update one MembershipRole.
     * @example
     * // Update one MembershipRole
     * const membershipRole = await prisma.membershipRole.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MembershipRoleUpdateArgs>(args: Prisma.SelectSubset<T, MembershipRoleUpdateArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MembershipRoles.
     * @param {MembershipRoleDeleteManyArgs} args - Arguments to filter MembershipRoles to delete.
     * @example
     * // Delete a few MembershipRoles
     * const { count } = await prisma.membershipRole.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MembershipRoleDeleteManyArgs>(args?: Prisma.SelectSubset<T, MembershipRoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MembershipRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MembershipRoles
     * const membershipRole = await prisma.membershipRole.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MembershipRoleUpdateManyArgs>(args: Prisma.SelectSubset<T, MembershipRoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one MembershipRole.
     * @param {MembershipRoleUpsertArgs} args - Arguments to update or create a MembershipRole.
     * @example
     * // Update or create a MembershipRole
     * const membershipRole = await prisma.membershipRole.upsert({
     *   create: {
     *     // ... data to create a MembershipRole
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MembershipRole we want to update
     *   }
     * })
     */
    upsert<T extends MembershipRoleUpsertArgs>(args: Prisma.SelectSubset<T, MembershipRoleUpsertArgs<ExtArgs>>): Prisma.Prisma__MembershipRoleClient<runtime.Types.Result.GetResult<Prisma.$MembershipRolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MembershipRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleCountArgs} args - Arguments to filter MembershipRoles to count.
     * @example
     * // Count the number of MembershipRoles
     * const count = await prisma.membershipRole.count({
     *   where: {
     *     // ... the filter for the MembershipRoles we want to count
     *   }
     * })
    **/
    count<T extends MembershipRoleCountArgs>(args?: Prisma.Subset<T, MembershipRoleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MembershipRoleCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MembershipRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MembershipRoleAggregateArgs>(args: Prisma.Subset<T, MembershipRoleAggregateArgs>): Prisma.PrismaPromise<GetMembershipRoleAggregateType<T>>;
    /**
     * Group by MembershipRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipRoleGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MembershipRoleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MembershipRoleGroupByArgs['orderBy'];
    } : {
        orderBy?: MembershipRoleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MembershipRoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MembershipRole model
     */
    readonly fields: MembershipRoleFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MembershipRole.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MembershipRoleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    membership<T extends Prisma.MembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    role<T extends Prisma.RoleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoleDefaultArgs<ExtArgs>>): Prisma.Prisma__RoleClient<runtime.Types.Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.MembershipRole$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipRole$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MembershipRole model
 */
export interface MembershipRoleFieldRefs {
    readonly id: Prisma.FieldRef<"MembershipRole", 'String'>;
    readonly membershipId: Prisma.FieldRef<"MembershipRole", 'String'>;
    readonly roleId: Prisma.FieldRef<"MembershipRole", 'String'>;
    readonly locationId: Prisma.FieldRef<"MembershipRole", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MembershipRole", 'DateTime'>;
}
/**
 * MembershipRole findUnique
 */
export type MembershipRoleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipRole to fetch.
     */
    where: Prisma.MembershipRoleWhereUniqueInput;
};
/**
 * MembershipRole findUniqueOrThrow
 */
export type MembershipRoleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipRole to fetch.
     */
    where: Prisma.MembershipRoleWhereUniqueInput;
};
/**
 * MembershipRole findFirst
 */
export type MembershipRoleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipRole to fetch.
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipRoles to fetch.
     */
    orderBy?: Prisma.MembershipRoleOrderByWithRelationInput | Prisma.MembershipRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipRoles.
     */
    cursor?: Prisma.MembershipRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipRoles.
     */
    distinct?: Prisma.MembershipRoleScalarFieldEnum | Prisma.MembershipRoleScalarFieldEnum[];
};
/**
 * MembershipRole findFirstOrThrow
 */
export type MembershipRoleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipRole to fetch.
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipRoles to fetch.
     */
    orderBy?: Prisma.MembershipRoleOrderByWithRelationInput | Prisma.MembershipRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MembershipRoles.
     */
    cursor?: Prisma.MembershipRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipRoles.
     */
    distinct?: Prisma.MembershipRoleScalarFieldEnum | Prisma.MembershipRoleScalarFieldEnum[];
};
/**
 * MembershipRole findMany
 */
export type MembershipRoleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MembershipRoles to fetch.
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MembershipRoles to fetch.
     */
    orderBy?: Prisma.MembershipRoleOrderByWithRelationInput | Prisma.MembershipRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MembershipRoles.
     */
    cursor?: Prisma.MembershipRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MembershipRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MembershipRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MembershipRoles.
     */
    distinct?: Prisma.MembershipRoleScalarFieldEnum | Prisma.MembershipRoleScalarFieldEnum[];
};
/**
 * MembershipRole create
 */
export type MembershipRoleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a MembershipRole.
     */
    data: Prisma.XOR<Prisma.MembershipRoleCreateInput, Prisma.MembershipRoleUncheckedCreateInput>;
};
/**
 * MembershipRole createMany
 */
export type MembershipRoleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MembershipRoles.
     */
    data: Prisma.MembershipRoleCreateManyInput | Prisma.MembershipRoleCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MembershipRole update
 */
export type MembershipRoleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a MembershipRole.
     */
    data: Prisma.XOR<Prisma.MembershipRoleUpdateInput, Prisma.MembershipRoleUncheckedUpdateInput>;
    /**
     * Choose, which MembershipRole to update.
     */
    where: Prisma.MembershipRoleWhereUniqueInput;
};
/**
 * MembershipRole updateMany
 */
export type MembershipRoleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MembershipRoles.
     */
    data: Prisma.XOR<Prisma.MembershipRoleUpdateManyMutationInput, Prisma.MembershipRoleUncheckedUpdateManyInput>;
    /**
     * Filter which MembershipRoles to update
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * Limit how many MembershipRoles to update.
     */
    limit?: number;
};
/**
 * MembershipRole upsert
 */
export type MembershipRoleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the MembershipRole to update in case it exists.
     */
    where: Prisma.MembershipRoleWhereUniqueInput;
    /**
     * In case the MembershipRole found by the `where` argument doesn't exist, create a new MembershipRole with this data.
     */
    create: Prisma.XOR<Prisma.MembershipRoleCreateInput, Prisma.MembershipRoleUncheckedCreateInput>;
    /**
     * In case the MembershipRole was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MembershipRoleUpdateInput, Prisma.MembershipRoleUncheckedUpdateInput>;
};
/**
 * MembershipRole delete
 */
export type MembershipRoleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which MembershipRole to delete.
     */
    where: Prisma.MembershipRoleWhereUniqueInput;
};
/**
 * MembershipRole deleteMany
 */
export type MembershipRoleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipRoles to delete
     */
    where?: Prisma.MembershipRoleWhereInput;
    /**
     * Limit how many MembershipRoles to delete.
     */
    limit?: number;
};
/**
 * MembershipRole.location
 */
export type MembershipRole$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * MembershipRole without action
 */
export type MembershipRoleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=MembershipRole.d.ts.map