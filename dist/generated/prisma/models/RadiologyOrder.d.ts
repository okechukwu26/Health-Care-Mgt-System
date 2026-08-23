import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model RadiologyOrder
 *
 */
export type RadiologyOrderModel = runtime.Types.Result.DefaultSelection<Prisma.$RadiologyOrderPayload>;
export type AggregateRadiologyOrder = {
    _count: RadiologyOrderCountAggregateOutputType | null;
    _min: RadiologyOrderMinAggregateOutputType | null;
    _max: RadiologyOrderMaxAggregateOutputType | null;
};
export type RadiologyOrderMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    orderedById: string | null;
    locationId: string | null;
    status: string | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyOrderMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    orderedById: string | null;
    locationId: string | null;
    status: string | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyOrderCountAggregateOutputType = {
    id: number;
    tenantId: number;
    encounterId: number;
    orderedById: number;
    locationId: number;
    status: number;
    notes: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type RadiologyOrderMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    orderedById?: true;
    locationId?: true;
    status?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyOrderMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    orderedById?: true;
    locationId?: true;
    status?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyOrderCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    orderedById?: true;
    locationId?: true;
    status?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type RadiologyOrderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyOrder to aggregate.
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrders to fetch.
     */
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RadiologyOrders
    **/
    _count?: true | RadiologyOrderCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RadiologyOrderMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RadiologyOrderMaxAggregateInputType;
};
export type GetRadiologyOrderAggregateType<T extends RadiologyOrderAggregateArgs> = {
    [P in keyof T & keyof AggregateRadiologyOrder]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRadiologyOrder[P]> : Prisma.GetScalarType<T[P], AggregateRadiologyOrder[P]>;
};
export type RadiologyOrderGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderWhereInput;
    orderBy?: Prisma.RadiologyOrderOrderByWithAggregationInput | Prisma.RadiologyOrderOrderByWithAggregationInput[];
    by: Prisma.RadiologyOrderScalarFieldEnum[] | Prisma.RadiologyOrderScalarFieldEnum;
    having?: Prisma.RadiologyOrderScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RadiologyOrderCountAggregateInputType | true;
    _min?: RadiologyOrderMinAggregateInputType;
    _max?: RadiologyOrderMaxAggregateInputType;
};
export type RadiologyOrderGroupByOutputType = {
    id: string;
    tenantId: string;
    encounterId: string;
    orderedById: string | null;
    locationId: string;
    status: string;
    notes: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: RadiologyOrderCountAggregateOutputType | null;
    _min: RadiologyOrderMinAggregateOutputType | null;
    _max: RadiologyOrderMaxAggregateOutputType | null;
};
export type GetRadiologyOrderGroupByPayload<T extends RadiologyOrderGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RadiologyOrderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RadiologyOrderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RadiologyOrderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RadiologyOrderGroupByOutputType[P]>;
}>>;
export type RadiologyOrderWhereInput = {
    AND?: Prisma.RadiologyOrderWhereInput | Prisma.RadiologyOrderWhereInput[];
    OR?: Prisma.RadiologyOrderWhereInput[];
    NOT?: Prisma.RadiologyOrderWhereInput | Prisma.RadiologyOrderWhereInput[];
    id?: Prisma.StringFilter<"RadiologyOrder"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    encounterId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    orderedById?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    locationId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    status?: Prisma.StringFilter<"RadiologyOrder"> | string;
    notes?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrder"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    orderedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    items?: Prisma.RadiologyOrderItemListRelationFilter;
};
export type RadiologyOrderOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    orderedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    orderedBy?: Prisma.UserOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    items?: Prisma.RadiologyOrderItemOrderByRelationAggregateInput;
    _relevance?: Prisma.RadiologyOrderOrderByRelevanceInput;
};
export type RadiologyOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RadiologyOrderWhereInput | Prisma.RadiologyOrderWhereInput[];
    OR?: Prisma.RadiologyOrderWhereInput[];
    NOT?: Prisma.RadiologyOrderWhereInput | Prisma.RadiologyOrderWhereInput[];
    tenantId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    encounterId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    orderedById?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    locationId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    status?: Prisma.StringFilter<"RadiologyOrder"> | string;
    notes?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrder"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    orderedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    items?: Prisma.RadiologyOrderItemListRelationFilter;
}, "id">;
export type RadiologyOrderOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    orderedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RadiologyOrderCountOrderByAggregateInput;
    _max?: Prisma.RadiologyOrderMaxOrderByAggregateInput;
    _min?: Prisma.RadiologyOrderMinOrderByAggregateInput;
};
export type RadiologyOrderScalarWhereWithAggregatesInput = {
    AND?: Prisma.RadiologyOrderScalarWhereWithAggregatesInput | Prisma.RadiologyOrderScalarWhereWithAggregatesInput[];
    OR?: Prisma.RadiologyOrderScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RadiologyOrderScalarWhereWithAggregatesInput | Prisma.RadiologyOrderScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"RadiologyOrder"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"RadiologyOrder"> | string;
    encounterId?: Prisma.StringWithAggregatesFilter<"RadiologyOrder"> | string;
    orderedById?: Prisma.StringNullableWithAggregatesFilter<"RadiologyOrder"> | string | null;
    locationId?: Prisma.StringWithAggregatesFilter<"RadiologyOrder"> | string;
    status?: Prisma.StringWithAggregatesFilter<"RadiologyOrder"> | string;
    notes?: Prisma.StringNullableWithAggregatesFilter<"RadiologyOrder"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyOrder"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyOrder"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"RadiologyOrder"> | Date | string | null;
};
export type RadiologyOrderCreateInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrdersInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutRadiologyOrdersInput;
    orderedBy?: Prisma.UserCreateNestedOneWithoutRadiologyOrdersOrderedInput;
    location: Prisma.LocationCreateNestedOneWithoutRadiologyOrdersInput;
    items?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    orderedBy?: Prisma.UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    items?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderCreateManyInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderListRelationFilter = {
    every?: Prisma.RadiologyOrderWhereInput;
    some?: Prisma.RadiologyOrderWhereInput;
    none?: Prisma.RadiologyOrderWhereInput;
};
export type RadiologyOrderOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RadiologyOrderOrderByRelevanceInput = {
    fields: Prisma.RadiologyOrderOrderByRelevanceFieldEnum | Prisma.RadiologyOrderOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type RadiologyOrderCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    orderedById?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    orderedById?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    orderedById?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderScalarRelationFilter = {
    is?: Prisma.RadiologyOrderWhereInput;
    isNot?: Prisma.RadiologyOrderWhereInput;
};
export type RadiologyOrderCreateNestedManyWithoutOrderedByInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput> | Prisma.RadiologyOrderCreateWithoutOrderedByInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput | Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput[];
    createMany?: Prisma.RadiologyOrderCreateManyOrderedByInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput> | Prisma.RadiologyOrderCreateWithoutOrderedByInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput | Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput[];
    createMany?: Prisma.RadiologyOrderCreateManyOrderedByInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUpdateManyWithoutOrderedByNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput> | Prisma.RadiologyOrderCreateWithoutOrderedByInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput | Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutOrderedByInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutOrderedByInput[];
    createMany?: Prisma.RadiologyOrderCreateManyOrderedByInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutOrderedByInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutOrderedByInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutOrderedByInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutOrderedByInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput> | Prisma.RadiologyOrderCreateWithoutOrderedByInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput | Prisma.RadiologyOrderCreateOrConnectWithoutOrderedByInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutOrderedByInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutOrderedByInput[];
    createMany?: Prisma.RadiologyOrderCreateManyOrderedByInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutOrderedByInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutOrderedByInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutOrderedByInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutOrderedByInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput> | Prisma.RadiologyOrderCreateWithoutEncounterInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput | Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.RadiologyOrderCreateManyEncounterInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput> | Prisma.RadiologyOrderCreateWithoutEncounterInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput | Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.RadiologyOrderCreateManyEncounterInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput> | Prisma.RadiologyOrderCreateWithoutEncounterInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput | Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutEncounterInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.RadiologyOrderCreateManyEncounterInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutEncounterInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutEncounterInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput> | Prisma.RadiologyOrderCreateWithoutEncounterInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput | Prisma.RadiologyOrderCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutEncounterInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.RadiologyOrderCreateManyEncounterInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutEncounterInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutEncounterInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput> | Prisma.RadiologyOrderCreateWithoutLocationInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput | Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.RadiologyOrderCreateManyLocationInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput> | Prisma.RadiologyOrderCreateWithoutLocationInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput | Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.RadiologyOrderCreateManyLocationInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput> | Prisma.RadiologyOrderCreateWithoutLocationInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput | Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutLocationInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.RadiologyOrderCreateManyLocationInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutLocationInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutLocationInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput> | Prisma.RadiologyOrderCreateWithoutLocationInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput | Prisma.RadiologyOrderCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutLocationInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.RadiologyOrderCreateManyLocationInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutLocationInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutLocationInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderCreateNestedOneWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutItemsInput, Prisma.RadiologyOrderUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutItemsInput;
    connect?: Prisma.RadiologyOrderWhereUniqueInput;
};
export type RadiologyOrderUpdateOneRequiredWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutItemsInput, Prisma.RadiologyOrderUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutItemsInput;
    upsert?: Prisma.RadiologyOrderUpsertWithoutItemsInput;
    connect?: Prisma.RadiologyOrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RadiologyOrderUpdateToOneWithWhereWithoutItemsInput, Prisma.RadiologyOrderUpdateWithoutItemsInput>, Prisma.RadiologyOrderUncheckedUpdateWithoutItemsInput>;
};
export type RadiologyOrderCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderCreateWithoutTenantInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderCreateWithoutTenantInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
};
export type RadiologyOrderUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderCreateWithoutTenantInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderCreateWithoutTenantInput[] | Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderWhereUniqueInput | Prisma.RadiologyOrderWhereUniqueInput[];
    update?: Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyOrderUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyOrderUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
};
export type RadiologyOrderCreateWithoutOrderedByInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrdersInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutRadiologyOrdersInput;
    location: Prisma.LocationCreateNestedOneWithoutRadiologyOrdersInput;
    items?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUncheckedCreateWithoutOrderedByInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderCreateOrConnectWithoutOrderedByInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput>;
};
export type RadiologyOrderCreateManyOrderedByInputEnvelope = {
    data: Prisma.RadiologyOrderCreateManyOrderedByInput | Prisma.RadiologyOrderCreateManyOrderedByInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderUpsertWithWhereUniqueWithoutOrderedByInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedUpdateWithoutOrderedByInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedCreateWithoutOrderedByInput>;
};
export type RadiologyOrderUpdateWithWhereUniqueWithoutOrderedByInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutOrderedByInput, Prisma.RadiologyOrderUncheckedUpdateWithoutOrderedByInput>;
};
export type RadiologyOrderUpdateManyWithWhereWithoutOrderedByInput = {
    where: Prisma.RadiologyOrderScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateManyMutationInput, Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByInput>;
};
export type RadiologyOrderScalarWhereInput = {
    AND?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
    OR?: Prisma.RadiologyOrderScalarWhereInput[];
    NOT?: Prisma.RadiologyOrderScalarWhereInput | Prisma.RadiologyOrderScalarWhereInput[];
    id?: Prisma.StringFilter<"RadiologyOrder"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    encounterId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    orderedById?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    locationId?: Prisma.StringFilter<"RadiologyOrder"> | string;
    status?: Prisma.StringFilter<"RadiologyOrder"> | string;
    notes?: Prisma.StringNullableFilter<"RadiologyOrder"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrder"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrder"> | Date | string | null;
};
export type RadiologyOrderCreateWithoutEncounterInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrdersInput;
    orderedBy?: Prisma.UserCreateNestedOneWithoutRadiologyOrdersOrderedInput;
    location: Prisma.LocationCreateNestedOneWithoutRadiologyOrdersInput;
    items?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderCreateOrConnectWithoutEncounterInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput>;
};
export type RadiologyOrderCreateManyEncounterInputEnvelope = {
    data: Prisma.RadiologyOrderCreateManyEncounterInput | Prisma.RadiologyOrderCreateManyEncounterInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderUpsertWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedCreateWithoutEncounterInput>;
};
export type RadiologyOrderUpdateWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutEncounterInput, Prisma.RadiologyOrderUncheckedUpdateWithoutEncounterInput>;
};
export type RadiologyOrderUpdateManyWithWhereWithoutEncounterInput = {
    where: Prisma.RadiologyOrderScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateManyMutationInput, Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterInput>;
};
export type RadiologyOrderCreateWithoutLocationInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrdersInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutRadiologyOrdersInput;
    orderedBy?: Prisma.UserCreateNestedOneWithoutRadiologyOrdersOrderedInput;
    items?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    orderedById?: string | null;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderCreateOrConnectWithoutLocationInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput>;
};
export type RadiologyOrderCreateManyLocationInputEnvelope = {
    data: Prisma.RadiologyOrderCreateManyLocationInput | Prisma.RadiologyOrderCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutLocationInput, Prisma.RadiologyOrderUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutLocationInput, Prisma.RadiologyOrderUncheckedCreateWithoutLocationInput>;
};
export type RadiologyOrderUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutLocationInput, Prisma.RadiologyOrderUncheckedUpdateWithoutLocationInput>;
};
export type RadiologyOrderUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.RadiologyOrderScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateManyMutationInput, Prisma.RadiologyOrderUncheckedUpdateManyWithoutLocationInput>;
};
export type RadiologyOrderCreateWithoutItemsInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrdersInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutRadiologyOrdersInput;
    orderedBy?: Prisma.UserCreateNestedOneWithoutRadiologyOrdersOrderedInput;
    location: Prisma.LocationCreateNestedOneWithoutRadiologyOrdersInput;
};
export type RadiologyOrderUncheckedCreateWithoutItemsInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderCreateOrConnectWithoutItemsInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutItemsInput, Prisma.RadiologyOrderUncheckedCreateWithoutItemsInput>;
};
export type RadiologyOrderUpsertWithoutItemsInput = {
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutItemsInput, Prisma.RadiologyOrderUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutItemsInput, Prisma.RadiologyOrderUncheckedCreateWithoutItemsInput>;
    where?: Prisma.RadiologyOrderWhereInput;
};
export type RadiologyOrderUpdateToOneWithWhereWithoutItemsInput = {
    where?: Prisma.RadiologyOrderWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutItemsInput, Prisma.RadiologyOrderUncheckedUpdateWithoutItemsInput>;
};
export type RadiologyOrderUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    orderedBy?: Prisma.UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
};
export type RadiologyOrderUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderCreateWithoutTenantInput = {
    id?: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter: Prisma.EncounterCreateNestedOneWithoutRadiologyOrdersInput;
    orderedBy?: Prisma.UserCreateNestedOneWithoutRadiologyOrdersOrderedInput;
    location: Prisma.LocationCreateNestedOneWithoutRadiologyOrdersInput;
    items?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderUncheckedCreateWithoutTenantInput = {
    id?: string;
    encounterId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput;
};
export type RadiologyOrderCreateOrConnectWithoutTenantInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput>;
};
export type RadiologyOrderCreateManyTenantInputEnvelope = {
    data: Prisma.RadiologyOrderCreateManyTenantInput | Prisma.RadiologyOrderCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutTenantInput, Prisma.RadiologyOrderUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderCreateWithoutTenantInput, Prisma.RadiologyOrderUncheckedCreateWithoutTenantInput>;
};
export type RadiologyOrderUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyOrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateWithoutTenantInput, Prisma.RadiologyOrderUncheckedUpdateWithoutTenantInput>;
};
export type RadiologyOrderUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.RadiologyOrderScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateManyMutationInput, Prisma.RadiologyOrderUncheckedUpdateManyWithoutTenantInput>;
};
export type RadiologyOrderCreateManyOrderedByInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderUpdateWithoutOrderedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    items?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateWithoutOrderedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateManyWithoutOrderedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderCreateManyEncounterInput = {
    id?: string;
    tenantId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    orderedBy?: Prisma.UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    items?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateManyWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    orderedById?: string | null;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    orderedBy?: Prisma.UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput;
    items?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderCreateManyTenantInput = {
    id?: string;
    encounterId: string;
    orderedById?: string | null;
    locationId: string;
    status?: string;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    orderedBy?: Prisma.UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutRadiologyOrdersNestedInput;
    items?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput;
};
export type RadiologyOrderUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type RadiologyOrderCountOutputType
 */
export type RadiologyOrderCountOutputType = {
    items: number;
};
export type RadiologyOrderCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | RadiologyOrderCountOutputTypeCountItemsArgs;
};
/**
 * RadiologyOrderCountOutputType without action
 */
