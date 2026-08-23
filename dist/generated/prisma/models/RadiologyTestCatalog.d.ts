import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model RadiologyTestCatalog
 *
 */
export type RadiologyTestCatalogModel = runtime.Types.Result.DefaultSelection<Prisma.$RadiologyTestCatalogPayload>;
export type AggregateRadiologyTestCatalog = {
    _count: RadiologyTestCatalogCountAggregateOutputType | null;
    _avg: RadiologyTestCatalogAvgAggregateOutputType | null;
    _sum: RadiologyTestCatalogSumAggregateOutputType | null;
    _min: RadiologyTestCatalogMinAggregateOutputType | null;
    _max: RadiologyTestCatalogMaxAggregateOutputType | null;
};
export type RadiologyTestCatalogAvgAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type RadiologyTestCatalogSumAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type RadiologyTestCatalogMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    modality: string | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyTestCatalogMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    modality: string | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type RadiologyTestCatalogCountAggregateOutputType = {
    id: number;
    tenantId: number;
    code: number;
    name: number;
    description: number;
    modality: number;
    price: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type RadiologyTestCatalogAvgAggregateInputType = {
    price?: true;
};
export type RadiologyTestCatalogSumAggregateInputType = {
    price?: true;
};
export type RadiologyTestCatalogMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    modality?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyTestCatalogMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    modality?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type RadiologyTestCatalogCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    code?: true;
    name?: true;
    description?: true;
    modality?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type RadiologyTestCatalogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyTestCatalog to aggregate.
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyTestCatalogs to fetch.
     */
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithRelationInput | Prisma.RadiologyTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RadiologyTestCatalogs
    **/
    _count?: true | RadiologyTestCatalogCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RadiologyTestCatalogAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RadiologyTestCatalogSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RadiologyTestCatalogMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RadiologyTestCatalogMaxAggregateInputType;
};
export type GetRadiologyTestCatalogAggregateType<T extends RadiologyTestCatalogAggregateArgs> = {
    [P in keyof T & keyof AggregateRadiologyTestCatalog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRadiologyTestCatalog[P]> : Prisma.GetScalarType<T[P], AggregateRadiologyTestCatalog[P]>;
};
export type RadiologyTestCatalogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyTestCatalogWhereInput;
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithAggregationInput | Prisma.RadiologyTestCatalogOrderByWithAggregationInput[];
    by: Prisma.RadiologyTestCatalogScalarFieldEnum[] | Prisma.RadiologyTestCatalogScalarFieldEnum;
    having?: Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RadiologyTestCatalogCountAggregateInputType | true;
    _avg?: RadiologyTestCatalogAvgAggregateInputType;
    _sum?: RadiologyTestCatalogSumAggregateInputType;
    _min?: RadiologyTestCatalogMinAggregateInputType;
    _max?: RadiologyTestCatalogMaxAggregateInputType;
};
export type RadiologyTestCatalogGroupByOutputType = {
    id: string;
    tenantId: string;
    code: string;
    name: string;
    description: string | null;
    modality: string | null;
    price: runtime.Decimal;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: RadiologyTestCatalogCountAggregateOutputType | null;
    _avg: RadiologyTestCatalogAvgAggregateOutputType | null;
    _sum: RadiologyTestCatalogSumAggregateOutputType | null;
    _min: RadiologyTestCatalogMinAggregateOutputType | null;
    _max: RadiologyTestCatalogMaxAggregateOutputType | null;
};
export type GetRadiologyTestCatalogGroupByPayload<T extends RadiologyTestCatalogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RadiologyTestCatalogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RadiologyTestCatalogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RadiologyTestCatalogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RadiologyTestCatalogGroupByOutputType[P]>;
}>>;
export type RadiologyTestCatalogWhereInput = {
    AND?: Prisma.RadiologyTestCatalogWhereInput | Prisma.RadiologyTestCatalogWhereInput[];
    OR?: Prisma.RadiologyTestCatalogWhereInput[];
    NOT?: Prisma.RadiologyTestCatalogWhereInput | Prisma.RadiologyTestCatalogWhereInput[];
    id?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    code?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    name?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    modality?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"RadiologyTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"RadiologyTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyTestCatalog"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    orderItems?: Prisma.RadiologyOrderItemListRelationFilter;
};
export type RadiologyTestCatalogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    modality?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    orderItems?: Prisma.RadiologyOrderItemOrderByRelationAggregateInput;
    _relevance?: Prisma.RadiologyTestCatalogOrderByRelevanceInput;
};
export type RadiologyTestCatalogWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_code?: Prisma.RadiologyTestCatalogTenantIdCodeCompoundUniqueInput;
    AND?: Prisma.RadiologyTestCatalogWhereInput | Prisma.RadiologyTestCatalogWhereInput[];
    OR?: Prisma.RadiologyTestCatalogWhereInput[];
    NOT?: Prisma.RadiologyTestCatalogWhereInput | Prisma.RadiologyTestCatalogWhereInput[];
    tenantId?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    code?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    name?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    modality?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"RadiologyTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"RadiologyTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyTestCatalog"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    orderItems?: Prisma.RadiologyOrderItemListRelationFilter;
}, "id" | "tenantId_code">;
export type RadiologyTestCatalogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    modality?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RadiologyTestCatalogCountOrderByAggregateInput;
    _avg?: Prisma.RadiologyTestCatalogAvgOrderByAggregateInput;
    _max?: Prisma.RadiologyTestCatalogMaxOrderByAggregateInput;
    _min?: Prisma.RadiologyTestCatalogMinOrderByAggregateInput;
    _sum?: Prisma.RadiologyTestCatalogSumOrderByAggregateInput;
};
export type RadiologyTestCatalogScalarWhereWithAggregatesInput = {
    AND?: Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput | Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput[];
    OR?: Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput | Prisma.RadiologyTestCatalogScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"RadiologyTestCatalog"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"RadiologyTestCatalog"> | string;
    code?: Prisma.StringWithAggregatesFilter<"RadiologyTestCatalog"> | string;
    name?: Prisma.StringWithAggregatesFilter<"RadiologyTestCatalog"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"RadiologyTestCatalog"> | string | null;
    modality?: Prisma.StringNullableWithAggregatesFilter<"RadiologyTestCatalog"> | string | null;
    price?: Prisma.DecimalWithAggregatesFilter<"RadiologyTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"RadiologyTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"RadiologyTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"RadiologyTestCatalog"> | Date | string | null;
};
export type RadiologyTestCatalogCreateInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyTestCatalogsInput;
    orderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyTestCatalogInput;
};
export type RadiologyTestCatalogUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyTestCatalogInput;
};
export type RadiologyTestCatalogUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyTestCatalogsNestedInput;
    orderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyTestCatalogNestedInput;
};
export type RadiologyTestCatalogUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyTestCatalogNestedInput;
};
export type RadiologyTestCatalogCreateManyInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyTestCatalogUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyTestCatalogUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyTestCatalogScalarRelationFilter = {
    is?: Prisma.RadiologyTestCatalogWhereInput;
    isNot?: Prisma.RadiologyTestCatalogWhereInput;
};
export type RadiologyTestCatalogOrderByRelevanceInput = {
    fields: Prisma.RadiologyTestCatalogOrderByRelevanceFieldEnum | Prisma.RadiologyTestCatalogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type RadiologyTestCatalogTenantIdCodeCompoundUniqueInput = {
    tenantId: string;
    code: string;
};
export type RadiologyTestCatalogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    modality?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyTestCatalogAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type RadiologyTestCatalogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    modality?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyTestCatalogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    modality?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type RadiologyTestCatalogSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type RadiologyTestCatalogListRelationFilter = {
    every?: Prisma.RadiologyTestCatalogWhereInput;
    some?: Prisma.RadiologyTestCatalogWhereInput;
    none?: Prisma.RadiologyTestCatalogWhereInput;
};
export type RadiologyTestCatalogOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RadiologyTestCatalogCreateNestedOneWithoutOrderItemsInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutOrderItemsInput;
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput;
};
export type RadiologyTestCatalogUpdateOneRequiredWithoutOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutOrderItemsInput;
    upsert?: Prisma.RadiologyTestCatalogUpsertWithoutOrderItemsInput;
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RadiologyTestCatalogUpdateToOneWithWhereWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUpdateWithoutOrderItemsInput>, Prisma.RadiologyTestCatalogUncheckedUpdateWithoutOrderItemsInput>;
};
export type RadiologyTestCatalogCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.RadiologyTestCatalogCreateWithoutTenantInput[] | Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput | Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyTestCatalogCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
};
export type RadiologyTestCatalogUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.RadiologyTestCatalogCreateWithoutTenantInput[] | Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput | Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.RadiologyTestCatalogCreateManyTenantInputEnvelope;
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
};
export type RadiologyTestCatalogUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.RadiologyTestCatalogCreateWithoutTenantInput[] | Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput | Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyTestCatalogUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyTestCatalogUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyTestCatalogCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    disconnect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    delete?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    update?: Prisma.RadiologyTestCatalogUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyTestCatalogUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyTestCatalogUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyTestCatalogUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyTestCatalogScalarWhereInput | Prisma.RadiologyTestCatalogScalarWhereInput[];
};
export type RadiologyTestCatalogUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput> | Prisma.RadiologyTestCatalogCreateWithoutTenantInput[] | Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput | Prisma.RadiologyTestCatalogCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.RadiologyTestCatalogUpsertWithWhereUniqueWithoutTenantInput | Prisma.RadiologyTestCatalogUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.RadiologyTestCatalogCreateManyTenantInputEnvelope;
    set?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    disconnect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    delete?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    connect?: Prisma.RadiologyTestCatalogWhereUniqueInput | Prisma.RadiologyTestCatalogWhereUniqueInput[];
    update?: Prisma.RadiologyTestCatalogUpdateWithWhereUniqueWithoutTenantInput | Prisma.RadiologyTestCatalogUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.RadiologyTestCatalogUpdateManyWithWhereWithoutTenantInput | Prisma.RadiologyTestCatalogUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.RadiologyTestCatalogScalarWhereInput | Prisma.RadiologyTestCatalogScalarWhereInput[];
};
export type RadiologyTestCatalogCreateWithoutOrderItemsInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutRadiologyTestCatalogsInput;
};
export type RadiologyTestCatalogUncheckedCreateWithoutOrderItemsInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyTestCatalogCreateOrConnectWithoutOrderItemsInput = {
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutOrderItemsInput>;
};
export type RadiologyTestCatalogUpsertWithoutOrderItemsInput = {
    update: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedUpdateWithoutOrderItemsInput>;
    create: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutOrderItemsInput>;
    where?: Prisma.RadiologyTestCatalogWhereInput;
};
export type RadiologyTestCatalogUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: Prisma.RadiologyTestCatalogWhereInput;
    data: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateWithoutOrderItemsInput, Prisma.RadiologyTestCatalogUncheckedUpdateWithoutOrderItemsInput>;
};
export type RadiologyTestCatalogUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutRadiologyTestCatalogsNestedInput;
};
export type RadiologyTestCatalogUncheckedUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type RadiologyTestCatalogCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemCreateNestedManyWithoutRadiologyTestCatalogInput;
};
export type RadiologyTestCatalogUncheckedCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemUncheckedCreateNestedManyWithoutRadiologyTestCatalogInput;
};
export type RadiologyTestCatalogCreateOrConnectWithoutTenantInput = {
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
    create: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput>;
};
export type RadiologyTestCatalogCreateManyTenantInputEnvelope = {
    data: Prisma.RadiologyTestCatalogCreateManyTenantInput | Prisma.RadiologyTestCatalogCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type RadiologyTestCatalogUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
    update: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.RadiologyTestCatalogCreateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedCreateWithoutTenantInput>;
};
export type RadiologyTestCatalogUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
    data: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateWithoutTenantInput, Prisma.RadiologyTestCatalogUncheckedUpdateWithoutTenantInput>;
};
export type RadiologyTestCatalogUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.RadiologyTestCatalogScalarWhereInput;
    data: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateManyMutationInput, Prisma.RadiologyTestCatalogUncheckedUpdateManyWithoutTenantInput>;
};
export type RadiologyTestCatalogScalarWhereInput = {
    AND?: Prisma.RadiologyTestCatalogScalarWhereInput | Prisma.RadiologyTestCatalogScalarWhereInput[];
    OR?: Prisma.RadiologyTestCatalogScalarWhereInput[];
    NOT?: Prisma.RadiologyTestCatalogScalarWhereInput | Prisma.RadiologyTestCatalogScalarWhereInput[];
    id?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    tenantId?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    code?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    name?: Prisma.StringFilter<"RadiologyTestCatalog"> | string;
    description?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    modality?: Prisma.StringNullableFilter<"RadiologyTestCatalog"> | string | null;
    price?: Prisma.DecimalFilter<"RadiologyTestCatalog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"RadiologyTestCatalog"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RadiologyTestCatalog"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"RadiologyTestCatalog"> | Date | string | null;
};
export type RadiologyTestCatalogCreateManyTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    modality?: string | null;
    price?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type RadiologyTestCatalogUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemUpdateManyWithoutRadiologyTestCatalogNestedInput;
};
export type RadiologyTestCatalogUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderItems?: Prisma.RadiologyOrderItemUncheckedUpdateManyWithoutRadiologyTestCatalogNestedInput;
};
export type RadiologyTestCatalogUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type RadiologyTestCatalogCountOutputType
 */
