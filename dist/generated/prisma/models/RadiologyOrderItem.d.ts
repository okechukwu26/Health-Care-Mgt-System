import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model RadiologyOrderItem
 *
 */
export type RadiologyOrderItemModel = runtime.Types.Result.DefaultSelection<Prisma.$RadiologyOrderItemPayload>;
export type AggregateRadiologyOrderItem = {
    _count: RadiologyOrderItemCountAggregateOutputType | null;
    _min: RadiologyOrderItemMinAggregateOutputType | null;
    _max: RadiologyOrderItemMaxAggregateOutputType | null;
};
export type RadiologyOrderItemMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    radiologyOrderId: string | null;
    radiologyTestCatalogId: string | null;
    resultSummary: string | null;
    reportUrl: string | null;
    status: string | null;
    reportedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyOrderItemMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    radiologyOrderId: string | null;
    radiologyTestCatalogId: string | null;
    resultSummary: string | null;
    reportUrl: string | null;
    status: string | null;
    reportedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyOrderItemCountAggregateOutputType = {
    id: number;
    tenantId: number;
    radiologyOrderId: number;
    radiologyTestCatalogId: number;
    resultSummary: number;
    reportUrl: number;
    status: number;
    reportedAt: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type RadiologyOrderItemMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    radiologyOrderId?: true;
    radiologyTestCatalogId?: true;
    resultSummary?: true;
    reportUrl?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyOrderItemMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    radiologyOrderId?: true;
    radiologyTestCatalogId?: true;
    resultSummary?: true;
    reportUrl?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyOrderItemCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    radiologyOrderId?: true;
    radiologyTestCatalogId?: true;
    resultSummary?: true;
    reportUrl?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type RadiologyOrderItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyOrderItem to aggregate.
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrderItems to fetch.
     */
    orderBy?: Prisma.RadiologyOrderItemOrderByWithRelationInput | Prisma.RadiologyOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RadiologyOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RadiologyOrderItems
    **/
    _count?: true | RadiologyOrderItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RadiologyOrderItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RadiologyOrderItemMaxAggregateInputType;
};
export type GetRadiologyOrderItemAggregateType<T extends RadiologyOrderItemAggregateArgs> = {
    [P in keyof T & keyof AggregateRadiologyOrderItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRadiologyOrderItem[P]> : Prisma.GetScalarType<T[P], AggregateRadiologyOrderItem[P]>;
};
export type RadiologyOrderItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderItemWhereInput;
    orderBy?: Prisma.RadiologyOrderItemOrderByWithAggregationInput | Prisma.RadiologyOrderItemOrderByWithAggregationInput[];
    by: Prisma.RadiologyOrderItemScalarFieldEnum[] | Prisma.RadiologyOrderItemScalarFieldEnum;
    having?: Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RadiologyOrderItemCountAggregateInputType | true;
    _min?: RadiologyOrderItemMinAggregateInputType;
    _max?: RadiologyOrderItemMaxAggregateInputType;
};
export type RadiologyOrderItemGroupByOutputType = {
    id: string;
    tenantId: string;
    radiologyOrderId: string;
    radiologyTestCatalogId: string;
    resultSummary: string | null;
    reportUrl: string | null;
    status: string;
    reportedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: RadiologyOrderItemCountAggregateOutputType | null;
    _min: RadiologyOrderItemMinAggregateOutputType | null;
    _max: RadiologyOrderItemMaxAggregateOutputType | null;
};
export type GetRadiologyOrderItemGroupByPayload<T extends RadiologyOrderItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RadiologyOrderItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RadiologyOrderItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RadiologyOrderItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RadiologyOrderItemGroupByOutputType[P]>;
}>>;
export type RadiologyOrderItemWhereInput = {
    AND?: Prisma.RadiologyOrderItemWhereInput | Prisma.RadiologyOrderItemWhereInput[];
    OR?: Prisma.RadiologyOrderItemWhereInput[];
    NOT?: Prisma.RadiologyOrderItemWhereInput | Prisma.RadiologyOrderItemWhereInput[];
    id?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyOrderId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyTestCatalogId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    resultSummary?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    reportUrl?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    status?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    radiologyOrder?: Prisma.XOR<Prisma.RadiologyOrderScalarRelationFilter, Prisma.RadiologyOrderWhereInput>;
    radiologyTestCatalog?: Prisma.XOR<Prisma.RadiologyTestCatalogScalarRelationFilter, Prisma.RadiologyTestCatalogWhereInput>;
};
export type RadiologyOrderItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    radiologyOrderId?: Prisma.SortOrder;
    radiologyTestCatalogId?: Prisma.SortOrder;
    resultSummary?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    radiologyOrder?: Prisma.RadiologyOrderOrderByWithRelationInput;
    radiologyTestCatalog?: Prisma.RadiologyTestCatalogOrderByWithRelationInput;
    _relevance?: Prisma.RadiologyOrderItemOrderByRelevanceInput;
};
export type RadiologyOrderItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RadiologyOrderItemWhereInput | Prisma.RadiologyOrderItemWhereInput[];
    OR?: Prisma.RadiologyOrderItemWhereInput[];
    NOT?: Prisma.RadiologyOrderItemWhereInput | Prisma.RadiologyOrderItemWhereInput[];
    tenantId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyOrderId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyTestCatalogId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    resultSummary?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    reportUrl?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    status?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    radiologyOrder?: Prisma.XOR<Prisma.RadiologyOrderScalarRelationFilter, Prisma.RadiologyOrderWhereInput>;
    radiologyTestCatalog?: Prisma.XOR<Prisma.RadiologyTestCatalogScalarRelationFilter, Prisma.RadiologyTestCatalogWhereInput>;
}, "id">;
export type RadiologyOrderItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    radiologyOrderId?: Prisma.SortOrder;
    radiologyTestCatalogId?: Prisma.SortOrder;
    resultSummary?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RadiologyOrderItemCountOrderByAggregateInput;
    _max?: Prisma.RadiologyOrderItemMaxOrderByAggregateInput;
    _min?: Prisma.RadiologyOrderItemMinOrderByAggregateInput;
};
export type RadiologyOrderItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput | Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput | Prisma.RadiologyOrderItemScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"RadiologyOrderItem"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"RadiologyOrderItem"> | string;
    radiologyOrderId?: Prisma.StringWithAggregatesFilter<"RadiologyOrderItem"> | string;
    radiologyTestCatalogId?: Prisma.StringWithAggregatesFilter<"RadiologyOrderItem"> | string;
    resultSummary?: Prisma.StringNullableWithAggregatesFilter<"RadiologyOrderItem"> | string | null;
    reportUrl?: Prisma.StringNullableWithAggregatesFilter<"RadiologyOrderItem"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"RadiologyOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"RadiologyOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"RadiologyOrderItem"> | Date | string | null;
};
export type RadiologyOrderItemCreateInput = {
    id?: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrderItemsInput;
    radiologyOrder: Prisma.RadiologyOrderCreateNestedOneWithoutItemsInput;
    radiologyTestCatalog: Prisma.RadiologyTestCatalogCreateNestedOneWithoutOrderItemsInput;
};
export type RadiologyOrderItemUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    radiologyOrderId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrderItemsNestedInput;
    radiologyOrder?: Prisma.RadiologyOrderUpdateOneRequiredWithoutItemsNestedInput;
    radiologyTestCatalog?: Prisma.RadiologyTestCatalogUpdateOneRequiredWithoutOrderItemsNestedInput;
};
export type RadiologyOrderItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemCreateManyInput = {
    id?: string;
    tenantId: string;
    radiologyOrderId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemListRelationFilter = {
    every?: Prisma.RadiologyOrderItemWhereInput;
    some?: Prisma.RadiologyOrderItemWhereInput;
    none?: Prisma.RadiologyOrderItemWhereInput;
};
export type RadiologyOrderItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RadiologyOrderItemOrderByRelevanceInput = {
    fields: Prisma.RadiologyOrderItemOrderByRelevanceFieldEnum | Prisma.RadiologyOrderItemOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type RadiologyOrderItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    radiologyOrderId?: Prisma.SortOrder;
    radiologyTestCatalogId?: Prisma.SortOrder;
    resultSummary?: Prisma.SortOrder;
    reportUrl?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    radiologyOrderId?: Prisma.SortOrder;
    radiologyTestCatalogId?: Prisma.SortOrder;
    resultSummary?: Prisma.SortOrder;
    reportUrl?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    radiologyOrderId?: Prisma.SortOrder;
    radiologyTestCatalogId?: Prisma.SortOrder;
    resultSummary?: Prisma.SortOrder;
    reportUrl?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyOrderItemCreateNestedManyWithoutRadiologyOrderInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyOrderInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyOrderInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyOrderInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUpdateManyWithoutRadiologyOrderNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyOrderInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyOrderInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyOrderInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyOrderInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyOrderInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyOrderInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyOrderInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyOrderInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyOrderInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemCreateNestedManyWithoutRadiologyTestCatalogInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyTestCatalogInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUpdateManyWithoutRadiologyTestCatalogNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyTestCatalogInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyTestCatalogInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyTestCatalogInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyTestCatalogNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput> | Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyTestCatalogInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyTestCatalogInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyTestCatalogInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyTestCatalogInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderItemCreateWithoutTenantInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderItemCreateWithoutTenantInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
};
export type RadiologyOrderItemUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderItemCreateWithoutTenantInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput> | Prisma.RadiologyOrderItemCreateWithoutTenantInput[] | Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput | Prisma.RadiologyOrderItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyOrderItemCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    disconnect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    delete?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    connect?: Prisma.RadiologyOrderItemWhereUniqueInput | Prisma.RadiologyOrderItemWhereUniqueInput[];
    update?: Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyOrderItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyOrderItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
};
export type RadiologyOrderItemCreateWithoutRadiologyOrderInput = {
    id?: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrderItemsInput;
    radiologyTestCatalog: Prisma.RadiologyTestCatalogCreateNestedOneWithoutOrderItemsInput;
};
export type RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput = {
    id?: string;
    tenantId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemCreateOrConnectWithoutRadiologyOrderInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput>;
};
export type RadiologyOrderItemCreateManyRadiologyOrderInputEnvelope = {
    data: Prisma.RadiologyOrderItemCreateManyRadiologyOrderInput | Prisma.RadiologyOrderItemCreateManyRadiologyOrderInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyOrderInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutRadiologyOrderInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyOrderInput>;
};
export type RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyOrderInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutRadiologyOrderInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutRadiologyOrderInput>;
};
export type RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyOrderInput = {
    where: Prisma.RadiologyOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateManyMutationInput, Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderInput>;
};
export type RadiologyOrderItemScalarWhereInput = {
    AND?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
    OR?: Prisma.RadiologyOrderItemScalarWhereInput[];
    NOT?: Prisma.RadiologyOrderItemScalarWhereInput | Prisma.RadiologyOrderItemScalarWhereInput[];
    id?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyOrderId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    radiologyTestCatalogId?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    resultSummary?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    reportUrl?: Prisma.StringNullableFilter<"RadiologyOrderItem"> | string | null;
    status?: Prisma.StringFilter<"RadiologyOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyOrderItem"> | Date | string | null;
};
export type RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput = {
    id?: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyOrderItemsInput;
    radiologyOrder: Prisma.RadiologyOrderCreateNestedOneWithoutItemsInput;
};
export type RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput = {
    id?: string;
    tenantId: string;
    radiologyOrderId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemCreateOrConnectWithoutRadiologyTestCatalogInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput>;
};
export type RadiologyOrderItemCreateManyRadiologyTestCatalogInputEnvelope = {
    data: Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInput | Prisma.RadiologyOrderItemCreateManyRadiologyTestCatalogInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderItemUpsertWithWhereUniqueWithoutRadiologyTestCatalogInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutRadiologyTestCatalogInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutRadiologyTestCatalogInput>;
};
export type RadiologyOrderItemUpdateWithWhereUniqueWithoutRadiologyTestCatalogInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutRadiologyTestCatalogInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutRadiologyTestCatalogInput>;
};
export type RadiologyOrderItemUpdateManyWithWhereWithoutRadiologyTestCatalogInput = {
    where: Prisma.RadiologyOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateManyMutationInput, Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyTestCatalogInput>;
};
export type RadiologyOrderItemCreateWithoutTenantInput = {
    id?: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    radiologyOrder: Prisma.RadiologyOrderCreateNestedOneWithoutItemsInput;
    radiologyTestCatalog: Prisma.RadiologyTestCatalogCreateNestedOneWithoutOrderItemsInput;
};
export type RadiologyOrderItemUncheckedCreateWithoutTenantInput = {
    id?: string;
    radiologyOrderId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemCreateOrConnectWithoutTenantInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput>;
};
export type RadiologyOrderItemCreateManyTenantInputEnvelope = {
    data: Prisma.RadiologyOrderItemCreateManyTenantInput | Prisma.RadiologyOrderItemCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type RadiologyOrderItemUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedCreateWithoutTenantInput>;
};
export type RadiologyOrderItemUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateWithoutTenantInput, Prisma.RadiologyOrderItemUncheckedUpdateWithoutTenantInput>;
};
export type RadiologyOrderItemUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.RadiologyOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateManyMutationInput, Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutTenantInput>;
};
export type RadiologyOrderItemCreateManyRadiologyOrderInput = {
    id?: string;
    tenantId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemUpdateWithoutRadiologyOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrderItemsNestedInput;
    radiologyTestCatalog?: Prisma.RadiologyTestCatalogUpdateOneRequiredWithoutOrderItemsNestedInput;
};
export type RadiologyOrderItemUncheckedUpdateWithoutRadiologyOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemCreateManyRadiologyTestCatalogInput = {
    id?: string;
    tenantId: string;
    radiologyOrderId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemUpdateWithoutRadiologyTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyOrderItemsNestedInput;
    radiologyOrder?: Prisma.RadiologyOrderUpdateOneRequiredWithoutItemsNestedInput;
};
export type RadiologyOrderItemUncheckedUpdateWithoutRadiologyTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemCreateManyTenantInput = {
    id?: string;
    radiologyOrderId: string;
    radiologyTestCatalogId: string;
    resultSummary?: string | null;
    reportUrl?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyOrderItemUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    radiologyOrder?: Prisma.RadiologyOrderUpdateOneRequiredWithoutItemsNestedInput;
    radiologyTestCatalog?: Prisma.RadiologyTestCatalogUpdateOneRequiredWithoutOrderItemsNestedInput;
};
export type RadiologyOrderItemUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    radiologyTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    resultSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyOrderItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    radiologyOrderId?: boolean;
    radiologyTestCatalogId?: boolean;
    resultSummary?: boolean;
    reportUrl?: boolean;
    status?: boolean;
    reportedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    radiologyOrder?: boolean | Prisma.RadiologyOrderDefaultArgs<ExtArgs>;
    radiologyTestCatalog?: boolean | Prisma.RadiologyTestCatalogDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["radiologyOrderItem"]>;
