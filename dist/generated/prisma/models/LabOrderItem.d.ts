import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model LabOrderItem
 *
 */
export type LabOrderItemModel = runtime.Types.Result.DefaultSelection<Prisma.$LabOrderItemPayload>;
export type AggregateLabOrderItem = {
    _count: LabOrderItemCountAggregateOutputType | null;
    _min: LabOrderItemMinAggregateOutputType | null;
    _max: LabOrderItemMaxAggregateOutputType | null;
};
export type LabOrderItemMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    labOrderId: string | null;
    labTestCatalogId: string | null;
    result: string | null;
    resultValue: string | null;
    unit: string | null;
    referenceRange: string | null;
    status: string | null;
    reportedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LabOrderItemMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    labOrderId: string | null;
    labTestCatalogId: string | null;
    result: string | null;
    resultValue: string | null;
    unit: string | null;
    referenceRange: string | null;
    status: string | null;
    reportedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LabOrderItemCountAggregateOutputType = {
    id: number;
    tenantId: number;
    labOrderId: number;
    labTestCatalogId: number;
    result: number;
    resultValue: number;
    unit: number;
    referenceRange: number;
    status: number;
    reportedAt: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type LabOrderItemMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    labOrderId?: true;
    labTestCatalogId?: true;
    result?: true;
    resultValue?: true;
    unit?: true;
    referenceRange?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LabOrderItemMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    labOrderId?: true;
    labTestCatalogId?: true;
    result?: true;
    resultValue?: true;
    unit?: true;
    referenceRange?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LabOrderItemCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    labOrderId?: true;
    labTestCatalogId?: true;
    result?: true;
    resultValue?: true;
    unit?: true;
    referenceRange?: true;
    status?: true;
    reportedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type LabOrderItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which LabOrderItem to aggregate.
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabOrderItems to fetch.
     */
    orderBy?: Prisma.LabOrderItemOrderByWithRelationInput | Prisma.LabOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.LabOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned LabOrderItems
    **/
    _count?: true | LabOrderItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: LabOrderItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: LabOrderItemMaxAggregateInputType;
};
export type GetLabOrderItemAggregateType<T extends LabOrderItemAggregateArgs> = {
    [P in keyof T & keyof AggregateLabOrderItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLabOrderItem[P]> : Prisma.GetScalarType<T[P], AggregateLabOrderItem[P]>;
};
export type LabOrderItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderItemWhereInput;
    orderBy?: Prisma.LabOrderItemOrderByWithAggregationInput | Prisma.LabOrderItemOrderByWithAggregationInput[];
    by: Prisma.LabOrderItemScalarFieldEnum[] | Prisma.LabOrderItemScalarFieldEnum;
    having?: Prisma.LabOrderItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LabOrderItemCountAggregateInputType | true;
    _min?: LabOrderItemMinAggregateInputType;
    _max?: LabOrderItemMaxAggregateInputType;
};
export type LabOrderItemGroupByOutputType = {
    id: string;
    tenantId: string;
    labOrderId: string;
    labTestCatalogId: string;
    result: string | null;
    resultValue: string | null;
    unit: string | null;
    referenceRange: string | null;
    status: string;
    reportedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: LabOrderItemCountAggregateOutputType | null;
    _min: LabOrderItemMinAggregateOutputType | null;
    _max: LabOrderItemMaxAggregateOutputType | null;
};
export type GetLabOrderItemGroupByPayload<T extends LabOrderItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LabOrderItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LabOrderItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LabOrderItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LabOrderItemGroupByOutputType[P]>;
}>>;
export type LabOrderItemWhereInput = {
    AND?: Prisma.LabOrderItemWhereInput | Prisma.LabOrderItemWhereInput[];
    OR?: Prisma.LabOrderItemWhereInput[];
    NOT?: Prisma.LabOrderItemWhereInput | Prisma.LabOrderItemWhereInput[];
    id?: Prisma.StringFilter<"LabOrderItem"> | string;
    tenantId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labOrderId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labTestCatalogId?: Prisma.StringFilter<"LabOrderItem"> | string;
    result?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    resultValue?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    unit?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    referenceRange?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    status?: Prisma.StringFilter<"LabOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    labOrder?: Prisma.XOR<Prisma.LabOrderScalarRelationFilter, Prisma.LabOrderWhereInput>;
    labTestCatalog?: Prisma.XOR<Prisma.LabTestCatalogScalarRelationFilter, Prisma.LabTestCatalogWhereInput>;
};
export type LabOrderItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    labOrderId?: Prisma.SortOrder;
    labTestCatalogId?: Prisma.SortOrder;
    result?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultValue?: Prisma.SortOrderInput | Prisma.SortOrder;
    unit?: Prisma.SortOrderInput | Prisma.SortOrder;
    referenceRange?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    labOrder?: Prisma.LabOrderOrderByWithRelationInput;
    labTestCatalog?: Prisma.LabTestCatalogOrderByWithRelationInput;
    _relevance?: Prisma.LabOrderItemOrderByRelevanceInput;
};
export type LabOrderItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.LabOrderItemWhereInput | Prisma.LabOrderItemWhereInput[];
    OR?: Prisma.LabOrderItemWhereInput[];
    NOT?: Prisma.LabOrderItemWhereInput | Prisma.LabOrderItemWhereInput[];
    tenantId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labOrderId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labTestCatalogId?: Prisma.StringFilter<"LabOrderItem"> | string;
    result?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    resultValue?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    unit?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    referenceRange?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    status?: Prisma.StringFilter<"LabOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    labOrder?: Prisma.XOR<Prisma.LabOrderScalarRelationFilter, Prisma.LabOrderWhereInput>;
    labTestCatalog?: Prisma.XOR<Prisma.LabTestCatalogScalarRelationFilter, Prisma.LabTestCatalogWhereInput>;
}, "id">;
export type LabOrderItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    labOrderId?: Prisma.SortOrder;
    labTestCatalogId?: Prisma.SortOrder;
    result?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultValue?: Prisma.SortOrderInput | Prisma.SortOrder;
    unit?: Prisma.SortOrderInput | Prisma.SortOrder;
    referenceRange?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.LabOrderItemCountOrderByAggregateInput;
    _max?: Prisma.LabOrderItemMaxOrderByAggregateInput;
    _min?: Prisma.LabOrderItemMinOrderByAggregateInput;
};
export type LabOrderItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.LabOrderItemScalarWhereWithAggregatesInput | Prisma.LabOrderItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.LabOrderItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LabOrderItemScalarWhereWithAggregatesInput | Prisma.LabOrderItemScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"LabOrderItem"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"LabOrderItem"> | string;
    labOrderId?: Prisma.StringWithAggregatesFilter<"LabOrderItem"> | string;
    labTestCatalogId?: Prisma.StringWithAggregatesFilter<"LabOrderItem"> | string;
    result?: Prisma.StringNullableWithAggregatesFilter<"LabOrderItem"> | string | null;
    resultValue?: Prisma.StringNullableWithAggregatesFilter<"LabOrderItem"> | string | null;
    unit?: Prisma.StringNullableWithAggregatesFilter<"LabOrderItem"> | string | null;
    referenceRange?: Prisma.StringNullableWithAggregatesFilter<"LabOrderItem"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"LabOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"LabOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LabOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LabOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"LabOrderItem"> | Date | string | null;
};
export type LabOrderItemCreateInput = {
    id?: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLabOrderItemsInput;
    labOrder: Prisma.LabOrderCreateNestedOneWithoutItemsInput;
    labTestCatalog: Prisma.LabTestCatalogCreateNestedOneWithoutLabItemsInput;
};
export type LabOrderItemUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    labOrderId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLabOrderItemsNestedInput;
    labOrder?: Prisma.LabOrderUpdateOneRequiredWithoutItemsNestedInput;
    labTestCatalog?: Prisma.LabTestCatalogUpdateOneRequiredWithoutLabItemsNestedInput;
};
export type LabOrderItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemCreateManyInput = {
    id?: string;
    tenantId: string;
    labOrderId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemListRelationFilter = {
    every?: Prisma.LabOrderItemWhereInput;
    some?: Prisma.LabOrderItemWhereInput;
    none?: Prisma.LabOrderItemWhereInput;
};
export type LabOrderItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LabOrderItemOrderByRelevanceInput = {
    fields: Prisma.LabOrderItemOrderByRelevanceFieldEnum | Prisma.LabOrderItemOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type LabOrderItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    labOrderId?: Prisma.SortOrder;
    labTestCatalogId?: Prisma.SortOrder;
    result?: Prisma.SortOrder;
    resultValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    referenceRange?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabOrderItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    labOrderId?: Prisma.SortOrder;
    labTestCatalogId?: Prisma.SortOrder;
    result?: Prisma.SortOrder;
    resultValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    referenceRange?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabOrderItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    labOrderId?: Prisma.SortOrder;
    labTestCatalogId?: Prisma.SortOrder;
    result?: Prisma.SortOrder;
    resultValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    referenceRange?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabOrderItemCreateNestedManyWithoutLabOrderInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput> | Prisma.LabOrderItemCreateWithoutLabOrderInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput | Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabOrderInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUncheckedCreateNestedManyWithoutLabOrderInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput> | Prisma.LabOrderItemCreateWithoutLabOrderInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput | Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabOrderInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUpdateManyWithoutLabOrderNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput> | Prisma.LabOrderItemCreateWithoutLabOrderInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput | Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabOrderInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabOrderInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabOrderInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabOrderInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabOrderInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutLabOrderInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutLabOrderInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemUncheckedUpdateManyWithoutLabOrderNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput> | Prisma.LabOrderItemCreateWithoutLabOrderInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput | Prisma.LabOrderItemCreateOrConnectWithoutLabOrderInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabOrderInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabOrderInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabOrderInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabOrderInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabOrderInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutLabOrderInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutLabOrderInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemCreateNestedManyWithoutLabTestCatalogInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput> | Prisma.LabOrderItemCreateWithoutLabTestCatalogInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput | Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabTestCatalogInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUncheckedCreateNestedManyWithoutLabTestCatalogInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput> | Prisma.LabOrderItemCreateWithoutLabTestCatalogInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput | Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabTestCatalogInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUpdateManyWithoutLabTestCatalogNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput> | Prisma.LabOrderItemCreateWithoutLabTestCatalogInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput | Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabTestCatalogInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabTestCatalogInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabTestCatalogInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabTestCatalogInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabTestCatalogInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutLabTestCatalogInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutLabTestCatalogInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemUncheckedUpdateManyWithoutLabTestCatalogNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput> | Prisma.LabOrderItemCreateWithoutLabTestCatalogInput[] | Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput | Prisma.LabOrderItemCreateOrConnectWithoutLabTestCatalogInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabTestCatalogInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutLabTestCatalogInput[];
    createMany?: Prisma.LabOrderItemCreateManyLabTestCatalogInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabTestCatalogInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutLabTestCatalogInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutLabTestCatalogInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutLabTestCatalogInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput> | Prisma.LabOrderItemCreateWithoutTenantInput[] | Prisma.LabOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutTenantInput | Prisma.LabOrderItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LabOrderItemCreateManyTenantInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput> | Prisma.LabOrderItemCreateWithoutTenantInput[] | Prisma.LabOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutTenantInput | Prisma.LabOrderItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LabOrderItemCreateManyTenantInputEnvelope;
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
};
export type LabOrderItemUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput> | Prisma.LabOrderItemCreateWithoutTenantInput[] | Prisma.LabOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutTenantInput | Prisma.LabOrderItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LabOrderItemCreateManyTenantInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutTenantInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput> | Prisma.LabOrderItemCreateWithoutTenantInput[] | Prisma.LabOrderItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabOrderItemCreateOrConnectWithoutTenantInput | Prisma.LabOrderItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LabOrderItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.LabOrderItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LabOrderItemCreateManyTenantInputEnvelope;
    set?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    disconnect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    delete?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    connect?: Prisma.LabOrderItemWhereUniqueInput | Prisma.LabOrderItemWhereUniqueInput[];
    update?: Prisma.LabOrderItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.LabOrderItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LabOrderItemUpdateManyWithWhereWithoutTenantInput | Prisma.LabOrderItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
};
export type LabOrderItemCreateWithoutLabOrderInput = {
    id?: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLabOrderItemsInput;
    labTestCatalog: Prisma.LabTestCatalogCreateNestedOneWithoutLabItemsInput;
};
export type LabOrderItemUncheckedCreateWithoutLabOrderInput = {
    id?: string;
    tenantId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemCreateOrConnectWithoutLabOrderInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput>;
};
export type LabOrderItemCreateManyLabOrderInputEnvelope = {
    data: Prisma.LabOrderItemCreateManyLabOrderInput | Prisma.LabOrderItemCreateManyLabOrderInput[];
    skipDuplicates?: boolean;
};
export type LabOrderItemUpsertWithWhereUniqueWithoutLabOrderInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedUpdateWithoutLabOrderInput>;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedCreateWithoutLabOrderInput>;
};
export type LabOrderItemUpdateWithWhereUniqueWithoutLabOrderInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutLabOrderInput, Prisma.LabOrderItemUncheckedUpdateWithoutLabOrderInput>;
};
export type LabOrderItemUpdateManyWithWhereWithoutLabOrderInput = {
    where: Prisma.LabOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateManyMutationInput, Prisma.LabOrderItemUncheckedUpdateManyWithoutLabOrderInput>;
};
export type LabOrderItemScalarWhereInput = {
    AND?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
    OR?: Prisma.LabOrderItemScalarWhereInput[];
    NOT?: Prisma.LabOrderItemScalarWhereInput | Prisma.LabOrderItemScalarWhereInput[];
    id?: Prisma.StringFilter<"LabOrderItem"> | string;
    tenantId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labOrderId?: Prisma.StringFilter<"LabOrderItem"> | string;
    labTestCatalogId?: Prisma.StringFilter<"LabOrderItem"> | string;
    result?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    resultValue?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    unit?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    referenceRange?: Prisma.StringNullableFilter<"LabOrderItem"> | string | null;
    status?: Prisma.StringFilter<"LabOrderItem"> | string;
    reportedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabOrderItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabOrderItem"> | Date | string | null;
};
export type LabOrderItemCreateWithoutLabTestCatalogInput = {
    id?: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLabOrderItemsInput;
    labOrder: Prisma.LabOrderCreateNestedOneWithoutItemsInput;
};
export type LabOrderItemUncheckedCreateWithoutLabTestCatalogInput = {
    id?: string;
    tenantId: string;
    labOrderId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemCreateOrConnectWithoutLabTestCatalogInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput>;
};
export type LabOrderItemCreateManyLabTestCatalogInputEnvelope = {
    data: Prisma.LabOrderItemCreateManyLabTestCatalogInput | Prisma.LabOrderItemCreateManyLabTestCatalogInput[];
    skipDuplicates?: boolean;
};
export type LabOrderItemUpsertWithWhereUniqueWithoutLabTestCatalogInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedUpdateWithoutLabTestCatalogInput>;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedCreateWithoutLabTestCatalogInput>;
};
export type LabOrderItemUpdateWithWhereUniqueWithoutLabTestCatalogInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutLabTestCatalogInput, Prisma.LabOrderItemUncheckedUpdateWithoutLabTestCatalogInput>;
};
export type LabOrderItemUpdateManyWithWhereWithoutLabTestCatalogInput = {
    where: Prisma.LabOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateManyMutationInput, Prisma.LabOrderItemUncheckedUpdateManyWithoutLabTestCatalogInput>;
};
export type LabOrderItemCreateWithoutTenantInput = {
    id?: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    labOrder: Prisma.LabOrderCreateNestedOneWithoutItemsInput;
    labTestCatalog: Prisma.LabTestCatalogCreateNestedOneWithoutLabItemsInput;
};
export type LabOrderItemUncheckedCreateWithoutTenantInput = {
    id?: string;
    labOrderId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemCreateOrConnectWithoutTenantInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput>;
};
export type LabOrderItemCreateManyTenantInputEnvelope = {
    data: Prisma.LabOrderItemCreateManyTenantInput | Prisma.LabOrderItemCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type LabOrderItemUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutTenantInput, Prisma.LabOrderItemUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.LabOrderItemCreateWithoutTenantInput, Prisma.LabOrderItemUncheckedCreateWithoutTenantInput>;
};
export type LabOrderItemUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LabOrderItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateWithoutTenantInput, Prisma.LabOrderItemUncheckedUpdateWithoutTenantInput>;
};
export type LabOrderItemUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.LabOrderItemScalarWhereInput;
    data: Prisma.XOR<Prisma.LabOrderItemUpdateManyMutationInput, Prisma.LabOrderItemUncheckedUpdateManyWithoutTenantInput>;
};
export type LabOrderItemCreateManyLabOrderInput = {
    id?: string;
    tenantId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemUpdateWithoutLabOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLabOrderItemsNestedInput;
    labTestCatalog?: Prisma.LabTestCatalogUpdateOneRequiredWithoutLabItemsNestedInput;
};
export type LabOrderItemUncheckedUpdateWithoutLabOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemUncheckedUpdateManyWithoutLabOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemCreateManyLabTestCatalogInput = {
    id?: string;
    tenantId: string;
    labOrderId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemUpdateWithoutLabTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLabOrderItemsNestedInput;
    labOrder?: Prisma.LabOrderUpdateOneRequiredWithoutItemsNestedInput;
};
export type LabOrderItemUncheckedUpdateWithoutLabTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemUncheckedUpdateManyWithoutLabTestCatalogInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemCreateManyTenantInput = {
    id?: string;
    labOrderId: string;
    labTestCatalogId: string;
    result?: string | null;
    resultValue?: string | null;
    unit?: string | null;
    referenceRange?: string | null;
    status?: string;
    reportedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabOrderItemUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    labOrder?: Prisma.LabOrderUpdateOneRequiredWithoutItemsNestedInput;
    labTestCatalog?: Prisma.LabTestCatalogUpdateOneRequiredWithoutLabItemsNestedInput;
};
export type LabOrderItemUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    labOrderId?: Prisma.StringFieldUpdateOperationsInput | string;
    labTestCatalogId?: Prisma.StringFieldUpdateOperationsInput | string;
    result?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultValue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referenceRange?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabOrderItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    labOrderId?: boolean;
    labTestCatalogId?: boolean;
    result?: boolean;
    resultValue?: boolean;
    unit?: boolean;
    referenceRange?: boolean;
    status?: boolean;
    reportedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    labOrder?: boolean | Prisma.LabOrderDefaultArgs<ExtArgs>;
    labTestCatalog?: boolean | Prisma.LabTestCatalogDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["labOrderItem"]>;
