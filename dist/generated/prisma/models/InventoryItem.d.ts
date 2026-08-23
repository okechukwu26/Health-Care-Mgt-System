import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model InventoryItem
 *
 */
export type InventoryItemModel = runtime.Types.Result.DefaultSelection<Prisma.$InventoryItemPayload>;
export type AggregateInventoryItem = {
    _count: InventoryItemCountAggregateOutputType | null;
    _avg: InventoryItemAvgAggregateOutputType | null;
    _sum: InventoryItemSumAggregateOutputType | null;
    _min: InventoryItemMinAggregateOutputType | null;
    _max: InventoryItemMaxAggregateOutputType | null;
};
export type InventoryItemAvgAggregateOutputType = {
    reorderLevel: runtime.Decimal | null;
    currentStock: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
};
export type InventoryItemSumAggregateOutputType = {
    reorderLevel: runtime.Decimal | null;
    currentStock: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
};
export type InventoryItemMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    code: string | null;
    name: string | null;
    type: $Enums.InventoryItemType | null;
    description: string | null;
    unitOfMeasure: string | null;
    reorderLevel: runtime.Decimal | null;
    currentStock: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type InventoryItemMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    code: string | null;
    name: string | null;
    type: $Enums.InventoryItemType | null;
    description: string | null;
    unitOfMeasure: string | null;
    reorderLevel: runtime.Decimal | null;
    currentStock: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type InventoryItemCountAggregateOutputType = {
    id: number;
    tenantId: number;
    locationId: number;
    code: number;
    name: number;
    type: number;
    description: number;
    unitOfMeasure: number;
    reorderLevel: number;
    currentStock: number;
    unitCost: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type InventoryItemAvgAggregateInputType = {
    reorderLevel?: true;
    currentStock?: true;
    unitCost?: true;
};
export type InventoryItemSumAggregateInputType = {
    reorderLevel?: true;
    currentStock?: true;
    unitCost?: true;
};
export type InventoryItemMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    type?: true;
    description?: true;
    unitOfMeasure?: true;
    reorderLevel?: true;
    currentStock?: true;
    unitCost?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type InventoryItemMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    type?: true;
    description?: true;
    unitOfMeasure?: true;
    reorderLevel?: true;
    currentStock?: true;
    unitCost?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type InventoryItemCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    type?: true;
    description?: true;
    unitOfMeasure?: true;
    reorderLevel?: true;
    currentStock?: true;
    unitCost?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type InventoryItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryItem to aggregate.
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: Prisma.InventoryItemOrderByWithRelationInput | Prisma.InventoryItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.InventoryItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InventoryItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned InventoryItems
    **/
    _count?: true | InventoryItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: InventoryItemAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: InventoryItemSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: InventoryItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: InventoryItemMaxAggregateInputType;
};
export type GetInventoryItemAggregateType<T extends InventoryItemAggregateArgs> = {
    [P in keyof T & keyof AggregateInventoryItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateInventoryItem[P]> : Prisma.GetScalarType<T[P], AggregateInventoryItem[P]>;
};
export type InventoryItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InventoryItemWhereInput;
    orderBy?: Prisma.InventoryItemOrderByWithAggregationInput | Prisma.InventoryItemOrderByWithAggregationInput[];
    by: Prisma.InventoryItemScalarFieldEnum[] | Prisma.InventoryItemScalarFieldEnum;
    having?: Prisma.InventoryItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: InventoryItemCountAggregateInputType | true;
    _avg?: InventoryItemAvgAggregateInputType;
    _sum?: InventoryItemSumAggregateInputType;
    _min?: InventoryItemMinAggregateInputType;
    _max?: InventoryItemMaxAggregateInputType;
};
export type InventoryItemGroupByOutputType = {
    id: string;
    tenantId: string;
    locationId: string | null;
    code: string;
    name: string;
    type: $Enums.InventoryItemType;
    description: string | null;
    unitOfMeasure: string | null;
    reorderLevel: runtime.Decimal | null;
    currentStock: runtime.Decimal;
    unitCost: runtime.Decimal;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: InventoryItemCountAggregateOutputType | null;
    _avg: InventoryItemAvgAggregateOutputType | null;
    _sum: InventoryItemSumAggregateOutputType | null;
    _min: InventoryItemMinAggregateOutputType | null;
    _max: InventoryItemMaxAggregateOutputType | null;
};
export type GetInventoryItemGroupByPayload<T extends InventoryItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<InventoryItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof InventoryItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], InventoryItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], InventoryItemGroupByOutputType[P]>;
}>>;
export type InventoryItemWhereInput = {
    AND?: Prisma.InventoryItemWhereInput | Prisma.InventoryItemWhereInput[];
    OR?: Prisma.InventoryItemWhereInput[];
    NOT?: Prisma.InventoryItemWhereInput | Prisma.InventoryItemWhereInput[];
    id?: Prisma.StringFilter<"InventoryItem"> | string;
    tenantId?: Prisma.StringFilter<"InventoryItem"> | string;
    locationId?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    code?: Prisma.StringFilter<"InventoryItem"> | string;
    name?: Prisma.StringFilter<"InventoryItem"> | string;
    type?: Prisma.EnumInventoryItemTypeFilter<"InventoryItem"> | $Enums.InventoryItemType;
    description?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    unitOfMeasure?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    reorderLevel?: Prisma.DecimalNullableFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"InventoryItem"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InventoryItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    stockMovements?: Prisma.StockMovementListRelationFilter;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
};
export type InventoryItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    unitOfMeasure?: Prisma.SortOrderInput | Prisma.SortOrder;
    reorderLevel?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    stockMovements?: Prisma.StockMovementOrderByRelationAggregateInput;
    dispenseItems?: Prisma.DispenseItemOrderByRelationAggregateInput;
    _relevance?: Prisma.InventoryItemOrderByRelevanceInput;
};
export type InventoryItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_code?: Prisma.InventoryItemTenantIdCodeCompoundUniqueInput;
    AND?: Prisma.InventoryItemWhereInput | Prisma.InventoryItemWhereInput[];
    OR?: Prisma.InventoryItemWhereInput[];
    NOT?: Prisma.InventoryItemWhereInput | Prisma.InventoryItemWhereInput[];
    tenantId?: Prisma.StringFilter<"InventoryItem"> | string;
    locationId?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    code?: Prisma.StringFilter<"InventoryItem"> | string;
    name?: Prisma.StringFilter<"InventoryItem"> | string;
    type?: Prisma.EnumInventoryItemTypeFilter<"InventoryItem"> | $Enums.InventoryItemType;
    description?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    unitOfMeasure?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    reorderLevel?: Prisma.DecimalNullableFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"InventoryItem"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InventoryItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    stockMovements?: Prisma.StockMovementListRelationFilter;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
}, "id" | "tenantId_code">;
export type InventoryItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    unitOfMeasure?: Prisma.SortOrderInput | Prisma.SortOrder;
    reorderLevel?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.InventoryItemCountOrderByAggregateInput;
    _avg?: Prisma.InventoryItemAvgOrderByAggregateInput;
    _max?: Prisma.InventoryItemMaxOrderByAggregateInput;
    _min?: Prisma.InventoryItemMinOrderByAggregateInput;
    _sum?: Prisma.InventoryItemSumOrderByAggregateInput;
};
export type InventoryItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.InventoryItemScalarWhereWithAggregatesInput | Prisma.InventoryItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.InventoryItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.InventoryItemScalarWhereWithAggregatesInput | Prisma.InventoryItemScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"InventoryItem"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"InventoryItem"> | string;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"InventoryItem"> | string | null;
    code?: Prisma.StringWithAggregatesFilter<"InventoryItem"> | string;
    name?: Prisma.StringWithAggregatesFilter<"InventoryItem"> | string;
    type?: Prisma.EnumInventoryItemTypeWithAggregatesFilter<"InventoryItem"> | $Enums.InventoryItemType;
    description?: Prisma.StringNullableWithAggregatesFilter<"InventoryItem"> | string | null;
    unitOfMeasure?: Prisma.StringNullableWithAggregatesFilter<"InventoryItem"> | string | null;
    reorderLevel?: Prisma.DecimalNullableWithAggregatesFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalWithAggregatesFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalWithAggregatesFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"InventoryItem"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"InventoryItem"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"InventoryItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"InventoryItem"> | Date | string | null;
};
export type InventoryItemCreateInput = {
    id?: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInventoryItemsInput;
    location?: Prisma.LocationCreateNestedOneWithoutInventoryItemsInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInventoryItemsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutInventoryItemsNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemCreateManyInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InventoryItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InventoryItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InventoryItemOrderByRelevanceInput = {
    fields: Prisma.InventoryItemOrderByRelevanceFieldEnum | Prisma.InventoryItemOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type InventoryItemTenantIdCodeCompoundUniqueInput = {
    tenantId: string;
    code: string;
};
export type InventoryItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    unitOfMeasure?: Prisma.SortOrder;
    reorderLevel?: Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InventoryItemAvgOrderByAggregateInput = {
    reorderLevel?: Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
};
export type InventoryItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    unitOfMeasure?: Prisma.SortOrder;
    reorderLevel?: Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InventoryItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    unitOfMeasure?: Prisma.SortOrder;
    reorderLevel?: Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InventoryItemSumOrderByAggregateInput = {
    reorderLevel?: Prisma.SortOrder;
    currentStock?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
};
export type InventoryItemScalarRelationFilter = {
    is?: Prisma.InventoryItemWhereInput;
    isNot?: Prisma.InventoryItemWhereInput;
};
export type InventoryItemListRelationFilter = {
    every?: Prisma.InventoryItemWhereInput;
    some?: Prisma.InventoryItemWhereInput;
    none?: Prisma.InventoryItemWhereInput;
};
export type InventoryItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type InventoryItemNullableScalarRelationFilter = {
    is?: Prisma.InventoryItemWhereInput | null;
    isNot?: Prisma.InventoryItemWhereInput | null;
};
export type EnumInventoryItemTypeFieldUpdateOperationsInput = {
    set?: $Enums.InventoryItemType;
};
export type InventoryItemCreateNestedOneWithoutStockMovementsInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutStockMovementsInput;
    connect?: Prisma.InventoryItemWhereUniqueInput;
};
export type InventoryItemUpdateOneRequiredWithoutStockMovementsNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedCreateWithoutStockMovementsInput>;
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutStockMovementsInput;
    upsert?: Prisma.InventoryItemUpsertWithoutStockMovementsInput;
    connect?: Prisma.InventoryItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.InventoryItemUpdateToOneWithWhereWithoutStockMovementsInput, Prisma.InventoryItemUpdateWithoutStockMovementsInput>, Prisma.InventoryItemUncheckedUpdateWithoutStockMovementsInput>;
};
export type InventoryItemCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput> | Prisma.InventoryItemCreateWithoutLocationInput[] | Prisma.InventoryItemUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutLocationInput | Prisma.InventoryItemCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.InventoryItemCreateManyLocationInputEnvelope;
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
};
export type InventoryItemUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput> | Prisma.InventoryItemCreateWithoutLocationInput[] | Prisma.InventoryItemUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutLocationInput | Prisma.InventoryItemCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.InventoryItemCreateManyLocationInputEnvelope;
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
};
export type InventoryItemUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput> | Prisma.InventoryItemCreateWithoutLocationInput[] | Prisma.InventoryItemUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutLocationInput | Prisma.InventoryItemCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.InventoryItemUpsertWithWhereUniqueWithoutLocationInput | Prisma.InventoryItemUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.InventoryItemCreateManyLocationInputEnvelope;
    set?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    disconnect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    delete?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    update?: Prisma.InventoryItemUpdateWithWhereUniqueWithoutLocationInput | Prisma.InventoryItemUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.InventoryItemUpdateManyWithWhereWithoutLocationInput | Prisma.InventoryItemUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
};
export type InventoryItemUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput> | Prisma.InventoryItemCreateWithoutLocationInput[] | Prisma.InventoryItemUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutLocationInput | Prisma.InventoryItemCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.InventoryItemUpsertWithWhereUniqueWithoutLocationInput | Prisma.InventoryItemUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.InventoryItemCreateManyLocationInputEnvelope;
    set?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    disconnect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    delete?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    update?: Prisma.InventoryItemUpdateWithWhereUniqueWithoutLocationInput | Prisma.InventoryItemUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.InventoryItemUpdateManyWithWhereWithoutLocationInput | Prisma.InventoryItemUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
};
export type InventoryItemCreateNestedOneWithoutDispenseItemsInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutDispenseItemsInput;
    connect?: Prisma.InventoryItemWhereUniqueInput;
};
export type InventoryItemUpdateOneWithoutDispenseItemsNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutDispenseItemsInput;
    upsert?: Prisma.InventoryItemUpsertWithoutDispenseItemsInput;
    disconnect?: Prisma.InventoryItemWhereInput | boolean;
    delete?: Prisma.InventoryItemWhereInput | boolean;
    connect?: Prisma.InventoryItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.InventoryItemUpdateToOneWithWhereWithoutDispenseItemsInput, Prisma.InventoryItemUpdateWithoutDispenseItemsInput>, Prisma.InventoryItemUncheckedUpdateWithoutDispenseItemsInput>;
};
export type InventoryItemCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput> | Prisma.InventoryItemCreateWithoutTenantInput[] | Prisma.InventoryItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutTenantInput | Prisma.InventoryItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.InventoryItemCreateManyTenantInputEnvelope;
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
};
export type InventoryItemUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput> | Prisma.InventoryItemCreateWithoutTenantInput[] | Prisma.InventoryItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutTenantInput | Prisma.InventoryItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.InventoryItemCreateManyTenantInputEnvelope;
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
};
export type InventoryItemUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput> | Prisma.InventoryItemCreateWithoutTenantInput[] | Prisma.InventoryItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutTenantInput | Prisma.InventoryItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.InventoryItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.InventoryItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.InventoryItemCreateManyTenantInputEnvelope;
    set?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    disconnect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    delete?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    update?: Prisma.InventoryItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.InventoryItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.InventoryItemUpdateManyWithWhereWithoutTenantInput | Prisma.InventoryItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
};
export type InventoryItemUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput> | Prisma.InventoryItemCreateWithoutTenantInput[] | Prisma.InventoryItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InventoryItemCreateOrConnectWithoutTenantInput | Prisma.InventoryItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.InventoryItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.InventoryItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.InventoryItemCreateManyTenantInputEnvelope;
    set?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    disconnect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    delete?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    connect?: Prisma.InventoryItemWhereUniqueInput | Prisma.InventoryItemWhereUniqueInput[];
    update?: Prisma.InventoryItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.InventoryItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.InventoryItemUpdateManyWithWhereWithoutTenantInput | Prisma.InventoryItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
};
export type InventoryItemCreateWithoutStockMovementsInput = {
    id?: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInventoryItemsInput;
    location?: Prisma.LocationCreateNestedOneWithoutInventoryItemsInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUncheckedCreateWithoutStockMovementsInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemCreateOrConnectWithoutStockMovementsInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedCreateWithoutStockMovementsInput>;
};
export type InventoryItemUpsertWithoutStockMovementsInput = {
    update: Prisma.XOR<Prisma.InventoryItemUpdateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedUpdateWithoutStockMovementsInput>;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedCreateWithoutStockMovementsInput>;
    where?: Prisma.InventoryItemWhereInput;
};
export type InventoryItemUpdateToOneWithWhereWithoutStockMovementsInput = {
    where?: Prisma.InventoryItemWhereInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateWithoutStockMovementsInput, Prisma.InventoryItemUncheckedUpdateWithoutStockMovementsInput>;
};
export type InventoryItemUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInventoryItemsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutInventoryItemsNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateWithoutStockMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemCreateWithoutLocationInput = {
    id?: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInventoryItemsInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemCreateOrConnectWithoutLocationInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput>;
};
export type InventoryItemCreateManyLocationInputEnvelope = {
    data: Prisma.InventoryItemCreateManyLocationInput | Prisma.InventoryItemCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type InventoryItemUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.InventoryItemUpdateWithoutLocationInput, Prisma.InventoryItemUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutLocationInput, Prisma.InventoryItemUncheckedCreateWithoutLocationInput>;
};
export type InventoryItemUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateWithoutLocationInput, Prisma.InventoryItemUncheckedUpdateWithoutLocationInput>;
};
export type InventoryItemUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.InventoryItemScalarWhereInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateManyMutationInput, Prisma.InventoryItemUncheckedUpdateManyWithoutLocationInput>;
};
export type InventoryItemScalarWhereInput = {
    AND?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
    OR?: Prisma.InventoryItemScalarWhereInput[];
    NOT?: Prisma.InventoryItemScalarWhereInput | Prisma.InventoryItemScalarWhereInput[];
    id?: Prisma.StringFilter<"InventoryItem"> | string;
    tenantId?: Prisma.StringFilter<"InventoryItem"> | string;
    locationId?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    code?: Prisma.StringFilter<"InventoryItem"> | string;
    name?: Prisma.StringFilter<"InventoryItem"> | string;
    type?: Prisma.EnumInventoryItemTypeFilter<"InventoryItem"> | $Enums.InventoryItemType;
    description?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    unitOfMeasure?: Prisma.StringNullableFilter<"InventoryItem"> | string | null;
    reorderLevel?: Prisma.DecimalNullableFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFilter<"InventoryItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"InventoryItem"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InventoryItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InventoryItem"> | Date | string | null;
};
export type InventoryItemCreateWithoutDispenseItemsInput = {
    id?: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInventoryItemsInput;
    location?: Prisma.LocationCreateNestedOneWithoutInventoryItemsInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUncheckedCreateWithoutDispenseItemsInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemCreateOrConnectWithoutDispenseItemsInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedCreateWithoutDispenseItemsInput>;
};
export type InventoryItemUpsertWithoutDispenseItemsInput = {
    update: Prisma.XOR<Prisma.InventoryItemUpdateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedUpdateWithoutDispenseItemsInput>;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedCreateWithoutDispenseItemsInput>;
    where?: Prisma.InventoryItemWhereInput;
};
export type InventoryItemUpdateToOneWithWhereWithoutDispenseItemsInput = {
    where?: Prisma.InventoryItemWhereInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateWithoutDispenseItemsInput, Prisma.InventoryItemUncheckedUpdateWithoutDispenseItemsInput>;
};
export type InventoryItemUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInventoryItemsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutInventoryItemsNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    location?: Prisma.LocationCreateNestedOneWithoutInventoryItemsInput;
    stockMovements?: Prisma.StockMovementCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemUncheckedCreateWithoutTenantInput = {
    id?: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedCreateNestedManyWithoutInventoryItemInput;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutInventoryItemInput;
};
export type InventoryItemCreateOrConnectWithoutTenantInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput>;
};
export type InventoryItemCreateManyTenantInputEnvelope = {
    data: Prisma.InventoryItemCreateManyTenantInput | Prisma.InventoryItemCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type InventoryItemUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.InventoryItemUpdateWithoutTenantInput, Prisma.InventoryItemUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.InventoryItemCreateWithoutTenantInput, Prisma.InventoryItemUncheckedCreateWithoutTenantInput>;
};
export type InventoryItemUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.InventoryItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateWithoutTenantInput, Prisma.InventoryItemUncheckedUpdateWithoutTenantInput>;
};
export type InventoryItemUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.InventoryItemScalarWhereInput;
    data: Prisma.XOR<Prisma.InventoryItemUpdateManyMutationInput, Prisma.InventoryItemUncheckedUpdateManyWithoutTenantInput>;
};
export type InventoryItemCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InventoryItemUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInventoryItemsNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InventoryItemCreateManyTenantInput = {
    id?: string;
    locationId?: string | null;
    code: string;
    name: string;
    type?: $Enums.InventoryItemType;
    description?: string | null;
    unitOfMeasure?: string | null;
    reorderLevel?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InventoryItemUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    location?: Prisma.LocationUpdateOneWithoutInventoryItemsNestedInput;
    stockMovements?: Prisma.StockMovementUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    stockMovements?: Prisma.StockMovementUncheckedUpdateManyWithoutInventoryItemNestedInput;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutInventoryItemNestedInput;
};
export type InventoryItemUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumInventoryItemTypeFieldUpdateOperationsInput | $Enums.InventoryItemType;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unitOfMeasure?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reorderLevel?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    currentStock?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitCost?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type InventoryItemCountOutputType
 */
