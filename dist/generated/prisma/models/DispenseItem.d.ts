import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model DispenseItem
 *
 */
export type DispenseItemModel = runtime.Types.Result.DefaultSelection<Prisma.$DispenseItemPayload>;
export type AggregateDispenseItem = {
    _count: DispenseItemCountAggregateOutputType | null;
    _avg: DispenseItemAvgAggregateOutputType | null;
    _sum: DispenseItemSumAggregateOutputType | null;
    _min: DispenseItemMinAggregateOutputType | null;
    _max: DispenseItemMaxAggregateOutputType | null;
};
export type DispenseItemAvgAggregateOutputType = {
    quantityDispensed: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
};
export type DispenseItemSumAggregateOutputType = {
    quantityDispensed: runtime.Decimal | null;
    unitCost: runtime.Decimal | null;
};
export type DispenseItemMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    dispenseRecordId: string | null;
    prescriptionItemId: string | null;
    medicationId: string | null;
    inventoryItemId: string | null;
    stockMovementId: string | null;
    quantityDispensed: runtime.Decimal | null;
    batchNo: string | null;
    expiryDate: Date | null;
    unitCost: runtime.Decimal | null;
    createdAt: Date | null;
};
export type DispenseItemMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    dispenseRecordId: string | null;
    prescriptionItemId: string | null;
    medicationId: string | null;
    inventoryItemId: string | null;
    stockMovementId: string | null;
    quantityDispensed: runtime.Decimal | null;
    batchNo: string | null;
    expiryDate: Date | null;
    unitCost: runtime.Decimal | null;
    createdAt: Date | null;
};
export type DispenseItemCountAggregateOutputType = {
    id: number;
    tenantId: number;
    dispenseRecordId: number;
    prescriptionItemId: number;
    medicationId: number;
    inventoryItemId: number;
    stockMovementId: number;
    quantityDispensed: number;
    batchNo: number;
    expiryDate: number;
    unitCost: number;
    createdAt: number;
    _all: number;
};
export type DispenseItemAvgAggregateInputType = {
    quantityDispensed?: true;
    unitCost?: true;
};
export type DispenseItemSumAggregateInputType = {
    quantityDispensed?: true;
    unitCost?: true;
};
export type DispenseItemMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    dispenseRecordId?: true;
    prescriptionItemId?: true;
    medicationId?: true;
    inventoryItemId?: true;
    stockMovementId?: true;
    quantityDispensed?: true;
    batchNo?: true;
    expiryDate?: true;
    unitCost?: true;
    createdAt?: true;
};
export type DispenseItemMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    dispenseRecordId?: true;
    prescriptionItemId?: true;
    medicationId?: true;
    inventoryItemId?: true;
    stockMovementId?: true;
    quantityDispensed?: true;
    batchNo?: true;
    expiryDate?: true;
    unitCost?: true;
    createdAt?: true;
};
export type DispenseItemCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    dispenseRecordId?: true;
    prescriptionItemId?: true;
    medicationId?: true;
    inventoryItemId?: true;
    stockMovementId?: true;
    quantityDispensed?: true;
    batchNo?: true;
    expiryDate?: true;
    unitCost?: true;
    createdAt?: true;
    _all?: true;
};
export type DispenseItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which DispenseItem to aggregate.
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseItems to fetch.
     */
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned DispenseItems
    **/
    _count?: true | DispenseItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: DispenseItemAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: DispenseItemSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DispenseItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DispenseItemMaxAggregateInputType;
};
export type GetDispenseItemAggregateType<T extends DispenseItemAggregateArgs> = {
    [P in keyof T & keyof AggregateDispenseItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDispenseItem[P]> : Prisma.GetScalarType<T[P], AggregateDispenseItem[P]>;
};
export type DispenseItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseItemWhereInput;
    orderBy?: Prisma.DispenseItemOrderByWithAggregationInput | Prisma.DispenseItemOrderByWithAggregationInput[];
    by: Prisma.DispenseItemScalarFieldEnum[] | Prisma.DispenseItemScalarFieldEnum;
    having?: Prisma.DispenseItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DispenseItemCountAggregateInputType | true;
    _avg?: DispenseItemAvgAggregateInputType;
    _sum?: DispenseItemSumAggregateInputType;
    _min?: DispenseItemMinAggregateInputType;
    _max?: DispenseItemMaxAggregateInputType;
};
export type DispenseItemGroupByOutputType = {
    id: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId: string | null;
    stockMovementId: string | null;
    quantityDispensed: runtime.Decimal;
    batchNo: string | null;
    expiryDate: Date | null;
    unitCost: runtime.Decimal | null;
    createdAt: Date;
    _count: DispenseItemCountAggregateOutputType | null;
    _avg: DispenseItemAvgAggregateOutputType | null;
    _sum: DispenseItemSumAggregateOutputType | null;
    _min: DispenseItemMinAggregateOutputType | null;
    _max: DispenseItemMaxAggregateOutputType | null;
};
export type GetDispenseItemGroupByPayload<T extends DispenseItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DispenseItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DispenseItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DispenseItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DispenseItemGroupByOutputType[P]>;
}>>;
export type DispenseItemWhereInput = {
    AND?: Prisma.DispenseItemWhereInput | Prisma.DispenseItemWhereInput[];
    OR?: Prisma.DispenseItemWhereInput[];
    NOT?: Prisma.DispenseItemWhereInput | Prisma.DispenseItemWhereInput[];
    id?: Prisma.StringFilter<"DispenseItem"> | string;
    tenantId?: Prisma.StringFilter<"DispenseItem"> | string;
    dispenseRecordId?: Prisma.StringFilter<"DispenseItem"> | string;
    prescriptionItemId?: Prisma.StringFilter<"DispenseItem"> | string;
    medicationId?: Prisma.StringFilter<"DispenseItem"> | string;
    inventoryItemId?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    stockMovementId?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    quantityDispensed?: Prisma.DecimalFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    expiryDate?: Prisma.DateTimeNullableFilter<"DispenseItem"> | Date | string | null;
    unitCost?: Prisma.DecimalNullableFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"DispenseItem"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    dispenseRecord?: Prisma.XOR<Prisma.DispenseRecordScalarRelationFilter, Prisma.DispenseRecordWhereInput>;
    prescriptionItem?: Prisma.XOR<Prisma.PrescriptionItemScalarRelationFilter, Prisma.PrescriptionItemWhereInput>;
    medication?: Prisma.XOR<Prisma.MedicationScalarRelationFilter, Prisma.MedicationWhereInput>;
    inventoryItem?: Prisma.XOR<Prisma.InventoryItemNullableScalarRelationFilter, Prisma.InventoryItemWhereInput> | null;
    stockMovement?: Prisma.XOR<Prisma.StockMovementNullableScalarRelationFilter, Prisma.StockMovementWhereInput> | null;
};
export type DispenseItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    dispenseRecordId?: Prisma.SortOrder;
    prescriptionItemId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    inventoryItemId?: Prisma.SortOrderInput | Prisma.SortOrder;
    stockMovementId?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantityDispensed?: Prisma.SortOrder;
    batchNo?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiryDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    unitCost?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    dispenseRecord?: Prisma.DispenseRecordOrderByWithRelationInput;
    prescriptionItem?: Prisma.PrescriptionItemOrderByWithRelationInput;
    medication?: Prisma.MedicationOrderByWithRelationInput;
    inventoryItem?: Prisma.InventoryItemOrderByWithRelationInput;
    stockMovement?: Prisma.StockMovementOrderByWithRelationInput;
    _relevance?: Prisma.DispenseItemOrderByRelevanceInput;
};
export type DispenseItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    stockMovementId?: string;
    AND?: Prisma.DispenseItemWhereInput | Prisma.DispenseItemWhereInput[];
    OR?: Prisma.DispenseItemWhereInput[];
    NOT?: Prisma.DispenseItemWhereInput | Prisma.DispenseItemWhereInput[];
    tenantId?: Prisma.StringFilter<"DispenseItem"> | string;
    dispenseRecordId?: Prisma.StringFilter<"DispenseItem"> | string;
    prescriptionItemId?: Prisma.StringFilter<"DispenseItem"> | string;
    medicationId?: Prisma.StringFilter<"DispenseItem"> | string;
    inventoryItemId?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    quantityDispensed?: Prisma.DecimalFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    expiryDate?: Prisma.DateTimeNullableFilter<"DispenseItem"> | Date | string | null;
    unitCost?: Prisma.DecimalNullableFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"DispenseItem"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    dispenseRecord?: Prisma.XOR<Prisma.DispenseRecordScalarRelationFilter, Prisma.DispenseRecordWhereInput>;
    prescriptionItem?: Prisma.XOR<Prisma.PrescriptionItemScalarRelationFilter, Prisma.PrescriptionItemWhereInput>;
    medication?: Prisma.XOR<Prisma.MedicationScalarRelationFilter, Prisma.MedicationWhereInput>;
    inventoryItem?: Prisma.XOR<Prisma.InventoryItemNullableScalarRelationFilter, Prisma.InventoryItemWhereInput> | null;
    stockMovement?: Prisma.XOR<Prisma.StockMovementNullableScalarRelationFilter, Prisma.StockMovementWhereInput> | null;
}, "id" | "stockMovementId">;
export type DispenseItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    dispenseRecordId?: Prisma.SortOrder;
    prescriptionItemId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    inventoryItemId?: Prisma.SortOrderInput | Prisma.SortOrder;
    stockMovementId?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantityDispensed?: Prisma.SortOrder;
    batchNo?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiryDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    unitCost?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.DispenseItemCountOrderByAggregateInput;
    _avg?: Prisma.DispenseItemAvgOrderByAggregateInput;
    _max?: Prisma.DispenseItemMaxOrderByAggregateInput;
    _min?: Prisma.DispenseItemMinOrderByAggregateInput;
    _sum?: Prisma.DispenseItemSumOrderByAggregateInput;
};
export type DispenseItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.DispenseItemScalarWhereWithAggregatesInput | Prisma.DispenseItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.DispenseItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DispenseItemScalarWhereWithAggregatesInput | Prisma.DispenseItemScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"DispenseItem"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"DispenseItem"> | string;
    dispenseRecordId?: Prisma.StringWithAggregatesFilter<"DispenseItem"> | string;
    prescriptionItemId?: Prisma.StringWithAggregatesFilter<"DispenseItem"> | string;
    medicationId?: Prisma.StringWithAggregatesFilter<"DispenseItem"> | string;
    inventoryItemId?: Prisma.StringNullableWithAggregatesFilter<"DispenseItem"> | string | null;
    stockMovementId?: Prisma.StringNullableWithAggregatesFilter<"DispenseItem"> | string | null;
    quantityDispensed?: Prisma.DecimalWithAggregatesFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.StringNullableWithAggregatesFilter<"DispenseItem"> | string | null;
    expiryDate?: Prisma.DateTimeNullableWithAggregatesFilter<"DispenseItem"> | Date | string | null;
    unitCost?: Prisma.DecimalNullableWithAggregatesFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"DispenseItem"> | Date | string;
};
export type DispenseItemCreateInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateManyInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemListRelationFilter = {
    every?: Prisma.DispenseItemWhereInput;
    some?: Prisma.DispenseItemWhereInput;
    none?: Prisma.DispenseItemWhereInput;
};
export type DispenseItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DispenseItemNullableScalarRelationFilter = {
    is?: Prisma.DispenseItemWhereInput | null;
    isNot?: Prisma.DispenseItemWhereInput | null;
};
export type DispenseItemOrderByRelevanceInput = {
    fields: Prisma.DispenseItemOrderByRelevanceFieldEnum | Prisma.DispenseItemOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DispenseItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    dispenseRecordId?: Prisma.SortOrder;
    prescriptionItemId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    inventoryItemId?: Prisma.SortOrder;
    stockMovementId?: Prisma.SortOrder;
    quantityDispensed?: Prisma.SortOrder;
    batchNo?: Prisma.SortOrder;
    expiryDate?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DispenseItemAvgOrderByAggregateInput = {
    quantityDispensed?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
};
export type DispenseItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    dispenseRecordId?: Prisma.SortOrder;
    prescriptionItemId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    inventoryItemId?: Prisma.SortOrder;
    stockMovementId?: Prisma.SortOrder;
    quantityDispensed?: Prisma.SortOrder;
    batchNo?: Prisma.SortOrder;
    expiryDate?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DispenseItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    dispenseRecordId?: Prisma.SortOrder;
    prescriptionItemId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    inventoryItemId?: Prisma.SortOrder;
    stockMovementId?: Prisma.SortOrder;
    quantityDispensed?: Prisma.SortOrder;
    batchNo?: Prisma.SortOrder;
    expiryDate?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type DispenseItemSumOrderByAggregateInput = {
    quantityDispensed?: Prisma.SortOrder;
    unitCost?: Prisma.SortOrder;
};
export type DispenseItemCreateNestedManyWithoutPrescriptionItemInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput> | Prisma.DispenseItemCreateWithoutPrescriptionItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput | Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput[];
    createMany?: Prisma.DispenseItemCreateManyPrescriptionItemInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUncheckedCreateNestedManyWithoutPrescriptionItemInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput> | Prisma.DispenseItemCreateWithoutPrescriptionItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput | Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput[];
    createMany?: Prisma.DispenseItemCreateManyPrescriptionItemInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUpdateManyWithoutPrescriptionItemNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput> | Prisma.DispenseItemCreateWithoutPrescriptionItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput | Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutPrescriptionItemInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutPrescriptionItemInput[];
    createMany?: Prisma.DispenseItemCreateManyPrescriptionItemInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutPrescriptionItemInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutPrescriptionItemInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutPrescriptionItemInput | Prisma.DispenseItemUpdateManyWithWhereWithoutPrescriptionItemInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemUncheckedUpdateManyWithoutPrescriptionItemNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput> | Prisma.DispenseItemCreateWithoutPrescriptionItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput | Prisma.DispenseItemCreateOrConnectWithoutPrescriptionItemInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutPrescriptionItemInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutPrescriptionItemInput[];
    createMany?: Prisma.DispenseItemCreateManyPrescriptionItemInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutPrescriptionItemInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutPrescriptionItemInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutPrescriptionItemInput | Prisma.DispenseItemUpdateManyWithWhereWithoutPrescriptionItemInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemCreateNestedManyWithoutInventoryItemInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput> | Prisma.DispenseItemCreateWithoutInventoryItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput | Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput[];
    createMany?: Prisma.DispenseItemCreateManyInventoryItemInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUncheckedCreateNestedManyWithoutInventoryItemInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput> | Prisma.DispenseItemCreateWithoutInventoryItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput | Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput[];
    createMany?: Prisma.DispenseItemCreateManyInventoryItemInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUpdateManyWithoutInventoryItemNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput> | Prisma.DispenseItemCreateWithoutInventoryItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput | Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutInventoryItemInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutInventoryItemInput[];
    createMany?: Prisma.DispenseItemCreateManyInventoryItemInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutInventoryItemInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutInventoryItemInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutInventoryItemInput | Prisma.DispenseItemUpdateManyWithWhereWithoutInventoryItemInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemUncheckedUpdateManyWithoutInventoryItemNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput> | Prisma.DispenseItemCreateWithoutInventoryItemInput[] | Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput | Prisma.DispenseItemCreateOrConnectWithoutInventoryItemInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutInventoryItemInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutInventoryItemInput[];
    createMany?: Prisma.DispenseItemCreateManyInventoryItemInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutInventoryItemInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutInventoryItemInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutInventoryItemInput | Prisma.DispenseItemUpdateManyWithWhereWithoutInventoryItemInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemCreateNestedOneWithoutStockMovementInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutStockMovementInput;
    connect?: Prisma.DispenseItemWhereUniqueInput;
};
export type DispenseItemUncheckedCreateNestedOneWithoutStockMovementInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutStockMovementInput;
    connect?: Prisma.DispenseItemWhereUniqueInput;
};
export type DispenseItemUpdateOneWithoutStockMovementNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutStockMovementInput;
    upsert?: Prisma.DispenseItemUpsertWithoutStockMovementInput;
    disconnect?: Prisma.DispenseItemWhereInput | boolean;
    delete?: Prisma.DispenseItemWhereInput | boolean;
    connect?: Prisma.DispenseItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DispenseItemUpdateToOneWithWhereWithoutStockMovementInput, Prisma.DispenseItemUpdateWithoutStockMovementInput>, Prisma.DispenseItemUncheckedUpdateWithoutStockMovementInput>;
};
export type DispenseItemUncheckedUpdateOneWithoutStockMovementNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutStockMovementInput;
    upsert?: Prisma.DispenseItemUpsertWithoutStockMovementInput;
    disconnect?: Prisma.DispenseItemWhereInput | boolean;
    delete?: Prisma.DispenseItemWhereInput | boolean;
    connect?: Prisma.DispenseItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DispenseItemUpdateToOneWithWhereWithoutStockMovementInput, Prisma.DispenseItemUpdateWithoutStockMovementInput>, Prisma.DispenseItemUncheckedUpdateWithoutStockMovementInput>;
};
export type DispenseItemCreateNestedManyWithoutDispenseRecordInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput> | Prisma.DispenseItemCreateWithoutDispenseRecordInput[] | Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput | Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput[];
    createMany?: Prisma.DispenseItemCreateManyDispenseRecordInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput> | Prisma.DispenseItemCreateWithoutDispenseRecordInput[] | Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput | Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput[];
    createMany?: Prisma.DispenseItemCreateManyDispenseRecordInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUpdateManyWithoutDispenseRecordNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput> | Prisma.DispenseItemCreateWithoutDispenseRecordInput[] | Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput | Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutDispenseRecordInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutDispenseRecordInput[];
    createMany?: Prisma.DispenseItemCreateManyDispenseRecordInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutDispenseRecordInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutDispenseRecordInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutDispenseRecordInput | Prisma.DispenseItemUpdateManyWithWhereWithoutDispenseRecordInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput> | Prisma.DispenseItemCreateWithoutDispenseRecordInput[] | Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput | Prisma.DispenseItemCreateOrConnectWithoutDispenseRecordInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutDispenseRecordInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutDispenseRecordInput[];
    createMany?: Prisma.DispenseItemCreateManyDispenseRecordInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutDispenseRecordInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutDispenseRecordInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutDispenseRecordInput | Prisma.DispenseItemUpdateManyWithWhereWithoutDispenseRecordInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemCreateNestedManyWithoutMedicationInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput> | Prisma.DispenseItemCreateWithoutMedicationInput[] | Prisma.DispenseItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutMedicationInput | Prisma.DispenseItemCreateOrConnectWithoutMedicationInput[];
    createMany?: Prisma.DispenseItemCreateManyMedicationInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUncheckedCreateNestedManyWithoutMedicationInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput> | Prisma.DispenseItemCreateWithoutMedicationInput[] | Prisma.DispenseItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutMedicationInput | Prisma.DispenseItemCreateOrConnectWithoutMedicationInput[];
    createMany?: Prisma.DispenseItemCreateManyMedicationInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUpdateManyWithoutMedicationNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput> | Prisma.DispenseItemCreateWithoutMedicationInput[] | Prisma.DispenseItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutMedicationInput | Prisma.DispenseItemCreateOrConnectWithoutMedicationInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutMedicationInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutMedicationInput[];
    createMany?: Prisma.DispenseItemCreateManyMedicationInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutMedicationInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutMedicationInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutMedicationInput | Prisma.DispenseItemUpdateManyWithWhereWithoutMedicationInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemUncheckedUpdateManyWithoutMedicationNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput> | Prisma.DispenseItemCreateWithoutMedicationInput[] | Prisma.DispenseItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutMedicationInput | Prisma.DispenseItemCreateOrConnectWithoutMedicationInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutMedicationInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutMedicationInput[];
    createMany?: Prisma.DispenseItemCreateManyMedicationInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutMedicationInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutMedicationInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutMedicationInput | Prisma.DispenseItemUpdateManyWithWhereWithoutMedicationInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput> | Prisma.DispenseItemCreateWithoutTenantInput[] | Prisma.DispenseItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutTenantInput | Prisma.DispenseItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DispenseItemCreateManyTenantInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput> | Prisma.DispenseItemCreateWithoutTenantInput[] | Prisma.DispenseItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutTenantInput | Prisma.DispenseItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DispenseItemCreateManyTenantInputEnvelope;
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
};
export type DispenseItemUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput> | Prisma.DispenseItemCreateWithoutTenantInput[] | Prisma.DispenseItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutTenantInput | Prisma.DispenseItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DispenseItemCreateManyTenantInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutTenantInput | Prisma.DispenseItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput> | Prisma.DispenseItemCreateWithoutTenantInput[] | Prisma.DispenseItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseItemCreateOrConnectWithoutTenantInput | Prisma.DispenseItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DispenseItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.DispenseItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DispenseItemCreateManyTenantInputEnvelope;
    set?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    disconnect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    delete?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    connect?: Prisma.DispenseItemWhereUniqueInput | Prisma.DispenseItemWhereUniqueInput[];
    update?: Prisma.DispenseItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.DispenseItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DispenseItemUpdateManyWithWhereWithoutTenantInput | Prisma.DispenseItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
};
export type DispenseItemCreateWithoutPrescriptionItemInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateWithoutPrescriptionItemInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutPrescriptionItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput>;
};
export type DispenseItemCreateManyPrescriptionItemInputEnvelope = {
    data: Prisma.DispenseItemCreateManyPrescriptionItemInput | Prisma.DispenseItemCreateManyPrescriptionItemInput[];
    skipDuplicates?: boolean;
};
export type DispenseItemUpsertWithWhereUniqueWithoutPrescriptionItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedUpdateWithoutPrescriptionItemInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedCreateWithoutPrescriptionItemInput>;
};
export type DispenseItemUpdateWithWhereUniqueWithoutPrescriptionItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutPrescriptionItemInput, Prisma.DispenseItemUncheckedUpdateWithoutPrescriptionItemInput>;
};
export type DispenseItemUpdateManyWithWhereWithoutPrescriptionItemInput = {
    where: Prisma.DispenseItemScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyWithoutPrescriptionItemInput>;
};
export type DispenseItemScalarWhereInput = {
    AND?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
    OR?: Prisma.DispenseItemScalarWhereInput[];
    NOT?: Prisma.DispenseItemScalarWhereInput | Prisma.DispenseItemScalarWhereInput[];
    id?: Prisma.StringFilter<"DispenseItem"> | string;
    tenantId?: Prisma.StringFilter<"DispenseItem"> | string;
    dispenseRecordId?: Prisma.StringFilter<"DispenseItem"> | string;
    prescriptionItemId?: Prisma.StringFilter<"DispenseItem"> | string;
    medicationId?: Prisma.StringFilter<"DispenseItem"> | string;
    inventoryItemId?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    stockMovementId?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    quantityDispensed?: Prisma.DecimalFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.StringNullableFilter<"DispenseItem"> | string | null;
    expiryDate?: Prisma.DateTimeNullableFilter<"DispenseItem"> | Date | string | null;
    unitCost?: Prisma.DecimalNullableFilter<"DispenseItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"DispenseItem"> | Date | string;
};
export type DispenseItemCreateWithoutInventoryItemInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateWithoutInventoryItemInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutInventoryItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput>;
};
export type DispenseItemCreateManyInventoryItemInputEnvelope = {
    data: Prisma.DispenseItemCreateManyInventoryItemInput | Prisma.DispenseItemCreateManyInventoryItemInput[];
    skipDuplicates?: boolean;
};
export type DispenseItemUpsertWithWhereUniqueWithoutInventoryItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedUpdateWithoutInventoryItemInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedCreateWithoutInventoryItemInput>;
};
export type DispenseItemUpdateWithWhereUniqueWithoutInventoryItemInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutInventoryItemInput, Prisma.DispenseItemUncheckedUpdateWithoutInventoryItemInput>;
};
export type DispenseItemUpdateManyWithWhereWithoutInventoryItemInput = {
    where: Prisma.DispenseItemScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyWithoutInventoryItemInput>;
};
export type DispenseItemCreateWithoutStockMovementInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
};
export type DispenseItemUncheckedCreateWithoutStockMovementInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutStockMovementInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
};
export type DispenseItemUpsertWithoutStockMovementInput = {
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutStockMovementInput, Prisma.DispenseItemUncheckedUpdateWithoutStockMovementInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutStockMovementInput, Prisma.DispenseItemUncheckedCreateWithoutStockMovementInput>;
    where?: Prisma.DispenseItemWhereInput;
};
export type DispenseItemUpdateToOneWithWhereWithoutStockMovementInput = {
    where?: Prisma.DispenseItemWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutStockMovementInput, Prisma.DispenseItemUncheckedUpdateWithoutStockMovementInput>;
};
export type DispenseItemUpdateWithoutStockMovementInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutStockMovementInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateWithoutDispenseRecordInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateWithoutDispenseRecordInput = {
    id?: string;
    tenantId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutDispenseRecordInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput>;
};
export type DispenseItemCreateManyDispenseRecordInputEnvelope = {
    data: Prisma.DispenseItemCreateManyDispenseRecordInput | Prisma.DispenseItemCreateManyDispenseRecordInput[];
    skipDuplicates?: boolean;
};
export type DispenseItemUpsertWithWhereUniqueWithoutDispenseRecordInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedUpdateWithoutDispenseRecordInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedCreateWithoutDispenseRecordInput>;
};
export type DispenseItemUpdateWithWhereUniqueWithoutDispenseRecordInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutDispenseRecordInput, Prisma.DispenseItemUncheckedUpdateWithoutDispenseRecordInput>;
};
export type DispenseItemUpdateManyWithWhereWithoutDispenseRecordInput = {
    where: Prisma.DispenseItemScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordInput>;
};
export type DispenseItemCreateWithoutMedicationInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseItemsInput;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateWithoutMedicationInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutMedicationInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput>;
};
export type DispenseItemCreateManyMedicationInputEnvelope = {
    data: Prisma.DispenseItemCreateManyMedicationInput | Prisma.DispenseItemCreateManyMedicationInput[];
    skipDuplicates?: boolean;
};
export type DispenseItemUpsertWithWhereUniqueWithoutMedicationInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutMedicationInput, Prisma.DispenseItemUncheckedUpdateWithoutMedicationInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutMedicationInput, Prisma.DispenseItemUncheckedCreateWithoutMedicationInput>;
};
export type DispenseItemUpdateWithWhereUniqueWithoutMedicationInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutMedicationInput, Prisma.DispenseItemUncheckedUpdateWithoutMedicationInput>;
};
export type DispenseItemUpdateManyWithWhereWithoutMedicationInput = {
    where: Prisma.DispenseItemScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyWithoutMedicationInput>;
};
export type DispenseItemCreateWithoutTenantInput = {
    id?: string;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    dispenseRecord: Prisma.DispenseRecordCreateNestedOneWithoutItemsInput;
    prescriptionItem: Prisma.PrescriptionItemCreateNestedOneWithoutDispenseItemsInput;
    medication: Prisma.MedicationCreateNestedOneWithoutDispenseItemsInput;
    inventoryItem?: Prisma.InventoryItemCreateNestedOneWithoutDispenseItemsInput;
    stockMovement?: Prisma.StockMovementCreateNestedOneWithoutDispenseItemInput;
};
export type DispenseItemUncheckedCreateWithoutTenantInput = {
    id?: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemCreateOrConnectWithoutTenantInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput>;
};
export type DispenseItemCreateManyTenantInputEnvelope = {
    data: Prisma.DispenseItemCreateManyTenantInput | Prisma.DispenseItemCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type DispenseItemUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseItemUpdateWithoutTenantInput, Prisma.DispenseItemUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.DispenseItemCreateWithoutTenantInput, Prisma.DispenseItemUncheckedCreateWithoutTenantInput>;
};
export type DispenseItemUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DispenseItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateWithoutTenantInput, Prisma.DispenseItemUncheckedUpdateWithoutTenantInput>;
};
export type DispenseItemUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.DispenseItemScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyWithoutTenantInput>;
};
export type DispenseItemCreateManyPrescriptionItemInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateWithoutPrescriptionItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutPrescriptionItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyWithoutPrescriptionItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateManyInventoryItemInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateWithoutInventoryItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutInventoryItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyWithoutInventoryItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateManyDispenseRecordInput = {
    id?: string;
    tenantId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateWithoutDispenseRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutDispenseRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyWithoutDispenseRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateManyMedicationInput = {
    id?: string;
    tenantId: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseItemsNestedInput;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemCreateManyTenantInput = {
    id?: string;
    dispenseRecordId: string;
    prescriptionItemId: string;
    medicationId: string;
    inventoryItemId?: string | null;
    stockMovementId?: string | null;
    quantityDispensed: runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: string | null;
    expiryDate?: Date | string | null;
    unitCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
};
export type DispenseItemUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dispenseRecord?: Prisma.DispenseRecordUpdateOneRequiredWithoutItemsNestedInput;
    prescriptionItem?: Prisma.PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneRequiredWithoutDispenseItemsNestedInput;
    inventoryItem?: Prisma.InventoryItemUpdateOneWithoutDispenseItemsNestedInput;
    stockMovement?: Prisma.StockMovementUpdateOneWithoutDispenseItemNestedInput;
};
export type DispenseItemUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    dispenseRecordId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.StringFieldUpdateOperationsInput | string;
    inventoryItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stockMovementId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantityDispensed?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    batchNo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiryDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    unitCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DispenseItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    dispenseRecordId?: boolean;
    prescriptionItemId?: boolean;
    medicationId?: boolean;
    inventoryItemId?: boolean;
    stockMovementId?: boolean;
    quantityDispensed?: boolean;
    batchNo?: boolean;
    expiryDate?: boolean;
    unitCost?: boolean;
    createdAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    dispenseRecord?: boolean | Prisma.DispenseRecordDefaultArgs<ExtArgs>;
    prescriptionItem?: boolean | Prisma.PrescriptionItemDefaultArgs<ExtArgs>;
    medication?: boolean | Prisma.MedicationDefaultArgs<ExtArgs>;
    inventoryItem?: boolean | Prisma.DispenseItem$inventoryItemArgs<ExtArgs>;
    stockMovement?: boolean | Prisma.DispenseItem$stockMovementArgs<ExtArgs>;
}, ExtArgs["result"]["dispenseItem"]>;
export type DispenseItemSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    dispenseRecordId?: boolean;
    prescriptionItemId?: boolean;
    medicationId?: boolean;
    inventoryItemId?: boolean;
    stockMovementId?: boolean;
    quantityDispensed?: boolean;
    batchNo?: boolean;
    expiryDate?: boolean;
    unitCost?: boolean;
    createdAt?: boolean;
};
export type DispenseItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "dispenseRecordId" | "prescriptionItemId" | "medicationId" | "inventoryItemId" | "stockMovementId" | "quantityDispensed" | "batchNo" | "expiryDate" | "unitCost" | "createdAt", ExtArgs["result"]["dispenseItem"]>;
export type DispenseItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    dispenseRecord?: boolean | Prisma.DispenseRecordDefaultArgs<ExtArgs>;
    prescriptionItem?: boolean | Prisma.PrescriptionItemDefaultArgs<ExtArgs>;
    medication?: boolean | Prisma.MedicationDefaultArgs<ExtArgs>;
    inventoryItem?: boolean | Prisma.DispenseItem$inventoryItemArgs<ExtArgs>;
    stockMovement?: boolean | Prisma.DispenseItem$stockMovementArgs<ExtArgs>;
};
export type $DispenseItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "DispenseItem";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        dispenseRecord: Prisma.$DispenseRecordPayload<ExtArgs>;
        prescriptionItem: Prisma.$PrescriptionItemPayload<ExtArgs>;
        medication: Prisma.$MedicationPayload<ExtArgs>;
        inventoryItem: Prisma.$InventoryItemPayload<ExtArgs> | null;
        stockMovement: Prisma.$StockMovementPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        dispenseRecordId: string;
        prescriptionItemId: string;
        medicationId: string;
        inventoryItemId: string | null;
        stockMovementId: string | null;
        quantityDispensed: runtime.Decimal;
        batchNo: string | null;
        expiryDate: Date | null;
        unitCost: runtime.Decimal | null;
        createdAt: Date;
    }, ExtArgs["result"]["dispenseItem"]>;
    composites: {};
};
export type DispenseItemGetPayload<S extends boolean | null | undefined | DispenseItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload, S>;
export type DispenseItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DispenseItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DispenseItemCountAggregateInputType | true;
};
export interface DispenseItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['DispenseItem'];
        meta: {
            name: 'DispenseItem';
        };
    };
    /**
     * Find zero or one DispenseItem that matches the filter.
     * @param {DispenseItemFindUniqueArgs} args - Arguments to find a DispenseItem
     * @example
     * // Get one DispenseItem
     * const dispenseItem = await prisma.dispenseItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DispenseItemFindUniqueArgs>(args: Prisma.SelectSubset<T, DispenseItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one DispenseItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DispenseItemFindUniqueOrThrowArgs} args - Arguments to find a DispenseItem
     * @example
     * // Get one DispenseItem
     * const dispenseItem = await prisma.dispenseItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DispenseItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DispenseItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first DispenseItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemFindFirstArgs} args - Arguments to find a DispenseItem
     * @example
     * // Get one DispenseItem
     * const dispenseItem = await prisma.dispenseItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DispenseItemFindFirstArgs>(args?: Prisma.SelectSubset<T, DispenseItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first DispenseItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemFindFirstOrThrowArgs} args - Arguments to find a DispenseItem
     * @example
     * // Get one DispenseItem
     * const dispenseItem = await prisma.dispenseItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DispenseItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DispenseItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more DispenseItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DispenseItems
     * const dispenseItems = await prisma.dispenseItem.findMany()
     *
     * // Get first 10 DispenseItems
     * const dispenseItems = await prisma.dispenseItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const dispenseItemWithIdOnly = await prisma.dispenseItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DispenseItemFindManyArgs>(args?: Prisma.SelectSubset<T, DispenseItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a DispenseItem.
     * @param {DispenseItemCreateArgs} args - Arguments to create a DispenseItem.
     * @example
     * // Create one DispenseItem
     * const DispenseItem = await prisma.dispenseItem.create({
     *   data: {
     *     // ... data to create a DispenseItem
     *   }
     * })
     *
     */
    create<T extends DispenseItemCreateArgs>(args: Prisma.SelectSubset<T, DispenseItemCreateArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many DispenseItems.
     * @param {DispenseItemCreateManyArgs} args - Arguments to create many DispenseItems.
     * @example
     * // Create many DispenseItems
     * const dispenseItem = await prisma.dispenseItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DispenseItemCreateManyArgs>(args?: Prisma.SelectSubset<T, DispenseItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a DispenseItem.
     * @param {DispenseItemDeleteArgs} args - Arguments to delete one DispenseItem.
     * @example
     * // Delete one DispenseItem
     * const DispenseItem = await prisma.dispenseItem.delete({
     *   where: {
     *     // ... filter to delete one DispenseItem
     *   }
     * })
     *
     */
    delete<T extends DispenseItemDeleteArgs>(args: Prisma.SelectSubset<T, DispenseItemDeleteArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one DispenseItem.
     * @param {DispenseItemUpdateArgs} args - Arguments to update one DispenseItem.
     * @example
     * // Update one DispenseItem
     * const dispenseItem = await prisma.dispenseItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DispenseItemUpdateArgs>(args: Prisma.SelectSubset<T, DispenseItemUpdateArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more DispenseItems.
     * @param {DispenseItemDeleteManyArgs} args - Arguments to filter DispenseItems to delete.
     * @example
     * // Delete a few DispenseItems
     * const { count } = await prisma.dispenseItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DispenseItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, DispenseItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more DispenseItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DispenseItems
     * const dispenseItem = await prisma.dispenseItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DispenseItemUpdateManyArgs>(args: Prisma.SelectSubset<T, DispenseItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one DispenseItem.
     * @param {DispenseItemUpsertArgs} args - Arguments to update or create a DispenseItem.
     * @example
     * // Update or create a DispenseItem
     * const dispenseItem = await prisma.dispenseItem.upsert({
     *   create: {
     *     // ... data to create a DispenseItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DispenseItem we want to update
     *   }
     * })
     */
    upsert<T extends DispenseItemUpsertArgs>(args: Prisma.SelectSubset<T, DispenseItemUpsertArgs<ExtArgs>>): Prisma.Prisma__DispenseItemClient<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of DispenseItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemCountArgs} args - Arguments to filter DispenseItems to count.
     * @example
     * // Count the number of DispenseItems
     * const count = await prisma.dispenseItem.count({
     *   where: {
     *     // ... the filter for the DispenseItems we want to count
     *   }
     * })
    **/
    count<T extends DispenseItemCountArgs>(args?: Prisma.Subset<T, DispenseItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DispenseItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a DispenseItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DispenseItemAggregateArgs>(args: Prisma.Subset<T, DispenseItemAggregateArgs>): Prisma.PrismaPromise<GetDispenseItemAggregateType<T>>;
    /**
     * Group by DispenseItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends DispenseItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DispenseItemGroupByArgs['orderBy'];
    } : {
        orderBy?: DispenseItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DispenseItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDispenseItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the DispenseItem model
     */
    readonly fields: DispenseItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for DispenseItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__DispenseItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    dispenseRecord<T extends Prisma.DispenseRecordDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DispenseRecordDefaultArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    prescriptionItem<T extends Prisma.PrescriptionItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrescriptionItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    medication<T extends Prisma.MedicationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MedicationDefaultArgs<ExtArgs>>): Prisma.Prisma__MedicationClient<runtime.Types.Result.GetResult<Prisma.$MedicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    inventoryItem<T extends Prisma.DispenseItem$inventoryItemArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DispenseItem$inventoryItemArgs<ExtArgs>>): Prisma.Prisma__InventoryItemClient<runtime.Types.Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    stockMovement<T extends Prisma.DispenseItem$stockMovementArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DispenseItem$stockMovementArgs<ExtArgs>>): Prisma.Prisma__StockMovementClient<runtime.Types.Result.GetResult<Prisma.$StockMovementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the DispenseItem model
 */
export interface DispenseItemFieldRefs {
    readonly id: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly tenantId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly dispenseRecordId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly prescriptionItemId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly medicationId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly inventoryItemId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly stockMovementId: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly quantityDispensed: Prisma.FieldRef<"DispenseItem", 'Decimal'>;
    readonly batchNo: Prisma.FieldRef<"DispenseItem", 'String'>;
    readonly expiryDate: Prisma.FieldRef<"DispenseItem", 'DateTime'>;
    readonly unitCost: Prisma.FieldRef<"DispenseItem", 'Decimal'>;
    readonly createdAt: Prisma.FieldRef<"DispenseItem", 'DateTime'>;
}
/**
 * DispenseItem findUnique
 */
export type DispenseItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which DispenseItem to fetch.
     */
    where: Prisma.DispenseItemWhereUniqueInput;
};
/**
 * DispenseItem findUniqueOrThrow
 */
export type DispenseItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which DispenseItem to fetch.
     */
    where: Prisma.DispenseItemWhereUniqueInput;
};
/**
 * DispenseItem findFirst
 */