export type RadiologyOrderCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyOrderCountOutputType
     */
    select?: Prisma.RadiologyOrderCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RadiologyOrderCountOutputType without action
 */
export type RadiologyOrderCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderItemWhereInput;
};
export type RadiologyOrderSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    orderedById?: boolean;
    locationId?: boolean;
    status?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    orderedBy?: boolean | Prisma.RadiologyOrder$orderedByArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    items?: boolean | Prisma.RadiologyOrder$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RadiologyOrderCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["radiologyOrder"]>;
export type RadiologyOrderSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    orderedById?: boolean;
    locationId?: boolean;
    status?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type RadiologyOrderOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "encounterId" | "orderedById" | "locationId" | "status" | "notes" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["radiologyOrder"]>;
export type RadiologyOrderInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    orderedBy?: boolean | Prisma.RadiologyOrder$orderedByArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    items?: boolean | Prisma.RadiologyOrder$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RadiologyOrderCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $RadiologyOrderPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RadiologyOrder";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        encounter: Prisma.$EncounterPayload<ExtArgs>;
        orderedBy: Prisma.$UserPayload<ExtArgs> | null;
        location: Prisma.$LocationPayload<ExtArgs>;
        items: Prisma.$RadiologyOrderItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        encounterId: string;
        orderedById: string | null;
        locationId: string;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["radiologyOrder"]>;
    composites: {};
};
export type RadiologyOrderGetPayload<S extends boolean | null | undefined | RadiologyOrderDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload, S>;
export type RadiologyOrderCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RadiologyOrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RadiologyOrderCountAggregateInputType | true;
};
export interface RadiologyOrderDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RadiologyOrder'];
        meta: {
            name: 'RadiologyOrder';
        };
    };
    /**
     * Find zero or one RadiologyOrder that matches the filter.
     * @param {RadiologyOrderFindUniqueArgs} args - Arguments to find a RadiologyOrder
     * @example
     * // Get one RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RadiologyOrderFindUniqueArgs>(args: Prisma.SelectSubset<T, RadiologyOrderFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one RadiologyOrder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RadiologyOrderFindUniqueOrThrowArgs} args - Arguments to find a RadiologyOrder
     * @example
     * // Get one RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RadiologyOrderFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RadiologyOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderFindFirstArgs} args - Arguments to find a RadiologyOrder
     * @example
     * // Get one RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RadiologyOrderFindFirstArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderFindFirstArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderFindFirstOrThrowArgs} args - Arguments to find a RadiologyOrder
     * @example
     * // Get one RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RadiologyOrderFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more RadiologyOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RadiologyOrders
     * const radiologyOrders = await prisma.radiologyOrder.findMany()
     *
     * // Get first 10 RadiologyOrders
     * const radiologyOrders = await prisma.radiologyOrder.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const radiologyOrderWithIdOnly = await prisma.radiologyOrder.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RadiologyOrderFindManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a RadiologyOrder.
     * @param {RadiologyOrderCreateArgs} args - Arguments to create a RadiologyOrder.
     * @example
     * // Create one RadiologyOrder
     * const RadiologyOrder = await prisma.radiologyOrder.create({
     *   data: {
     *     // ... data to create a RadiologyOrder
     *   }
     * })
     *
     */
    create<T extends RadiologyOrderCreateArgs>(args: Prisma.SelectSubset<T, RadiologyOrderCreateArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many RadiologyOrders.
     * @param {RadiologyOrderCreateManyArgs} args - Arguments to create many RadiologyOrders.
     * @example
     * // Create many RadiologyOrders
     * const radiologyOrder = await prisma.radiologyOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RadiologyOrderCreateManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a RadiologyOrder.
     * @param {RadiologyOrderDeleteArgs} args - Arguments to delete one RadiologyOrder.
     * @example
     * // Delete one RadiologyOrder
     * const RadiologyOrder = await prisma.radiologyOrder.delete({
     *   where: {
     *     // ... filter to delete one RadiologyOrder
     *   }
     * })
     *
     */
    delete<T extends RadiologyOrderDeleteArgs>(args: Prisma.SelectSubset<T, RadiologyOrderDeleteArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one RadiologyOrder.
     * @param {RadiologyOrderUpdateArgs} args - Arguments to update one RadiologyOrder.
     * @example
     * // Update one RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RadiologyOrderUpdateArgs>(args: Prisma.SelectSubset<T, RadiologyOrderUpdateArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more RadiologyOrders.
     * @param {RadiologyOrderDeleteManyArgs} args - Arguments to filter RadiologyOrders to delete.
     * @example
     * // Delete a few RadiologyOrders
     * const { count } = await prisma.radiologyOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RadiologyOrderDeleteManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RadiologyOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RadiologyOrders
     * const radiologyOrder = await prisma.radiologyOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RadiologyOrderUpdateManyArgs>(args: Prisma.SelectSubset<T, RadiologyOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one RadiologyOrder.
     * @param {RadiologyOrderUpsertArgs} args - Arguments to update or create a RadiologyOrder.
     * @example
     * // Update or create a RadiologyOrder
     * const radiologyOrder = await prisma.radiologyOrder.upsert({
     *   create: {
     *     // ... data to create a RadiologyOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RadiologyOrder we want to update
     *   }
     * })
     */
    upsert<T extends RadiologyOrderUpsertArgs>(args: Prisma.SelectSubset<T, RadiologyOrderUpsertArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of RadiologyOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderCountArgs} args - Arguments to filter RadiologyOrders to count.
     * @example
     * // Count the number of RadiologyOrders
     * const count = await prisma.radiologyOrder.count({
     *   where: {
     *     // ... the filter for the RadiologyOrders we want to count
     *   }
     * })
    **/
    count<T extends RadiologyOrderCountArgs>(args?: Prisma.Subset<T, RadiologyOrderCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RadiologyOrderCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a RadiologyOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RadiologyOrderAggregateArgs>(args: Prisma.Subset<T, RadiologyOrderAggregateArgs>): Prisma.PrismaPromise<GetRadiologyOrderAggregateType<T>>;
    /**
     * Group by RadiologyOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RadiologyOrderGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RadiologyOrderGroupByArgs['orderBy'];
    } : {
        orderBy?: RadiologyOrderGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RadiologyOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRadiologyOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RadiologyOrder model
     */
    readonly fields: RadiologyOrderFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for RadiologyOrder.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RadiologyOrderClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    encounter<T extends Prisma.EncounterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EncounterDefaultArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orderedBy<T extends Prisma.RadiologyOrder$orderedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RadiologyOrder$orderedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    items<T extends Prisma.RadiologyOrder$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RadiologyOrder$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the RadiologyOrder model
 */
export interface RadiologyOrderFieldRefs {
    readonly id: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly tenantId: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly encounterId: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly orderedById: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly locationId: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly status: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly notes: Prisma.FieldRef<"RadiologyOrder", 'String'>;
    readonly createdAt: Prisma.FieldRef<"RadiologyOrder", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"RadiologyOrder", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"RadiologyOrder", 'DateTime'>;
}
/**
 * RadiologyOrder findUnique
 */
export type RadiologyOrderFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrder to fetch.
     */
    where: Prisma.RadiologyOrderWhereUniqueInput;
};
/**
 * RadiologyOrder findUniqueOrThrow
 */
export type RadiologyOrderFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrder to fetch.
     */
    where: Prisma.RadiologyOrderWhereUniqueInput;
};
/**
 * RadiologyOrder findFirst
 */
export type RadiologyOrderFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrder to fetch.
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrders to fetch.
     */
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyOrders.
     */
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrders.
     */
    distinct?: Prisma.RadiologyOrderScalarFieldEnum | Prisma.RadiologyOrderScalarFieldEnum[];
};
/**
 * RadiologyOrder findFirstOrThrow
 */
export type RadiologyOrderFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrder to fetch.
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrders to fetch.
     */
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyOrders.
     */
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrders.
     */
    distinct?: Prisma.RadiologyOrderScalarFieldEnum | Prisma.RadiologyOrderScalarFieldEnum[];
};
/**
 * RadiologyOrder findMany
 */