export type InventoryItemCountOutputType = {
    stockMovements: number;
    dispenseItems: number;
};
export type InventoryItemCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    stockMovements?: boolean | InventoryItemCountOutputTypeCountStockMovementsArgs;
    dispenseItems?: boolean | InventoryItemCountOutputTypeCountDispenseItemsArgs;
};
/**
 * InventoryItemCountOutputType without action
 */
export type InventoryItemCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItemCountOutputType
     */
    select?: Prisma.InventoryItemCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * InventoryItemCountOutputType without action
 */
export type InventoryItemCountOutputTypeCountStockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StockMovementWhereInput;
};
/**
 * InventoryItemCountOutputType without action
 */
export type InventoryItemCountOutputTypeCountDispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseItemWhereInput;
};
export type InventoryItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    description?: boolean;
    unitOfMeasure?: boolean;
    reorderLevel?: boolean;
    currentStock?: boolean;
    unitCost?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.InventoryItem$locationArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.InventoryItem$stockMovementsArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.InventoryItem$dispenseItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.InventoryItemCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["inventoryItem"]>;
export type InventoryItemSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    code?: boolean;
    name?: boolean;
    type?: boolean;
    description?: boolean;
    unitOfMeasure?: boolean;
    reorderLevel?: boolean;
    currentStock?: boolean;
    unitCost?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type InventoryItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "locationId" | "code" | "name" | "type" | "description" | "unitOfMeasure" | "reorderLevel" | "currentStock" | "unitCost" | "isActive" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["inventoryItem"]>;
