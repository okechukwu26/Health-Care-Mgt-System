import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model LabTestCatalog
 *
 */
export type LabTestCatalogModel = runtime.Types.Result.DefaultSelection<Prisma.$LabTestCatalogPayload>;
export type AggregateLabTestCatalog = {
    _count: LabTestCatalogCountAggregateOutputType | null;
    _avg: LabTestCatalogAvgAggregateOutputType | null;
    _sum: LabTestCatalogSumAggregateOutputType | null;
    _min: LabTestCatalogMinAggregateOutputType | null;
    _max: LabTestCatalogMaxAggregateOutputType | null;
};
export type LabTestCatalogAvgAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type LabTestCatalogSumAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type LabTestCatalogMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    category: string | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LabTestCatalogMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    category: string | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type LabTestCatalogCountAggregateOutputType = {
    id: number;
    tenantId: number;
    code: number;
    name: number;
    description: number;
    category: number;
    price: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type LabTestCatalogAvgAggregateInputType = {
    price?: true;
};
export type LabTestCatalogSumAggregateInputType = {
    price?: true;
};
export type LabTestCatalogMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    category?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LabTestCatalogMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    category?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type LabTestCatalogCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    category?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type LabTestCatalogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which LabTestCatalog to aggregate.
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabTestCatalogs to fetch.
     */
    orderBy?: Prisma.LabTestCatalogOrderByWithRelationInput | Prisma.LabTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.LabTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned LabTestCatalogs
    **/
    _count?: true | LabTestCatalogCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: LabTestCatalogAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: LabTestCatalogSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: LabTestCatalogMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: LabTestCatalogMaxAggregateInputType;
};
export type GetLabTestCatalogAggregateType<T extends LabTestCatalogAggregateArgs> = {
    [P in keyof T & keyof AggregateLabTestCatalog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLabTestCatalog[P]> : Prisma.GetScalarType<T[P], AggregateLabTestCatalog[P]>;
};
export type LabTestCatalogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabTestCatalogWhereInput;
    orderBy?: Prisma.LabTestCatalogOrderByWithAggregationInput | Prisma.LabTestCatalogOrderByWithAggregationInput[];
    by: Prisma.LabTestCatalogScalarFieldEnum[] | Prisma.LabTestCatalogScalarFieldEnum;
    having?: Prisma.LabTestCatalogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LabTestCatalogCountAggregateInputType | true;
    _avg?: LabTestCatalogAvgAggregateInputType;
    _sum?: LabTestCatalogSumAggregateInputType;
    _min?: LabTestCatalogMinAggregateInputType;
    _max?: LabTestCatalogMaxAggregateInputType;
};
export type LabTestCatalogGroupByOutputType = {
    id: string;
    tenantId: string;
    code: string;
    name: string;
    description: string | null;
    category: string | null;
    price: runtime.Decimal;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: LabTestCatalogCountAggregateOutputType | null;
    _avg: LabTestCatalogAvgAggregateOutputType | null;
    _sum: LabTestCatalogSumAggregateOutputType | null;
    _min: LabTestCatalogMinAggregateOutputType | null;
    _max: LabTestCatalogMaxAggregateOutputType | null;
};
export type GetLabTestCatalogGroupByPayload<T extends LabTestCatalogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LabTestCatalogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LabTestCatalogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LabTestCatalogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LabTestCatalogGroupByOutputType[P]>;
}>>;
export type LabTestCatalogWhereInput = {
    AND?: Prisma.LabTestCatalogWhereInput | Prisma.LabTestCatalogWhereInput[];
    OR?: Prisma.LabTestCatalogWhereInput[];
    NOT?: Prisma.LabTestCatalogWhereInput | Prisma.LabTestCatalogWhereInput[];
    id?: Prisma.StringFilter<"LabTestCatalog"> | string;
    tenantId?: Prisma.StringFilter<"LabTestCatalog"> | string;
    code?: Prisma.StringFilter<"LabTestCatalog"> | string;
    name?: Prisma.StringFilter<"LabTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    category?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"LabTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"LabTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabTestCatalog"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    labItems?: Prisma.LabOrderItemListRelationFilter;
};
export type LabTestCatalogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    labItems?: Prisma.LabOrderItemOrderByRelationAggregateInput;
    _relevance?: Prisma.LabTestCatalogOrderByRelevanceInput;
};
export type LabTestCatalogWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_code?: Prisma.LabTestCatalogTenantIdCodeCompoundUniqueInput;
    AND?: Prisma.LabTestCatalogWhereInput | Prisma.LabTestCatalogWhereInput[];
    OR?: Prisma.LabTestCatalogWhereInput[];
    NOT?: Prisma.LabTestCatalogWhereInput | Prisma.LabTestCatalogWhereInput[];
    tenantId?: Prisma.StringFilter<"LabTestCatalog"> | string;
    code?: Prisma.StringFilter<"LabTestCatalog"> | string;
    name?: Prisma.StringFilter<"LabTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    category?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"LabTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"LabTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabTestCatalog"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    labItems?: Prisma.LabOrderItemListRelationFilter;
}, "id" | "tenantId_code">;
export type LabTestCatalogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.LabTestCatalogCountOrderByAggregateInput;
    _avg?: Prisma.LabTestCatalogAvgOrderByAggregateInput;
    _max?: Prisma.LabTestCatalogMaxOrderByAggregateInput;
    _min?: Prisma.LabTestCatalogMinOrderByAggregateInput;
    _sum?: Prisma.LabTestCatalogSumOrderByAggregateInput;
};
export type LabTestCatalogScalarWhereWithAggregatesInput = {
    AND?: Prisma.LabTestCatalogScalarWhereWithAggregatesInput | Prisma.LabTestCatalogScalarWhereWithAggregatesInput[];
    OR?: Prisma.LabTestCatalogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LabTestCatalogScalarWhereWithAggregatesInput | Prisma.LabTestCatalogScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"LabTestCatalog"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"LabTestCatalog"> | string;
    code?: Prisma.StringWithAggregatesFilter<"LabTestCatalog"> | string;
    name?: Prisma.StringWithAggregatesFilter<"LabTestCatalog"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"LabTestCatalog"> | string | null;
    category?: Prisma.StringNullableWithAggregatesFilter<"LabTestCatalog"> | string | null;
    price?: Prisma.DecimalWithAggregatesFilter<"LabTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"LabTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LabTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LabTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"LabTestCatalog"> | Date | string | null;
};
export type LabTestCatalogCreateInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLabTestCatalogsInput;
    labItems?: Prisma.LabOrderItemCreateNestedManyWithoutLabTestCatalogInput;
};
export type LabTestCatalogUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    labItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutLabTestCatalogInput;
};
export type LabTestCatalogUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLabTestCatalogsNestedInput;
    labItems?: Prisma.LabOrderItemUpdateManyWithoutLabTestCatalogNestedInput;
};
export type LabTestCatalogUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    labItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutLabTestCatalogNestedInput;
};
export type LabTestCatalogCreateManyInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabTestCatalogUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabTestCatalogUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabTestCatalogScalarRelationFilter = {
    is?: Prisma.LabTestCatalogWhereInput;
    isNot?: Prisma.LabTestCatalogWhereInput;
};
export type LabTestCatalogOrderByRelevanceInput = {
    fields: Prisma.LabTestCatalogOrderByRelevanceFieldEnum | Prisma.LabTestCatalogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type LabTestCatalogTenantIdCodeCompoundUniqueInput = {
    tenantId: string;
    code: string;
};
export type LabTestCatalogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabTestCatalogAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type LabTestCatalogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabTestCatalogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type LabTestCatalogSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type LabTestCatalogListRelationFilter = {
    every?: Prisma.LabTestCatalogWhereInput;
    some?: Prisma.LabTestCatalogWhereInput;
    none?: Prisma.LabTestCatalogWhereInput;
};
export type LabTestCatalogOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LabTestCatalogCreateNestedOneWithoutLabItemsInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedCreateWithoutLabItemsInput>;
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutLabItemsInput;
    connect?: Prisma.LabTestCatalogWhereUniqueInput;
};
export type LabTestCatalogUpdateOneRequiredWithoutLabItemsNestedInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedCreateWithoutLabItemsInput>;
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutLabItemsInput;
    upsert?: Prisma.LabTestCatalogUpsertWithoutLabItemsInput;
    connect?: Prisma.LabTestCatalogWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LabTestCatalogUpdateToOneWithWhereWithoutLabItemsInput, Prisma.LabTestCatalogUpdateWithoutLabItemsInput>, Prisma.LabTestCatalogUncheckedUpdateWithoutLabItemsInput>;
};
export type LabTestCatalogCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.LabTestCatalogCreateWithoutTenantInput[] | Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput | Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LabTestCatalogCreateManyTenantInputEnvelope;
    connect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
};
export type LabTestCatalogUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.LabTestCatalogCreateWithoutTenantInput[] | Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput | Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.LabTestCatalogCreateManyTenantInputEnvelope;
    connect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
};
export type LabTestCatalogUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.LabTestCatalogCreateWithoutTenantInput[] | Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput | Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LabTestCatalogUpsertWithWhereUniqueWithoutTenantInput | Prisma.LabTestCatalogUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LabTestCatalogCreateManyTenantInputEnvelope;
    set?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    disconnect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    delete?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    connect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    update?: Prisma.LabTestCatalogUpdateWithWhereUniqueWithoutTenantInput | Prisma.LabTestCatalogUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LabTestCatalogUpdateManyWithWhereWithoutTenantInput | Prisma.LabTestCatalogUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LabTestCatalogScalarWhereInput | Prisma.LabTestCatalogScalarWhereInput[];
};
export type LabTestCatalogUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.LabTestCatalogCreateWithoutTenantInput[] | Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput | Prisma.LabTestCatalogCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.LabTestCatalogUpsertWithWhereUniqueWithoutTenantInput | Prisma.LabTestCatalogUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.LabTestCatalogCreateManyTenantInputEnvelope;
    set?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    disconnect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    delete?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    connect?: Prisma.LabTestCatalogWhereUniqueInput | Prisma.LabTestCatalogWhereUniqueInput[];
    update?: Prisma.LabTestCatalogUpdateWithWhereUniqueWithoutTenantInput | Prisma.LabTestCatalogUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.LabTestCatalogUpdateManyWithWhereWithoutTenantInput | Prisma.LabTestCatalogUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.LabTestCatalogScalarWhereInput | Prisma.LabTestCatalogScalarWhereInput[];
};
export type LabTestCatalogCreateWithoutLabItemsInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutLabTestCatalogsInput;
};
export type LabTestCatalogUncheckedCreateWithoutLabItemsInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabTestCatalogCreateOrConnectWithoutLabItemsInput = {
    where: Prisma.LabTestCatalogWhereUniqueInput;
    create: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedCreateWithoutLabItemsInput>;
};
export type LabTestCatalogUpsertWithoutLabItemsInput = {
    update: Prisma.XOR<Prisma.LabTestCatalogUpdateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedUpdateWithoutLabItemsInput>;
    create: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedCreateWithoutLabItemsInput>;
    where?: Prisma.LabTestCatalogWhereInput;
};
export type LabTestCatalogUpdateToOneWithWhereWithoutLabItemsInput = {
    where?: Prisma.LabTestCatalogWhereInput;
    data: Prisma.XOR<Prisma.LabTestCatalogUpdateWithoutLabItemsInput, Prisma.LabTestCatalogUncheckedUpdateWithoutLabItemsInput>;
};
export type LabTestCatalogUpdateWithoutLabItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutLabTestCatalogsNestedInput;
};
export type LabTestCatalogUncheckedUpdateWithoutLabItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LabTestCatalogCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    labItems?: Prisma.LabOrderItemCreateNestedManyWithoutLabTestCatalogInput;
};
export type LabTestCatalogUncheckedCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    labItems?: Prisma.LabOrderItemUncheckedCreateNestedManyWithoutLabTestCatalogInput;
};
export type LabTestCatalogCreateOrConnectWithoutTenantInput = {
    where: Prisma.LabTestCatalogWhereUniqueInput;
    create: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput>;
};
export type LabTestCatalogCreateManyTenantInputEnvelope = {
    data: Prisma.LabTestCatalogCreateManyTenantInput | Prisma.LabTestCatalogCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type LabTestCatalogUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LabTestCatalogWhereUniqueInput;
    update: Prisma.XOR<Prisma.LabTestCatalogUpdateWithoutTenantInput, Prisma.LabTestCatalogUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.LabTestCatalogCreateWithoutTenantInput, Prisma.LabTestCatalogUncheckedCreateWithoutTenantInput>;
};
export type LabTestCatalogUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.LabTestCatalogWhereUniqueInput;
    data: Prisma.XOR<Prisma.LabTestCatalogUpdateWithoutTenantInput, Prisma.LabTestCatalogUncheckedUpdateWithoutTenantInput>;
};
export type LabTestCatalogUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.LabTestCatalogScalarWhereInput;
    data: Prisma.XOR<Prisma.LabTestCatalogUpdateManyMutationInput, Prisma.LabTestCatalogUncheckedUpdateManyWithoutTenantInput>;
};
export type LabTestCatalogScalarWhereInput = {
    AND?: Prisma.LabTestCatalogScalarWhereInput | Prisma.LabTestCatalogScalarWhereInput[];
    OR?: Prisma.LabTestCatalogScalarWhereInput[];
    NOT?: Prisma.LabTestCatalogScalarWhereInput | Prisma.LabTestCatalogScalarWhereInput[];
    id?: Prisma.StringFilter<"LabTestCatalog"> | string;
    tenantId?: Prisma.StringFilter<"LabTestCatalog"> | string;
    code?: Prisma.StringFilter<"LabTestCatalog"> | string;
    name?: Prisma.StringFilter<"LabTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    category?: Prisma.StringNullableFilter<"LabTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"LabTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"LabTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LabTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"LabTestCatalog"> | Date | string | null;
};
export type LabTestCatalogCreateManyTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    category?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type LabTestCatalogUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    labItems?: Prisma.LabOrderItemUpdateManyWithoutLabTestCatalogNestedInput;
};
export type LabTestCatalogUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    labItems?: Prisma.LabOrderItemUncheckedUpdateManyWithoutLabTestCatalogNestedInput;
};
export type LabTestCatalogUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type LabTestCatalogCountOutputType
 */