export type RadiologyOrderFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrders to fetch.
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrders to fetch.
     */
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RadiologyOrders.
     */
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrders.
     */
    distinct?: Prisma.RadiologyOrderScalarFieldEnum | Prisma.RadiologyOrderScalarFieldEnum[];
};
/**
 * RadiologyOrder create
 */
export type RadiologyOrderCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a RadiologyOrder.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderCreateInput, Prisma.RadiologyOrderUncheckedCreateInput>;
};
/**
 * RadiologyOrder createMany
 */
export type RadiologyOrderCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many RadiologyOrders.
     */
    data: Prisma.RadiologyOrderCreateManyInput | Prisma.RadiologyOrderCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * RadiologyOrder update
 */
export type RadiologyOrderUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a RadiologyOrder.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateInput, Prisma.RadiologyOrderUncheckedUpdateInput>;
    /**
     * Choose, which RadiologyOrder to update.
     */
    where: Prisma.RadiologyOrderWhereUniqueInput;
};
/**
 * RadiologyOrder updateMany
 */
export type RadiologyOrderUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update RadiologyOrders.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderUpdateManyMutationInput, Prisma.RadiologyOrderUncheckedUpdateManyInput>;
    /**
     * Filter which RadiologyOrders to update
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * Limit how many RadiologyOrders to update.
     */
    limit?: number;
};
/**
 * RadiologyOrder upsert
 */