export type InventoryItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.InventoryItem$locationArgs<ExtArgs>;
    stockMovements?: boolean | Prisma.InventoryItem$stockMovementsArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.InventoryItem$dispenseItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.InventoryItemCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $InventoryItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "InventoryItem";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs> | null;
        stockMovements: Prisma.$StockMovementPayload<ExtArgs>[];
        dispenseItems: Prisma.$DispenseItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        locationId: string | null;
        code: string;
        name: string;
        type: $Enums.InventoryItemType;
        description: string | null;
        unitOfMeasure: string | null;
        reorderLevel: runtime.Decimal | null;
        currentStock: runtime.Decimal;
        unitCost: runtime.Decimal;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["inventoryItem"]>;
    composites: {};
};
export type InventoryItemGetPayload<S extends boolean | null | undefined | InventoryItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload, S>;
export type InventoryItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<InventoryItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: InventoryItemCountAggregateInputType | true;
};
export interface InventoryItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['InventoryItem'];
        meta: {
            name: 'InventoryItem';
        };
    };
    /**
     * Find zero or one InventoryItem that matches the filter.
     * @param {InventoryItemFindUniqueArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryItemFindUniqueArgs>(args: Prisma.SelectSubset<T, InventoryItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one InventoryItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InventoryItemFindUniqueOrThrowArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, InventoryItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first InventoryItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindFirstArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryItemFindFirstArgs>(args?: Prisma.SelectSubset<T, InventoryItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first InventoryItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindFirstOrThrowArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, InventoryItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more InventoryItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InventoryItems
     * const inventoryItems = await prisma.inventoryItem.findMany()
     *
     * // Get first 10 InventoryItems
     * const inventoryItems = await prisma.inventoryItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const inventoryItemWithIdOnly = await prisma.inventoryItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends InventoryItemFindManyArgs>(args?: Prisma.SelectSubset<T, InventoryItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a InventoryItem.
     * @param {InventoryItemCreateArgs} args - Arguments to create a InventoryItem.
     * @example
     * // Create one InventoryItem
     * const InventoryItem = await prisma.inventoryItem.create({
     *   data: {
     *     // ... data to create a InventoryItem
     *   }
     * })
     *
     */
    create<T extends InventoryItemCreateArgs>(args: Prisma.SelectSubset<T, InventoryItemCreateArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many InventoryItems.
     * @param {InventoryItemCreateManyArgs} args - Arguments to create many InventoryItems.
     * @example
     * // Create many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends InventoryItemCreateManyArgs>(args?: Prisma.SelectSubset<T, InventoryItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a InventoryItem.
     * @param {InventoryItemDeleteArgs} args - Arguments to delete one InventoryItem.
     * @example
     * // Delete one InventoryItem
     * const InventoryItem = await prisma.inventoryItem.delete({
     *   where: {
     *     // ... filter to delete one InventoryItem
     *   }
     * })
     *
     */
    delete<T extends InventoryItemDeleteArgs>(args: Prisma.SelectSubset<T, InventoryItemDeleteArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one InventoryItem.
     * @param {InventoryItemUpdateArgs} args - Arguments to update one InventoryItem.
     * @example
     * // Update one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends InventoryItemUpdateArgs>(args: Prisma.SelectSubset<T, InventoryItemUpdateArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more InventoryItems.
     * @param {InventoryItemDeleteManyArgs} args - Arguments to filter InventoryItems to delete.
     * @example
     * // Delete a few InventoryItems
     * const { count } = await prisma.inventoryItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends InventoryItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, InventoryItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more InventoryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends InventoryItemUpdateManyArgs>(args: Prisma.SelectSubset<T, InventoryItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one InventoryItem.
     * @param {InventoryItemUpsertArgs} args - Arguments to update or create a InventoryItem.
     * @example
     * // Update or create a InventoryItem
     * const inventoryItem = await prisma.inventoryItem.upsert({
     *   create: {
     *     // ... data to create a InventoryItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InventoryItem we want to update
     *   }
     * })
     */
    upsert<T extends InventoryItemUpsertArgs>(args: Prisma.SelectSubset<T, InventoryItemUpsertArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of InventoryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemCountArgs} args - Arguments to filter InventoryItems to count.
     * @example
     * // Count the number of InventoryItems
     * const count = await prisma.inventoryItem.count({
     *   where: {
     *     // ... the filter for the InventoryItems we want to count
     *   }
     * })
    **/
    count<T extends InventoryItemCountArgs>(args?: Prisma.Subset<T, InventoryItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], InventoryItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a InventoryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InventoryItemAggregateArgs>(args: Prisma.Subset<T, InventoryItemAggregateArgs>): Prisma.PrismaPromise<GetInventoryItemAggregateType<T>>;
    /**
     * Group by InventoryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends InventoryItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: InventoryItemGroupByArgs['orderBy'];
    } : {
        orderBy?: InventoryItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, InventoryItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the InventoryItem model
     */
    readonly fields: InventoryItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for InventoryItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__InventoryItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.InventoryItem$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.InventoryItem$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    stockMovements<T extends Prisma.InventoryItem$stockMovementsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.InventoryItem$stockMovementsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StockMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseItems<T extends Prisma.InventoryItem$dispenseItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.InventoryItem$dispenseItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the InventoryItem model
 */
export interface InventoryItemFieldRefs {
    readonly id: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly tenantId: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly locationId: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly code: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly name: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly type: Prisma.FieldRef<"InventoryItem", 'InventoryItemType'>;
    readonly description: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly unitOfMeasure: Prisma.FieldRef<"InventoryItem", 'String'>;
    readonly reorderLevel: Prisma.FieldRef<"InventoryItem", 'Decimal'>;
    readonly currentStock: Prisma.FieldRef<"InventoryItem", 'Decimal'>;
    readonly unitCost: Prisma.FieldRef<"InventoryItem", 'Decimal'>;
    readonly isActive: Prisma.FieldRef<"InventoryItem", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"InventoryItem", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"InventoryItem", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"InventoryItem", 'DateTime'>;
}
/**
 * InventoryItem findUnique
 */
export type InventoryItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which InventoryItem to fetch.
     */
    where: Prisma.InventoryItemWhereUniqueInput;
};
/**
 * InventoryItem findUniqueOrThrow
 */
export type InventoryItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which InventoryItem to fetch.
     */
    where: Prisma.InventoryItemWhereUniqueInput;
};
/**
 * InventoryItem findFirst
 */
export type InventoryItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which InventoryItem to fetch.
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: Prisma.InventoryItemOrderByWithRelationInput | Prisma.InventoryItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for InventoryItems.
     */
    cursor?: Prisma.InventoryItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InventoryItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: Prisma.InventoryItemScalarFieldEnum | Prisma.InventoryItemScalarFieldEnum[];
};
/**
 * InventoryItem findFirstOrThrow
 */