export type RadiologyOrderItemSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    radiologyOrderId?: boolean;
    radiologyTestCatalogId?: boolean;
    resultSummary?: boolean;
    reportUrl?: boolean;
    status?: boolean;
    reportedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type RadiologyOrderItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "radiologyOrderId" | "radiologyTestCatalogId" | "resultSummary" | "reportUrl" | "status" | "reportedAt" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["radiologyOrderItem"]>;
export type RadiologyOrderItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    radiologyOrder?: boolean | Prisma.RadiologyOrderDefaultArgs<ExtArgs>;
    radiologyTestCatalog?: boolean | Prisma.RadiologyTestCatalogDefaultArgs<ExtArgs>;
};
export type $RadiologyOrderItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RadiologyOrderItem";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        radiologyOrder: Prisma.$RadiologyOrderPayload<ExtArgs>;
        radiologyTestCatalog: Prisma.$RadiologyTestCatalogPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        radiologyOrderId: string;
        radiologyTestCatalogId: string;
        resultSummary: string | null;
        reportUrl: string | null;
        status: string;
        reportedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["radiologyOrderItem"]>;
    composites: {};
};
export type RadiologyOrderItemGetPayload<S extends boolean | null | undefined | RadiologyOrderItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload, S>;
export type RadiologyOrderItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RadiologyOrderItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RadiologyOrderItemCountAggregateInputType | true;
};
export interface RadiologyOrderItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RadiologyOrderItem'];
        meta: {
            name: 'RadiologyOrderItem';
        };
    };
    /**
     * Find zero or one RadiologyOrderItem that matches the filter.
     * @param {RadiologyOrderItemFindUniqueArgs} args - Arguments to find a RadiologyOrderItem
     * @example
     * // Get one RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RadiologyOrderItemFindUniqueArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one RadiologyOrderItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RadiologyOrderItemFindUniqueOrThrowArgs} args - Arguments to find a RadiologyOrderItem
     * @example
     * // Get one RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RadiologyOrderItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyOrderItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemFindFirstArgs} args - Arguments to find a RadiologyOrderItem
     * @example
     * // Get one RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RadiologyOrderItemFindFirstArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyOrderItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemFindFirstOrThrowArgs} args - Arguments to find a RadiologyOrderItem
     * @example
     * // Get one RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RadiologyOrderItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more RadiologyOrderItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RadiologyOrderItems
     * const radiologyOrderItems = await prisma.radiologyOrderItem.findMany()
     *
     * // Get first 10 RadiologyOrderItems
     * const radiologyOrderItems = await prisma.radiologyOrderItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const radiologyOrderItemWithIdOnly = await prisma.radiologyOrderItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RadiologyOrderItemFindManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a RadiologyOrderItem.
     * @param {RadiologyOrderItemCreateArgs} args - Arguments to create a RadiologyOrderItem.
     * @example
     * // Create one RadiologyOrderItem
     * const RadiologyOrderItem = await prisma.radiologyOrderItem.create({
     *   data: {
     *     // ... data to create a RadiologyOrderItem
     *   }
     * })
     *
     */
    create<T extends RadiologyOrderItemCreateArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemCreateArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many RadiologyOrderItems.
     * @param {RadiologyOrderItemCreateManyArgs} args - Arguments to create many RadiologyOrderItems.
     * @example
     * // Create many RadiologyOrderItems
     * const radiologyOrderItem = await prisma.radiologyOrderItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RadiologyOrderItemCreateManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a RadiologyOrderItem.
     * @param {RadiologyOrderItemDeleteArgs} args - Arguments to delete one RadiologyOrderItem.
     * @example
     * // Delete one RadiologyOrderItem
     * const RadiologyOrderItem = await prisma.radiologyOrderItem.delete({
     *   where: {
     *     // ... filter to delete one RadiologyOrderItem
     *   }
     * })
     *
     */
    delete<T extends RadiologyOrderItemDeleteArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemDeleteArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one RadiologyOrderItem.
     * @param {RadiologyOrderItemUpdateArgs} args - Arguments to update one RadiologyOrderItem.
     * @example
     * // Update one RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RadiologyOrderItemUpdateArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemUpdateArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more RadiologyOrderItems.
     * @param {RadiologyOrderItemDeleteManyArgs} args - Arguments to filter RadiologyOrderItems to delete.
     * @example
     * // Delete a few RadiologyOrderItems
     * const { count } = await prisma.radiologyOrderItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RadiologyOrderItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, RadiologyOrderItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RadiologyOrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RadiologyOrderItems
     * const radiologyOrderItem = await prisma.radiologyOrderItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RadiologyOrderItemUpdateManyArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one RadiologyOrderItem.
     * @param {RadiologyOrderItemUpsertArgs} args - Arguments to update or create a RadiologyOrderItem.
     * @example
     * // Update or create a RadiologyOrderItem
     * const radiologyOrderItem = await prisma.radiologyOrderItem.upsert({
     *   create: {
     *     // ... data to create a RadiologyOrderItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RadiologyOrderItem we want to update
     *   }
     * })
     */
    upsert<T extends RadiologyOrderItemUpsertArgs>(args: Prisma.SelectSubset<T, RadiologyOrderItemUpsertArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderItemClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of RadiologyOrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemCountArgs} args - Arguments to filter RadiologyOrderItems to count.
     * @example
     * // Count the number of RadiologyOrderItems
     * const count = await prisma.radiologyOrderItem.count({
     *   where: {
     *     // ... the filter for the RadiologyOrderItems we want to count
     *   }
     * })
    **/
    count<T extends RadiologyOrderItemCountArgs>(args?: Prisma.Subset<T, RadiologyOrderItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RadiologyOrderItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a RadiologyOrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RadiologyOrderItemAggregateArgs>(args: Prisma.Subset<T, RadiologyOrderItemAggregateArgs>): Prisma.PrismaPromise<GetRadiologyOrderItemAggregateType<T>>;
    /**
     * Group by RadiologyOrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyOrderItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RadiologyOrderItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RadiologyOrderItemGroupByArgs['orderBy'];
    } : {
        orderBy?: RadiologyOrderItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RadiologyOrderItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRadiologyOrderItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RadiologyOrderItem model
     */
    readonly fields: RadiologyOrderItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for RadiologyOrderItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RadiologyOrderItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    radiologyOrder<T extends Prisma.RadiologyOrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RadiologyOrderDefaultArgs<ExtArgs>>): Prisma.Prisma__RadiologyOrderClient<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    radiologyTestCatalog<T extends Prisma.RadiologyTestCatalogDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RadiologyTestCatalogDefaultArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the RadiologyOrderItem model
 */