export type LabTestCatalogCountOutputType = {
    labItems: number;
};
export type LabTestCatalogCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    labItems?: boolean | LabTestCatalogCountOutputTypeCountLabItemsArgs;
};
/**
 * LabTestCatalogCountOutputType without action
 */
export type LabTestCatalogCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabTestCatalogCountOutputType
     */
    select?: Prisma.LabTestCatalogCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * LabTestCatalogCountOutputType without action
 */
export type LabTestCatalogCountOutputTypeCountLabItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderItemWhereInput;
};
export type LabTestCatalogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    category?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    labItems?: boolean | Prisma.LabTestCatalog$labItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.LabTestCatalogCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["labTestCatalog"]>;
export type LabTestCatalogSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    category?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type LabTestCatalogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "code" | "name" | "description" | "category" | "price" | "isActive" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["labTestCatalog"]>;
export type LabTestCatalogInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    labItems?: boolean | Prisma.LabTestCatalog$labItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.LabTestCatalogCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $LabTestCatalogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LabTestCatalog";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        labItems: Prisma.$LabOrderItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        code: string;
        name: string;
        description: string | null;
        category: string | null;
        price: runtime.Decimal;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["labTestCatalog"]>;
    composites: {};
};
export type LabTestCatalogGetPayload<S extends boolean | null | undefined | LabTestCatalogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload, S>;
export type LabTestCatalogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LabTestCatalogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LabTestCatalogCountAggregateInputType | true;
};
export interface LabTestCatalogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LabTestCatalog'];
        meta: {
            name: 'LabTestCatalog';
        };
    };
    /**
     * Find zero or one LabTestCatalog that matches the filter.
     * @param {LabTestCatalogFindUniqueArgs} args - Arguments to find a LabTestCatalog
     * @example
     * // Get one LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LabTestCatalogFindUniqueArgs>(args: Prisma.SelectSubset<T, LabTestCatalogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one LabTestCatalog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LabTestCatalogFindUniqueOrThrowArgs} args - Arguments to find a LabTestCatalog
     * @example
     * // Get one LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LabTestCatalogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LabTestCatalogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first LabTestCatalog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogFindFirstArgs} args - Arguments to find a LabTestCatalog
     * @example
     * // Get one LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LabTestCatalogFindFirstArgs>(args?: Prisma.SelectSubset<T, LabTestCatalogFindFirstArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first LabTestCatalog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogFindFirstOrThrowArgs} args - Arguments to find a LabTestCatalog
     * @example
     * // Get one LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LabTestCatalogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LabTestCatalogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more LabTestCatalogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LabTestCatalogs
     * const labTestCatalogs = await prisma.labTestCatalog.findMany()
     *
     * // Get first 10 LabTestCatalogs
     * const labTestCatalogs = await prisma.labTestCatalog.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const labTestCatalogWithIdOnly = await prisma.labTestCatalog.findMany({ select: { id: true } })
     *
     */
    findMany<T extends LabTestCatalogFindManyArgs>(args?: Prisma.SelectSubset<T, LabTestCatalogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a LabTestCatalog.
     * @param {LabTestCatalogCreateArgs} args - Arguments to create a LabTestCatalog.
     * @example
     * // Create one LabTestCatalog
     * const LabTestCatalog = await prisma.labTestCatalog.create({
     *   data: {
     *     // ... data to create a LabTestCatalog
     *   }
     * })
     *
     */
    create<T extends LabTestCatalogCreateArgs>(args: Prisma.SelectSubset<T, LabTestCatalogCreateArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many LabTestCatalogs.
     * @param {LabTestCatalogCreateManyArgs} args - Arguments to create many LabTestCatalogs.
     * @example
     * // Create many LabTestCatalogs
     * const labTestCatalog = await prisma.labTestCatalog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends LabTestCatalogCreateManyArgs>(args?: Prisma.SelectSubset<T, LabTestCatalogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a LabTestCatalog.
     * @param {LabTestCatalogDeleteArgs} args - Arguments to delete one LabTestCatalog.
     * @example
     * // Delete one LabTestCatalog
     * const LabTestCatalog = await prisma.labTestCatalog.delete({
     *   where: {
     *     // ... filter to delete one LabTestCatalog
     *   }
     * })
     *
     */
    delete<T extends LabTestCatalogDeleteArgs>(args: Prisma.SelectSubset<T, LabTestCatalogDeleteArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one LabTestCatalog.
     * @param {LabTestCatalogUpdateArgs} args - Arguments to update one LabTestCatalog.
     * @example
     * // Update one LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends LabTestCatalogUpdateArgs>(args: Prisma.SelectSubset<T, LabTestCatalogUpdateArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more LabTestCatalogs.
     * @param {LabTestCatalogDeleteManyArgs} args - Arguments to filter LabTestCatalogs to delete.
     * @example
     * // Delete a few LabTestCatalogs
     * const { count } = await prisma.labTestCatalog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends LabTestCatalogDeleteManyArgs>(args?: Prisma.SelectSubset<T, LabTestCatalogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more LabTestCatalogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LabTestCatalogs
     * const labTestCatalog = await prisma.labTestCatalog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends LabTestCatalogUpdateManyArgs>(args: Prisma.SelectSubset<T, LabTestCatalogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one LabTestCatalog.
     * @param {LabTestCatalogUpsertArgs} args - Arguments to update or create a LabTestCatalog.
     * @example
     * // Update or create a LabTestCatalog
     * const labTestCatalog = await prisma.labTestCatalog.upsert({
     *   create: {
     *     // ... data to create a LabTestCatalog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LabTestCatalog we want to update
     *   }
     * })
     */
    upsert<T extends LabTestCatalogUpsertArgs>(args: Prisma.SelectSubset<T, LabTestCatalogUpsertArgs<ExtArgs>>): Prisma.Prisma__LabTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$LabTestCatalogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of LabTestCatalogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogCountArgs} args - Arguments to filter LabTestCatalogs to count.
     * @example
     * // Count the number of LabTestCatalogs
     * const count = await prisma.labTestCatalog.count({
     *   where: {
     *     // ... the filter for the LabTestCatalogs we want to count
     *   }
     * })
    **/
    count<T extends LabTestCatalogCountArgs>(args?: Prisma.Subset<T, LabTestCatalogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LabTestCatalogCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a LabTestCatalog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LabTestCatalogAggregateArgs>(args: Prisma.Subset<T, LabTestCatalogAggregateArgs>): Prisma.PrismaPromise<GetLabTestCatalogAggregateType<T>>;
    /**
     * Group by LabTestCatalog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabTestCatalogGroupByArgs} args - Group by arguments.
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
    groupBy<T extends LabTestCatalogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LabTestCatalogGroupByArgs['orderBy'];
    } : {
        orderBy?: LabTestCatalogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LabTestCatalogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLabTestCatalogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the LabTestCatalog model
     */
    readonly fields: LabTestCatalogFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for LabTestCatalog.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__LabTestCatalogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    labItems<T extends Prisma.LabTestCatalog$labItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LabTestCatalog$labItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the LabTestCatalog model
 */
export interface LabTestCatalogFieldRefs {
    readonly id: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly tenantId: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly code: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly name: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly description: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly category: Prisma.FieldRef<"LabTestCatalog", 'String'>;
    readonly price: Prisma.FieldRef<"LabTestCatalog", 'Decimal'>;
    readonly isActive: Prisma.FieldRef<"LabTestCatalog", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"LabTestCatalog", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LabTestCatalog", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"LabTestCatalog", 'DateTime'>;
}
/**
 * LabTestCatalog findUnique
 */
export type LabTestCatalogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabTestCatalog to fetch.
     */
    where: Prisma.LabTestCatalogWhereUniqueInput;
};
/**
 * LabTestCatalog findUniqueOrThrow
 */
export type LabTestCatalogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabTestCatalog to fetch.
     */
    where: Prisma.LabTestCatalogWhereUniqueInput;
};
/**
 * LabTestCatalog findFirst
 */
export type LabTestCatalogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabTestCatalog to fetch.
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabTestCatalogs to fetch.
     */
    orderBy?: Prisma.LabTestCatalogOrderByWithRelationInput | Prisma.LabTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for LabTestCatalogs.
     */
    cursor?: Prisma.LabTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabTestCatalogs.
     */
    distinct?: Prisma.LabTestCatalogScalarFieldEnum | Prisma.LabTestCatalogScalarFieldEnum[];
};
/**
 * LabTestCatalog findFirstOrThrow
 */
export type LabTestCatalogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabTestCatalog to fetch.
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabTestCatalogs to fetch.
     */
    orderBy?: Prisma.LabTestCatalogOrderByWithRelationInput | Prisma.LabTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for LabTestCatalogs.
     */
    cursor?: Prisma.LabTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabTestCatalogs.
     */
    distinct?: Prisma.LabTestCatalogScalarFieldEnum | Prisma.LabTestCatalogScalarFieldEnum[];
};
/**
 * LabTestCatalog findMany
 */
export type LabTestCatalogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which LabTestCatalogs to fetch.
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of LabTestCatalogs to fetch.
     */
    orderBy?: Prisma.LabTestCatalogOrderByWithRelationInput | Prisma.LabTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing LabTestCatalogs.
     */
    cursor?: Prisma.LabTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` LabTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` LabTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of LabTestCatalogs.
     */
    distinct?: Prisma.LabTestCatalogScalarFieldEnum | Prisma.LabTestCatalogScalarFieldEnum[];
};
/**
 * LabTestCatalog create
 */
export type LabTestCatalogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a LabTestCatalog.
     */
    data: Prisma.XOR<Prisma.LabTestCatalogCreateInput, Prisma.LabTestCatalogUncheckedCreateInput>;
};
/**
 * LabTestCatalog createMany
 */