export type RadiologyOrderUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the RadiologyOrder to update in case it exists.
     */
    where: Prisma.RadiologyOrderWhereUniqueInput;
    /**
     * In case the RadiologyOrder found by the `where` argument doesn't exist, create a new RadiologyOrder with this data.
     */
    create: Prisma.XOR<Prisma.RadiologyOrderCreateInput, Prisma.RadiologyOrderUncheckedCreateInput>;
    /**
     * In case the RadiologyOrder was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RadiologyOrderUpdateInput, Prisma.RadiologyOrderUncheckedUpdateInput>;
};
/**
 * RadiologyOrder delete
 */
export type RadiologyOrderDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which RadiologyOrder to delete.
     */
    where: Prisma.RadiologyOrderWhereUniqueInput;
};
/**
 * RadiologyOrder deleteMany
 */
export type RadiologyOrderDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyOrders to delete
     */
    where?: Prisma.RadiologyOrderWhereInput;
    /**
     * Limit how many RadiologyOrders to delete.
     */
    limit?: number;
};
/**
 * RadiologyOrder.orderedBy
 */
export type RadiologyOrder$orderedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * RadiologyOrder.items
 */
export type RadiologyOrder$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * RadiologyOrder without action
 */
export type RadiologyOrderDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=RadiologyOrder.d.ts.map