export interface RadiologyOrderItemFieldRefs {
    readonly id: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly tenantId: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly radiologyOrderId: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly radiologyTestCatalogId: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly resultSummary: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly reportUrl: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly status: Prisma.FieldRef<"RadiologyOrderItem", 'String'>;
    readonly reportedAt: Prisma.FieldRef<"RadiologyOrderItem", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"RadiologyOrderItem", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"RadiologyOrderItem", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"RadiologyOrderItem", 'DateTime'>;
}
/**
 * RadiologyOrderItem findUnique
 */
export type RadiologyOrderItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrderItem to fetch.
     */
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
};
/**
 * RadiologyOrderItem findUniqueOrThrow
 */
export type RadiologyOrderItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrderItem to fetch.
     */
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
};
/**
 * RadiologyOrderItem findFirst
 */
export type RadiologyOrderItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrderItem to fetch.
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrderItems to fetch.
     */
    orderBy?: Prisma.RadiologyOrderItemOrderByWithRelationInput | Prisma.RadiologyOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyOrderItems.
     */
    cursor?: Prisma.RadiologyOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrderItems.
     */
    distinct?: Prisma.RadiologyOrderItemScalarFieldEnum | Prisma.RadiologyOrderItemScalarFieldEnum[];
};
/**
 * RadiologyOrderItem findFirstOrThrow
 */