export type RadiologyTestCatalogCountOutputType = {
    orderItems: number;
};
export type RadiologyTestCatalogCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItems?: boolean | RadiologyTestCatalogCountOutputTypeCountOrderItemsArgs;
};
/**
 * RadiologyTestCatalogCountOutputType without action
 */
export type RadiologyTestCatalogCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyTestCatalogCountOutputType
     */
    select?: Prisma.RadiologyTestCatalogCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RadiologyTestCatalogCountOutputType without action
 */
export type RadiologyTestCatalogCountOutputTypeCountOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderItemWhereInput;
};
export type RadiologyTestCatalogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    modality?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.RadiologyTestCatalog$orderItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RadiologyTestCatalogCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["radiologyTestCatalog"]>;
export type RadiologyTestCatalogSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    modality?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type RadiologyTestCatalogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "code" | "name" | "description" | "modality" | "price" | "isActive" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["radiologyTestCatalog"]>;
export type RadiologyTestCatalogInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.RadiologyTestCatalog$orderItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RadiologyTestCatalogCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $RadiologyTestCatalogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RadiologyTestCatalog";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        orderItems: Prisma.$RadiologyOrderItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        code: string;
        name: string;
        description: string | null;
        modality: string | null;
        price: runtime.Decimal;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["radiologyTestCatalog"]>;
    composites: {};
};
export type RadiologyTestCatalogGetPayload<S extends boolean | null | undefined | RadiologyTestCatalogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload, S>;
export type RadiologyTestCatalogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RadiologyTestCatalogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RadiologyTestCatalogCountAggregateInputType | true;
};
export interface RadiologyTestCatalogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RadiologyTestCatalog'];
        meta: {
            name: 'RadiologyTestCatalog';
        };
    };
    /**
     * Find zero or one RadiologyTestCatalog that matches the filter.
     * @param {RadiologyTestCatalogFindUniqueArgs} args - Arguments to find a RadiologyTestCatalog
     * @example
     * // Get one RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RadiologyTestCatalogFindUniqueArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one RadiologyTestCatalog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RadiologyTestCatalogFindUniqueOrThrowArgs} args - Arguments to find a RadiologyTestCatalog
     * @example
     * // Get one RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RadiologyTestCatalogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyTestCatalog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogFindFirstArgs} args - Arguments to find a RadiologyTestCatalog
     * @example
     * // Get one RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RadiologyTestCatalogFindFirstArgs>(args?: Prisma.SelectSubset<T, RadiologyTestCatalogFindFirstArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RadiologyTestCatalog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogFindFirstOrThrowArgs} args - Arguments to find a RadiologyTestCatalog
     * @example
     * // Get one RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RadiologyTestCatalogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RadiologyTestCatalogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more RadiologyTestCatalogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RadiologyTestCatalogs
     * const radiologyTestCatalogs = await prisma.radiologyTestCatalog.findMany()
     *
     * // Get first 10 RadiologyTestCatalogs
     * const radiologyTestCatalogs = await prisma.radiologyTestCatalog.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const radiologyTestCatalogWithIdOnly = await prisma.radiologyTestCatalog.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RadiologyTestCatalogFindManyArgs>(args?: Prisma.SelectSubset<T, RadiologyTestCatalogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a RadiologyTestCatalog.
     * @param {RadiologyTestCatalogCreateArgs} args - Arguments to create a RadiologyTestCatalog.
     * @example
     * // Create one RadiologyTestCatalog
     * const RadiologyTestCatalog = await prisma.radiologyTestCatalog.create({
     *   data: {
     *     // ... data to create a RadiologyTestCatalog
     *   }
     * })
     *
     */
    create<T extends RadiologyTestCatalogCreateArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogCreateArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many RadiologyTestCatalogs.
     * @param {RadiologyTestCatalogCreateManyArgs} args - Arguments to create many RadiologyTestCatalogs.
     * @example
     * // Create many RadiologyTestCatalogs
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RadiologyTestCatalogCreateManyArgs>(args?: Prisma.SelectSubset<T, RadiologyTestCatalogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a RadiologyTestCatalog.
     * @param {RadiologyTestCatalogDeleteArgs} args - Arguments to delete one RadiologyTestCatalog.
     * @example
     * // Delete one RadiologyTestCatalog
     * const RadiologyTestCatalog = await prisma.radiologyTestCatalog.delete({
     *   where: {
     *     // ... filter to delete one RadiologyTestCatalog
     *   }
     * })
     *
     */
    delete<T extends RadiologyTestCatalogDeleteArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogDeleteArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one RadiologyTestCatalog.
     * @param {RadiologyTestCatalogUpdateArgs} args - Arguments to update one RadiologyTestCatalog.
     * @example
     * // Update one RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RadiologyTestCatalogUpdateArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogUpdateArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more RadiologyTestCatalogs.
     * @param {RadiologyTestCatalogDeleteManyArgs} args - Arguments to filter RadiologyTestCatalogs to delete.
     * @example
     * // Delete a few RadiologyTestCatalogs
     * const { count } = await prisma.radiologyTestCatalog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RadiologyTestCatalogDeleteManyArgs>(args?: Prisma.SelectSubset<T, RadiologyTestCatalogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RadiologyTestCatalogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RadiologyTestCatalogs
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RadiologyTestCatalogUpdateManyArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one RadiologyTestCatalog.
     * @param {RadiologyTestCatalogUpsertArgs} args - Arguments to update or create a RadiologyTestCatalog.
     * @example
     * // Update or create a RadiologyTestCatalog
     * const radiologyTestCatalog = await prisma.radiologyTestCatalog.upsert({
     *   create: {
     *     // ... data to create a RadiologyTestCatalog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RadiologyTestCatalog we want to update
     *   }
     * })
     */
    upsert<T extends RadiologyTestCatalogUpsertArgs>(args: Prisma.SelectSubset<T, RadiologyTestCatalogUpsertArgs<ExtArgs>>): Prisma.Prisma__RadiologyTestCatalogClient<runtime.Types.Result.GetResult<Prisma.$RadiologyTestCatalogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of RadiologyTestCatalogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogCountArgs} args - Arguments to filter RadiologyTestCatalogs to count.
     * @example
     * // Count the number of RadiologyTestCatalogs
     * const count = await prisma.radiologyTestCatalog.count({
     *   where: {
     *     // ... the filter for the RadiologyTestCatalogs we want to count
     *   }
     * })
    **/
    count<T extends RadiologyTestCatalogCountArgs>(args?: Prisma.Subset<T, RadiologyTestCatalogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RadiologyTestCatalogCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a RadiologyTestCatalog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RadiologyTestCatalogAggregateArgs>(args: Prisma.Subset<T, RadiologyTestCatalogAggregateArgs>): Prisma.PrismaPromise<GetRadiologyTestCatalogAggregateType<T>>;
    /**
     * Group by RadiologyTestCatalog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RadiologyTestCatalogGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RadiologyTestCatalogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RadiologyTestCatalogGroupByArgs['orderBy'];
    } : {
        orderBy?: RadiologyTestCatalogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RadiologyTestCatalogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRadiologyTestCatalogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RadiologyTestCatalog model
     */
    readonly fields: RadiologyTestCatalogFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for RadiologyTestCatalog.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RadiologyTestCatalogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orderItems<T extends Prisma.RadiologyTestCatalog$orderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RadiologyTestCatalog$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the RadiologyTestCatalog model
 */
export interface RadiologyTestCatalogFieldRefs {
    readonly id: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly tenantId: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly code: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly name: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly description: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly modality: Prisma.FieldRef<"RadiologyTestCatalog", 'String'>;
    readonly price: Prisma.FieldRef<"RadiologyTestCatalog", 'Decimal'>;
    readonly isActive: Prisma.FieldRef<"RadiologyTestCatalog", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"RadiologyTestCatalog", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"RadiologyTestCatalog", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"RadiologyTestCatalog", 'DateTime'>;
}
/**
 * RadiologyTestCatalog findUnique
 */
export type RadiologyTestCatalogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyTestCatalog to fetch.
     */
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
};
/**
 * RadiologyTestCatalog findUniqueOrThrow
 */
export type RadiologyTestCatalogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyTestCatalog to fetch.
     */
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
};
/**
 * RadiologyTestCatalog findFirst
 */