export type LabOrderItemSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    labOrderId?: boolean;
    labTestCatalogId?: boolean;
    result?: boolean;
    resultValue?: boolean;
    unit?: boolean;
    referenceRange?: boolean;
    status?: boolean;
    reportedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type LabOrderItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "labOrderId" | "labTestCatalogId" | "result" | "resultValue" | "unit" | "referenceRange" | "status" | "reportedAt" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["labOrderItem"]>;
export type LabOrderItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    labOrder?: boolean | Prisma.LabOrderDefaultArgs<ExtArgs>;
    labTestCatalog?: boolean | Prisma.LabTestCatalogDefaultArgs<ExtArgs>;
};
export type $LabOrderItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LabOrderItem";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        labOrder: Prisma.$LabOrderPayload<ExtArgs>;
        labTestCatalog: Prisma.$LabTestCatalogPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        labOrderId: string;
        labTestCatalogId: string;
        result: string | null;
        resultValue: string | null;
        unit: string | null;
        referenceRange: string | null;
        status: string;
        reportedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["labOrderItem"]>;
    composites: {};
};
export type LabOrderItemGetPayload<S extends boolean | null | undefined | LabOrderItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload, S>;
export type LabOrderItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LabOrderItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LabOrderItemCountAggregateInputType | true;
};
export interface LabOrderItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LabOrderItem'];
        meta: {
            name: 'LabOrderItem';
        };
    };
    /**
     * Find zero or one LabOrderItem that matches the filter.
     * @param {LabOrderItemFindUniqueArgs} args - Arguments to find a LabOrderItem
     * @example
     * // Get one LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LabOrderItemFindUniqueArgs>(args: Prisma.SelectSubset<T, LabOrderItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one LabOrderItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LabOrderItemFindUniqueOrThrowArgs} args - Arguments to find a LabOrderItem
     * @example
     * // Get one LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LabOrderItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LabOrderItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first LabOrderItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemFindFirstArgs} args - Arguments to find a LabOrderItem
     * @example
     * // Get one LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LabOrderItemFindFirstArgs>(args?: Prisma.SelectSubset<T, LabOrderItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first LabOrderItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemFindFirstOrThrowArgs} args - Arguments to find a LabOrderItem
     * @example
     * // Get one LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LabOrderItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LabOrderItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more LabOrderItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LabOrderItems
     * const labOrderItems = await prisma.labOrderItem.findMany()
     *
     * // Get first 10 LabOrderItems
     * const labOrderItems = await prisma.labOrderItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const labOrderItemWithIdOnly = await prisma.labOrderItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends LabOrderItemFindManyArgs>(args?: Prisma.SelectSubset<T, LabOrderItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a LabOrderItem.
     * @param {LabOrderItemCreateArgs} args - Arguments to create a LabOrderItem.
     * @example
     * // Create one LabOrderItem
     * const LabOrderItem = await prisma.labOrderItem.create({
     *   data: {
     *     // ... data to create a LabOrderItem
     *   }
     * })
     *
     */
    create<T extends LabOrderItemCreateArgs>(args: Prisma.SelectSubset<T, LabOrderItemCreateArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many LabOrderItems.
     * @param {LabOrderItemCreateManyArgs} args - Arguments to create many LabOrderItems.
     * @example
     * // Create many LabOrderItems
     * const labOrderItem = await prisma.labOrderItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends LabOrderItemCreateManyArgs>(args?: Prisma.SelectSubset<T, LabOrderItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a LabOrderItem.
     * @param {LabOrderItemDeleteArgs} args - Arguments to delete one LabOrderItem.
     * @example
     * // Delete one LabOrderItem
     * const LabOrderItem = await prisma.labOrderItem.delete({
     *   where: {
     *     // ... filter to delete one LabOrderItem
     *   }
     * })
     *
     */
    delete<T extends LabOrderItemDeleteArgs>(args: Prisma.SelectSubset<T, LabOrderItemDeleteArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one LabOrderItem.
     * @param {LabOrderItemUpdateArgs} args - Arguments to update one LabOrderItem.
     * @example
     * // Update one LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends LabOrderItemUpdateArgs>(args: Prisma.SelectSubset<T, LabOrderItemUpdateArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more LabOrderItems.
     * @param {LabOrderItemDeleteManyArgs} args - Arguments to filter LabOrderItems to delete.
     * @example
     * // Delete a few LabOrderItems
     * const { count } = await prisma.labOrderItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends LabOrderItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, LabOrderItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more LabOrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LabOrderItems
     * const labOrderItem = await prisma.labOrderItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends LabOrderItemUpdateManyArgs>(args: Prisma.SelectSubset<T, LabOrderItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one LabOrderItem.
     * @param {LabOrderItemUpsertArgs} args - Arguments to update or create a LabOrderItem.
     * @example
     * // Update or create a LabOrderItem
     * const labOrderItem = await prisma.labOrderItem.upsert({
     *   create: {
     *     // ... data to create a LabOrderItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LabOrderItem we want to update
     *   }
     * })
     */
    upsert<T extends LabOrderItemUpsertArgs>(args: Prisma.SelectSubset<T, LabOrderItemUpsertArgs<ExtArgs>>): Prisma.Prisma__LabOrderItemClient<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of LabOrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemCountArgs} args - Arguments to filter LabOrderItems to count.
     * @example
     * // Count the number of LabOrderItems
     * const count = await prisma.labOrderItem.count({
     *   where: {
     *     // ... the filter for the LabOrderItems we want to count
     *   }
     * })
    **/
    count<T extends LabOrderItemCountArgs>(args?: Prisma.Subset<T, LabOrderItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LabOrderItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a LabOrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LabOrderItemAggregateArgs>(args: Prisma.Subset<T, LabOrderItemAggregateArgs>): Prisma.PrismaPromise<GetLabOrderItemAggregateType<T>>;
    /**
     * Group by LabOrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabOrderItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends LabOrderItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LabOrderItemGroupByArgs['orderBy'];
    } : {
        orderBy?: LabOrderItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LabOrderItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLabOrderItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the LabOrderItem model
     */
    readonly fields: LabOrderItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for LabOrderItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__LabOrderItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    labOrder<T extends Prisma.LabOrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LabOrderDefaultArgs<ExtArgs>>): Prisma.Prisma__LabOrderClient<runtime.Types.Result.GetResult<Prisma.$LabOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    labTestCatalog<T extends Prisma.LabTestCatalogDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LabTestCatalogDefaultArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the LabOrderItem model
 */
export interface LabOrderItemFieldRefs {
    readonly id: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly tenantId: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly labOrderId: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly labTestCatalogId: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly result: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly resultValue: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly unit: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly referenceRange: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly status: Prisma.FieldRef<"LabOrderItem", 'String'>;
    readonly reportedAt: Prisma.FieldRef<"LabOrderItem", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"LabOrderItem", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LabOrderItem", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"LabOrderItem", 'DateTime'>;
}
/**
 * LabOrderItem findUnique
 */
export type LabOrderItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabOrderItem to fetch.
     */
    where: Prisma.LabOrderItemWhereUniqueInput;
};
/**
 * LabOrderItem findUniqueOrThrow
 */
export type LabOrderItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabOrderItem to fetch.
     */
    where: Prisma.LabOrderItemWhereUniqueInput;
};
/**
 * LabOrderItem findFirst
 */
export type LabOrderItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabOrderItem to fetch.
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabOrderItems to fetch.
     */
    orderBy?: Prisma.LabOrderItemOrderByWithRelationInput | Prisma.LabOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for LabOrderItems.
     */
    cursor?: Prisma.LabOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabOrderItems.
     */
    distinct?: Prisma.LabOrderItemScalarFieldEnum | Prisma.LabOrderItemScalarFieldEnum[];
};
/**
 * LabOrderItem findFirstOrThrow
 */