export type RadiologyOrderItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrderItem to fetch.
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrderItems to fetch.
     */
    orderBy?: Prisma.RadiologyOrderItemOrderByWithRelationInput | Prisma.RadiologyOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyOrderItems.
     */
    cursor?: Prisma.RadiologyOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrderItems.
     */
    distinct?: Prisma.RadiologyOrderItemScalarFieldEnum | Prisma.RadiologyOrderItemScalarFieldEnum[];
};
/**
 * RadiologyOrderItem findMany
 */
export type RadiologyOrderItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyOrderItems to fetch.
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyOrderItems to fetch.
     */
    orderBy?: Prisma.RadiologyOrderItemOrderByWithRelationInput | Prisma.RadiologyOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RadiologyOrderItems.
     */
    cursor?: Prisma.RadiologyOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyOrderItems.
     */
    distinct?: Prisma.RadiologyOrderItemScalarFieldEnum | Prisma.RadiologyOrderItemScalarFieldEnum[];
};
/**
 * RadiologyOrderItem create
 */
export type RadiologyOrderItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a RadiologyOrderItem.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderItemCreateInput, Prisma.RadiologyOrderItemUncheckedCreateInput>;
};
/**
 * RadiologyOrderItem createMany
 */
export type RadiologyOrderItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many RadiologyOrderItems.
     */
    data: Prisma.RadiologyOrderItemCreateManyInput | Prisma.RadiologyOrderItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * RadiologyOrderItem update
 */