export type DispenseItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which DispenseItem to fetch.
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseItems to fetch.
     */
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DispenseItems.
     */
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseItems.
     */
    distinct?: Prisma.DispenseItemScalarFieldEnum | Prisma.DispenseItemScalarFieldEnum[];
};
/**
 * DispenseItem findFirstOrThrow
 */
export type DispenseItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which DispenseItem to fetch.
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseItems to fetch.
     */
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DispenseItems.
     */
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseItems.
     */
    distinct?: Prisma.DispenseItemScalarFieldEnum | Prisma.DispenseItemScalarFieldEnum[];
};
/**
 * DispenseItem findMany
 */
export type DispenseItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which DispenseItems to fetch.
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseItems to fetch.
     */
    orderBy?: Prisma.DispenseItemOrderByWithRelationInput | Prisma.DispenseItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing DispenseItems.
     */
    cursor?: Prisma.DispenseItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseItems.
     */
    distinct?: Prisma.DispenseItemScalarFieldEnum | Prisma.DispenseItemScalarFieldEnum[];
};
/**
 * DispenseItem create
 */
export type DispenseItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a DispenseItem.
     */
    data: Prisma.XOR<Prisma.DispenseItemCreateInput, Prisma.DispenseItemUncheckedCreateInput>;
};
/**
 * DispenseItem createMany
 */