export type LabOrderItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabOrderItem to fetch.
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabOrderItems to fetch.
     */
    orderBy?: Prisma.LabOrderItemOrderByWithRelationInput | Prisma.LabOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for LabOrderItems.
     */
    cursor?: Prisma.LabOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabOrderItems.
     */
    distinct?: Prisma.LabOrderItemScalarFieldEnum | Prisma.LabOrderItemScalarFieldEnum[];
};
/**
 * LabOrderItem findMany
 */
export type LabOrderItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabOrderItems to fetch.
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabOrderItems to fetch.
     */
    orderBy?: Prisma.LabOrderItemOrderByWithRelationInput | Prisma.LabOrderItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing LabOrderItems.
     */
    cursor?: Prisma.LabOrderItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabOrderItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabOrderItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabOrderItems.
     */
    distinct?: Prisma.LabOrderItemScalarFieldEnum | Prisma.LabOrderItemScalarFieldEnum[];
};
/**
 * LabOrderItem create
 */
export type LabOrderItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a LabOrderItem.
     */
    data: Prisma.XOR<Prisma.LabOrderItemCreateInput, Prisma.LabOrderItemUncheckedCreateInput>;
};
/**
 * LabOrderItem createMany
 */
export type LabOrderItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many LabOrderItems.
     */
    data: Prisma.LabOrderItemCreateManyInput | Prisma.LabOrderItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * LabOrderItem update
 */