export type RadiologyOrderItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a RadiologyOrderItem.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateInput, Prisma.RadiologyOrderItemUncheckedUpdateInput>;
    /**
     * Choose, which RadiologyOrderItem to update.
     */
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
};
/**
 * RadiologyOrderItem updateMany
 */
export type RadiologyOrderItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update RadiologyOrderItems.
     */
    data: Prisma.XOR<Prisma.RadiologyOrderItemUpdateManyMutationInput, Prisma.RadiologyOrderItemUncheckedUpdateManyInput>;
    /**
     * Filter which RadiologyOrderItems to update
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * Limit how many RadiologyOrderItems to update.
     */
    limit?: number;
};
/**
 * RadiologyOrderItem upsert
 */
export type RadiologyOrderItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the RadiologyOrderItem to update in case it exists.
     */
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
    /**
     * In case the RadiologyOrderItem found by the `where` argument doesn't exist, create a new RadiologyOrderItem with this data.
     */
    create: Prisma.XOR<Prisma.RadiologyOrderItemCreateInput, Prisma.RadiologyOrderItemUncheckedCreateInput>;
    /**
     * In case the RadiologyOrderItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RadiologyOrderItemUpdateInput, Prisma.RadiologyOrderItemUncheckedUpdateInput>;
};
/**
 * RadiologyOrderItem delete
 */
export type RadiologyOrderItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which RadiologyOrderItem to delete.
     */
    where: Prisma.RadiologyOrderItemWhereUniqueInput;
};
/**
 * RadiologyOrderItem deleteMany
 */
export type RadiologyOrderItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyOrderItems to delete
     */
    where?: Prisma.RadiologyOrderItemWhereInput;
    /**
     * Limit how many RadiologyOrderItems to delete.
     */
    limit?: number;
};
/**
 * RadiologyOrderItem without action
 */
export type RadiologyOrderItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=RadiologyOrderItem.d.ts.map