export type InventoryItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which InventoryItem to fetch.
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: Prisma.InventoryItemOrderByWithRelationInput | Prisma.InventoryItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for InventoryItems.
     */
    cursor?: Prisma.InventoryItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InventoryItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: Prisma.InventoryItemScalarFieldEnum | Prisma.InventoryItemScalarFieldEnum[];
};
/**
 * InventoryItem findMany
 */
export type InventoryItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which InventoryItems to fetch.
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: Prisma.InventoryItemOrderByWithRelationInput | Prisma.InventoryItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing InventoryItems.
     */
    cursor?: Prisma.InventoryItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InventoryItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: Prisma.InventoryItemScalarFieldEnum | Prisma.InventoryItemScalarFieldEnum[];
};
/**
 * InventoryItem create
 */
export type InventoryItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a InventoryItem.
     */
    data: Prisma.XOR<Prisma.InventoryItemCreateInput, Prisma.InventoryItemUncheckedCreateInput>;
};
/**
 * InventoryItem createMany
 */
export type InventoryItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many InventoryItems.
     */
    data: Prisma.InventoryItemCreateManyInput | Prisma.InventoryItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * InventoryItem update
 */
export type InventoryItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a InventoryItem.
     */
    data: Prisma.XOR<Prisma.InventoryItemUpdateInput, Prisma.InventoryItemUncheckedUpdateInput>;
    /**
     * Choose, which InventoryItem to update.
     */
    where: Prisma.InventoryItemWhereUniqueInput;
};
/**
 * InventoryItem updateMany
 */