export type DispenseItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many DispenseItems.
     */
    data: Prisma.DispenseItemCreateManyInput | Prisma.DispenseItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * DispenseItem update
 */
export type DispenseItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a DispenseItem.
     */
    data: Prisma.XOR<Prisma.DispenseItemUpdateInput, Prisma.DispenseItemUncheckedUpdateInput>;
    /**
     * Choose, which DispenseItem to update.
     */
    where: Prisma.DispenseItemWhereUniqueInput;
};
/**
 * DispenseItem updateMany
 */
export type DispenseItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update DispenseItems.
     */
    data: Prisma.XOR<Prisma.DispenseItemUpdateManyMutationInput, Prisma.DispenseItemUncheckedUpdateManyInput>;
    /**
     * Filter which DispenseItems to update
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * Limit how many DispenseItems to update.
     */
    limit?: number;
};
/**
 * DispenseItem upsert
 */
export type DispenseItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the DispenseItem to update in case it exists.
     */
    where: Prisma.DispenseItemWhereUniqueInput;
    /**
     * In case the DispenseItem found by the `where` argument doesn't exist, create a new DispenseItem with this data.
     */
    create: Prisma.XOR<Prisma.DispenseItemCreateInput, Prisma.DispenseItemUncheckedCreateInput>;
    /**
     * In case the DispenseItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.DispenseItemUpdateInput, Prisma.DispenseItemUncheckedUpdateInput>;
};
/**
 * DispenseItem delete
 */
export type DispenseItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which DispenseItem to delete.
     */
    where: Prisma.DispenseItemWhereUniqueInput;
};
/**
 * DispenseItem deleteMany
 */
export type DispenseItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which DispenseItems to delete
     */
    where?: Prisma.DispenseItemWhereInput;
    /**
     * Limit how many DispenseItems to delete.
     */
    limit?: number;
};
/**
 * DispenseItem.inventoryItem
 */
export type DispenseItem$inventoryItemArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.InventoryItemWhereInput;
};
/**
 * DispenseItem.stockMovement
 */
export type DispenseItem$stockMovementArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * DispenseItem without action
 */
export type DispenseItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=DispenseItem.d.ts.map