export type RadiologyTestCatalogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyTestCatalog to fetch.
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyTestCatalogs to fetch.
     */
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithRelationInput | Prisma.RadiologyTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyTestCatalogs.
     */
    cursor?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyTestCatalogs.
     */
    distinct?: Prisma.RadiologyTestCatalogScalarFieldEnum | Prisma.RadiologyTestCatalogScalarFieldEnum[];
};
/**
 * RadiologyTestCatalog findFirstOrThrow
 */
export type RadiologyTestCatalogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyTestCatalog to fetch.
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyTestCatalogs to fetch.
     */
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithRelationInput | Prisma.RadiologyTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RadiologyTestCatalogs.
     */
    cursor?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyTestCatalogs.
     */
    distinct?: Prisma.RadiologyTestCatalogScalarFieldEnum | Prisma.RadiologyTestCatalogScalarFieldEnum[];
};
/**
 * RadiologyTestCatalog findMany
 */
export type RadiologyTestCatalogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RadiologyTestCatalogs to fetch.
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RadiologyTestCatalogs to fetch.
     */
    orderBy?: Prisma.RadiologyTestCatalogOrderByWithRelationInput | Prisma.RadiologyTestCatalogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RadiologyTestCatalogs.
     */
    cursor?: Prisma.RadiologyTestCatalogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RadiologyTestCatalogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RadiologyTestCatalogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RadiologyTestCatalogs.
     */
    distinct?: Prisma.RadiologyTestCatalogScalarFieldEnum | Prisma.RadiologyTestCatalogScalarFieldEnum[];
};
/**
 * RadiologyTestCatalog create
 */