export type InventoryItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update InventoryItems.
     */
    data: Prisma.XOR<Prisma.InventoryItemUpdateManyMutationInput, Prisma.InventoryItemUncheckedUpdateManyInput>;
    /**
     * Filter which InventoryItems to update
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * Limit how many InventoryItems to update.
     */
    limit?: number;
};
/**
 * InventoryItem upsert
 */
export type InventoryItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the InventoryItem to update in case it exists.
     */
    where: Prisma.InventoryItemWhereUniqueInput;
    /**
     * In case the InventoryItem found by the `where` argument doesn't exist, create a new InventoryItem with this data.
     */
    create: Prisma.XOR<Prisma.InventoryItemCreateInput, Prisma.InventoryItemUncheckedCreateInput>;
    /**
     * In case the InventoryItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.InventoryItemUpdateInput, Prisma.InventoryItemUncheckedUpdateInput>;
};
/**
 * InventoryItem delete
 */
export type InventoryItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which InventoryItem to delete.
     */
    where: Prisma.InventoryItemWhereUniqueInput;
};
/**
 * InventoryItem deleteMany
 */
export type InventoryItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryItems to delete
     */
    where?: Prisma.InventoryItemWhereInput;
    /**
     * Limit how many InventoryItems to delete.
     */
    limit?: number;
};
/**
 * InventoryItem.location
 */
export type InventoryItem$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * InventoryItem.stockMovements
 */
export type InventoryItem$stockMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * InventoryItem.dispenseItems
 */
export type InventoryItem$dispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseItem
     */
    select?: Prisma.DispenseItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseItem
     */
    omit?: Prisma.DispenseItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseItemInclude<ExtArgs> | null;
    where?: Prisma.DispenseItemWhereInput;
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DispenseItemScalarFieldEnum | Prisma.DispenseItemScalarFieldEnum[];
};
/**
 * InventoryItem without action
 */
export type InventoryItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=InventoryItem.d.ts.map