export type LabOrderItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a LabOrderItem.
     */
    data: Prisma.XOR<Prisma.LabOrderItemUpdateInput, Prisma.LabOrderItemUncheckedUpdateInput>;
    /**
     * Choose, which LabOrderItem to update.
     */
    where: Prisma.LabOrderItemWhereUniqueInput;
};
/**
 * LabOrderItem updateMany
 */
export type LabOrderItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update LabOrderItems.
     */
    data: Prisma.XOR<Prisma.LabOrderItemUpdateManyMutationInput, Prisma.LabOrderItemUncheckedUpdateManyInput>;
    /**
     * Filter which LabOrderItems to update
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * Limit how many LabOrderItems to update.
     */
    limit?: number;
};
/**
 * LabOrderItem upsert
 */
export type LabOrderItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the LabOrderItem to update in case it exists.
     */
    where: Prisma.LabOrderItemWhereUniqueInput;
    /**
     * In case the LabOrderItem found by the `where` argument doesn't exist, create a new LabOrderItem with this data.
     */
    create: Prisma.XOR<Prisma.LabOrderItemCreateInput, Prisma.LabOrderItemUncheckedCreateInput>;
    /**
     * In case the LabOrderItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.LabOrderItemUpdateInput, Prisma.LabOrderItemUncheckedUpdateInput>;
};
/**
 * LabOrderItem delete
 */
export type LabOrderItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which LabOrderItem to delete.
     */
    where: Prisma.LabOrderItemWhereUniqueInput;
};
/**
 * LabOrderItem deleteMany
 */
export type LabOrderItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which LabOrderItems to delete
     */
    where?: Prisma.LabOrderItemWhereInput;
    /**
     * Limit how many LabOrderItems to delete.
     */
    limit?: number;
};
/**
 * LabOrderItem without action
 */
export type LabOrderItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=LabOrderItem.d.ts.map