export type RadiologyTestCatalogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a RadiologyTestCatalog.
     */
    data: Prisma.XOR<Prisma.RadiologyTestCatalogCreateInput, Prisma.RadiologyTestCatalogUncheckedCreateInput>;
};
/**
 * RadiologyTestCatalog createMany
 */
export type RadiologyTestCatalogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many RadiologyTestCatalogs.
     */
    data: Prisma.RadiologyTestCatalogCreateManyInput | Prisma.RadiologyTestCatalogCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * RadiologyTestCatalog update
 */
export type RadiologyTestCatalogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a RadiologyTestCatalog.
     */
    data: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateInput, Prisma.RadiologyTestCatalogUncheckedUpdateInput>;
    /**
     * Choose, which RadiologyTestCatalog to update.
     */
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
};
/**
 * RadiologyTestCatalog updateMany
 */
export type RadiologyTestCatalogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update RadiologyTestCatalogs.
     */
    data: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateManyMutationInput, Prisma.RadiologyTestCatalogUncheckedUpdateManyInput>;
    /**
     * Filter which RadiologyTestCatalogs to update
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * Limit how many RadiologyTestCatalogs to update.
     */
    limit?: number;
};
/**
 * RadiologyTestCatalog upsert
 */
export type RadiologyTestCatalogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the RadiologyTestCatalog to update in case it exists.
     */
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
    /**
     * In case the RadiologyTestCatalog found by the `where` argument doesn't exist, create a new RadiologyTestCatalog with this data.
     */
    create: Prisma.XOR<Prisma.RadiologyTestCatalogCreateInput, Prisma.RadiologyTestCatalogUncheckedCreateInput>;
    /**
     * In case the RadiologyTestCatalog was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RadiologyTestCatalogUpdateInput, Prisma.RadiologyTestCatalogUncheckedUpdateInput>;
};
/**
 * RadiologyTestCatalog delete
 */
export type RadiologyTestCatalogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which RadiologyTestCatalog to delete.
     */
    where: Prisma.RadiologyTestCatalogWhereUniqueInput;
};
/**
 * RadiologyTestCatalog deleteMany
 */
export type RadiologyTestCatalogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RadiologyTestCatalogs to delete
     */
    where?: Prisma.RadiologyTestCatalogWhereInput;
    /**
     * Limit how many RadiologyTestCatalogs to delete.
     */
    limit?: number;
};
/**
 * RadiologyTestCatalog.orderItems
 */
export type RadiologyTestCatalog$orderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * RadiologyTestCatalog without action
 */
export type RadiologyTestCatalogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=RadiologyTestCatalog.d.ts.map