export type LabTestCatalogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many LabTestCatalogs.
     */
    data: Prisma.LabTestCatalogCreateManyInput | Prisma.LabTestCatalogCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * LabTestCatalog update
 */
export type LabTestCatalogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a LabTestCatalog.
     */
    data: Prisma.XOR<Prisma.LabTestCatalogUpdateInput, Prisma.LabTestCatalogUncheckedUpdateInput>;
    /**
     * Choose, which LabTestCatalog to update.
     */
    where: Prisma.LabTestCatalogWhereUniqueInput;
};
/**
 * LabTestCatalog updateMany
 */
export type LabTestCatalogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update LabTestCatalogs.
     */
    data: Prisma.XOR<Prisma.LabTestCatalogUpdateManyMutationInput, Prisma.LabTestCatalogUncheckedUpdateManyInput>;
    /**
     * Filter which LabTestCatalogs to update
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * Limit how many LabTestCatalogs to update.
     */
    limit?: number;
};
/**
 * LabTestCatalog upsert
 */
export type LabTestCatalogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the LabTestCatalog to update in case it exists.
     */
    where: Prisma.LabTestCatalogWhereUniqueInput;
    /**
     * In case the LabTestCatalog found by the `where` argument doesn't exist, create a new LabTestCatalog with this data.
     */
    create: Prisma.XOR<Prisma.LabTestCatalogCreateInput, Prisma.LabTestCatalogUncheckedCreateInput>;
    /**
     * In case the LabTestCatalog was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.LabTestCatalogUpdateInput, Prisma.LabTestCatalogUncheckedUpdateInput>;
};
/**
 * LabTestCatalog delete
 */
export type LabTestCatalogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which LabTestCatalog to delete.
     */
    where: Prisma.LabTestCatalogWhereUniqueInput;
};
/**
 * LabTestCatalog deleteMany
 */
export type LabTestCatalogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which LabTestCatalogs to delete
     */
    where?: Prisma.LabTestCatalogWhereInput;
    /**
     * Limit how many LabTestCatalogs to delete.
     */
    limit?: number;
};
/**
 * LabTestCatalog.labItems
 */
export type LabTestCatalog$labItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * LabTestCatalog without action
 */
export type LabTestCatalogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=LabTestCatalog.d.ts.map