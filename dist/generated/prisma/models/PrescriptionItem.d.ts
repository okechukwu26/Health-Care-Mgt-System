import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model PrescriptionItem
 *
 */
export type PrescriptionItemModel = runtime.Types.Result.DefaultSelection<Prisma.$PrescriptionItemPayload>;
export type AggregatePrescriptionItem = {
    _count: PrescriptionItemCountAggregateOutputType | null;
    _avg: PrescriptionItemAvgAggregateOutputType | null;
    _sum: PrescriptionItemSumAggregateOutputType | null;
    _min: PrescriptionItemMinAggregateOutputType | null;
    _max: PrescriptionItemMaxAggregateOutputType | null;
};
export type PrescriptionItemAvgAggregateOutputType = {
    durationDays: number | null;
    quantity: runtime.Decimal | null;
};
export type PrescriptionItemSumAggregateOutputType = {
    durationDays: number | null;
    quantity: runtime.Decimal | null;
};
export type PrescriptionItemMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    prescriptionId: string | null;
    medicationId: string | null;
    medicationName: string | null;
    dosage: string | null;
    frequency: string | null;
    durationDays: number | null;
    instructions: string | null;
    quantity: runtime.Decimal | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type PrescriptionItemMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    prescriptionId: string | null;
    medicationId: string | null;
    medicationName: string | null;
    dosage: string | null;
    frequency: string | null;
    durationDays: number | null;
    instructions: string | null;
    quantity: runtime.Decimal | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type PrescriptionItemCountAggregateOutputType = {
    id: number;
    tenantId: number;
    prescriptionId: number;
    medicationId: number;
    medicationName: number;
    dosage: number;
    frequency: number;
    durationDays: number;
    instructions: number;
    quantity: number;
    createdAt: number;
    deletedAt: number;
    _all: number;
};
export type PrescriptionItemAvgAggregateInputType = {
    durationDays?: true;
    quantity?: true;
};
export type PrescriptionItemSumAggregateInputType = {
    durationDays?: true;
    quantity?: true;
};
export type PrescriptionItemMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    medicationId?: true;
    medicationName?: true;
    dosage?: true;
    frequency?: true;
    durationDays?: true;
    instructions?: true;
    quantity?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type PrescriptionItemMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    medicationId?: true;
    medicationName?: true;
    dosage?: true;
    frequency?: true;
    durationDays?: true;
    instructions?: true;
    quantity?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type PrescriptionItemCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    medicationId?: true;
    medicationName?: true;
    dosage?: true;
    frequency?: true;
    durationDays?: true;
    instructions?: true;
    quantity?: true;
    createdAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type PrescriptionItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PrescriptionItem to aggregate.
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PrescriptionItems to fetch.
     */
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PrescriptionItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PrescriptionItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PrescriptionItems
    **/
    _count?: true | PrescriptionItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PrescriptionItemAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PrescriptionItemSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PrescriptionItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PrescriptionItemMaxAggregateInputType;
};
export type GetPrescriptionItemAggregateType<T extends PrescriptionItemAggregateArgs> = {
    [P in keyof T & keyof AggregatePrescriptionItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePrescriptionItem[P]> : Prisma.GetScalarType<T[P], AggregatePrescriptionItem[P]>;
};
export type PrescriptionItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionItemWhereInput;
    orderBy?: Prisma.PrescriptionItemOrderByWithAggregationInput | Prisma.PrescriptionItemOrderByWithAggregationInput[];
    by: Prisma.PrescriptionItemScalarFieldEnum[] | Prisma.PrescriptionItemScalarFieldEnum;
    having?: Prisma.PrescriptionItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PrescriptionItemCountAggregateInputType | true;
    _avg?: PrescriptionItemAvgAggregateInputType;
    _sum?: PrescriptionItemSumAggregateInputType;
    _min?: PrescriptionItemMinAggregateInputType;
    _max?: PrescriptionItemMaxAggregateInputType;
};
export type PrescriptionItemGroupByOutputType = {
    id: string;
    tenantId: string;
    prescriptionId: string;
    medicationId: string | null;
    medicationName: string;
    dosage: string | null;
    frequency: string | null;
    durationDays: number | null;
    instructions: string | null;
    quantity: runtime.Decimal | null;
    createdAt: Date;
    deletedAt: Date | null;
    _count: PrescriptionItemCountAggregateOutputType | null;
    _avg: PrescriptionItemAvgAggregateOutputType | null;
    _sum: PrescriptionItemSumAggregateOutputType | null;
    _min: PrescriptionItemMinAggregateOutputType | null;
    _max: PrescriptionItemMaxAggregateOutputType | null;
};
export type GetPrescriptionItemGroupByPayload<T extends PrescriptionItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PrescriptionItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PrescriptionItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PrescriptionItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PrescriptionItemGroupByOutputType[P]>;
}>>;
export type PrescriptionItemWhereInput = {
    AND?: Prisma.PrescriptionItemWhereInput | Prisma.PrescriptionItemWhereInput[];
    OR?: Prisma.PrescriptionItemWhereInput[];
    NOT?: Prisma.PrescriptionItemWhereInput | Prisma.PrescriptionItemWhereInput[];
    id?: Prisma.StringFilter<"PrescriptionItem"> | string;
    tenantId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    prescriptionId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    medicationId?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    medicationName?: Prisma.StringFilter<"PrescriptionItem"> | string;
    dosage?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    frequency?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    durationDays?: Prisma.IntNullableFilter<"PrescriptionItem"> | number | null;
    instructions?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    quantity?: Prisma.DecimalNullableFilter<"PrescriptionItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"PrescriptionItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"PrescriptionItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    prescription?: Prisma.XOR<Prisma.PrescriptionScalarRelationFilter, Prisma.PrescriptionWhereInput>;
    medication?: Prisma.XOR<Prisma.MedicationNullableScalarRelationFilter, Prisma.MedicationWhereInput> | null;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
};
export type PrescriptionItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    medicationName?: Prisma.SortOrder;
    dosage?: Prisma.SortOrderInput | Prisma.SortOrder;
    frequency?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationDays?: Prisma.SortOrderInput | Prisma.SortOrder;
    instructions?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantity?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    prescription?: Prisma.PrescriptionOrderByWithRelationInput;
    medication?: Prisma.MedicationOrderByWithRelationInput;
    dispenseItems?: Prisma.DispenseItemOrderByRelationAggregateInput;
    _relevance?: Prisma.PrescriptionItemOrderByRelevanceInput;
};
export type PrescriptionItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PrescriptionItemWhereInput | Prisma.PrescriptionItemWhereInput[];
    OR?: Prisma.PrescriptionItemWhereInput[];
    NOT?: Prisma.PrescriptionItemWhereInput | Prisma.PrescriptionItemWhereInput[];
    tenantId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    prescriptionId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    medicationId?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    medicationName?: Prisma.StringFilter<"PrescriptionItem"> | string;
    dosage?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    frequency?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    durationDays?: Prisma.IntNullableFilter<"PrescriptionItem"> | number | null;
    instructions?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    quantity?: Prisma.DecimalNullableFilter<"PrescriptionItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"PrescriptionItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"PrescriptionItem"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    prescription?: Prisma.XOR<Prisma.PrescriptionScalarRelationFilter, Prisma.PrescriptionWhereInput>;
    medication?: Prisma.XOR<Prisma.MedicationNullableScalarRelationFilter, Prisma.MedicationWhereInput> | null;
    dispenseItems?: Prisma.DispenseItemListRelationFilter;
}, "id">;
export type PrescriptionItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    medicationName?: Prisma.SortOrder;
    dosage?: Prisma.SortOrderInput | Prisma.SortOrder;
    frequency?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationDays?: Prisma.SortOrderInput | Prisma.SortOrder;
    instructions?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantity?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PrescriptionItemCountOrderByAggregateInput;
    _avg?: Prisma.PrescriptionItemAvgOrderByAggregateInput;
    _max?: Prisma.PrescriptionItemMaxOrderByAggregateInput;
    _min?: Prisma.PrescriptionItemMinOrderByAggregateInput;
    _sum?: Prisma.PrescriptionItemSumOrderByAggregateInput;
};
export type PrescriptionItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.PrescriptionItemScalarWhereWithAggregatesInput | Prisma.PrescriptionItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.PrescriptionItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PrescriptionItemScalarWhereWithAggregatesInput | Prisma.PrescriptionItemScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PrescriptionItem"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"PrescriptionItem"> | string;
    prescriptionId?: Prisma.StringWithAggregatesFilter<"PrescriptionItem"> | string;
    medicationId?: Prisma.StringNullableWithAggregatesFilter<"PrescriptionItem"> | string | null;
    medicationName?: Prisma.StringWithAggregatesFilter<"PrescriptionItem"> | string;
    dosage?: Prisma.StringNullableWithAggregatesFilter<"PrescriptionItem"> | string | null;
    frequency?: Prisma.StringNullableWithAggregatesFilter<"PrescriptionItem"> | string | null;
    durationDays?: Prisma.IntNullableWithAggregatesFilter<"PrescriptionItem"> | number | null;
    instructions?: Prisma.StringNullableWithAggregatesFilter<"PrescriptionItem"> | string | null;
    quantity?: Prisma.DecimalNullableWithAggregatesFilter<"PrescriptionItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PrescriptionItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PrescriptionItem"> | Date | string | null;
};
export type PrescriptionItemCreateInput = {
    id?: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionItemsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutItemsInput;
    medication?: Prisma.MedicationCreateNestedOneWithoutPrescriptionItemsInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionItemsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneWithoutPrescriptionItemsNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemCreateManyInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionItemListRelationFilter = {
    every?: Prisma.PrescriptionItemWhereInput;
    some?: Prisma.PrescriptionItemWhereInput;
    none?: Prisma.PrescriptionItemWhereInput;
};
export type PrescriptionItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PrescriptionItemOrderByRelevanceInput = {
    fields: Prisma.PrescriptionItemOrderByRelevanceFieldEnum | Prisma.PrescriptionItemOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PrescriptionItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    medicationName?: Prisma.SortOrder;
    dosage?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    instructions?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionItemAvgOrderByAggregateInput = {
    durationDays?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type PrescriptionItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    medicationName?: Prisma.SortOrder;
    dosage?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    instructions?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    medicationId?: Prisma.SortOrder;
    medicationName?: Prisma.SortOrder;
    dosage?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    instructions?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionItemSumOrderByAggregateInput = {
    durationDays?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type PrescriptionItemScalarRelationFilter = {
    is?: Prisma.PrescriptionItemWhereInput;
    isNot?: Prisma.PrescriptionItemWhereInput;
};
export type PrescriptionItemCreateNestedManyWithoutPrescriptionInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput> | Prisma.PrescriptionItemCreateWithoutPrescriptionInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput | Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput[];
    createMany?: Prisma.PrescriptionItemCreateManyPrescriptionInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput> | Prisma.PrescriptionItemCreateWithoutPrescriptionInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput | Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput[];
    createMany?: Prisma.PrescriptionItemCreateManyPrescriptionInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUpdateManyWithoutPrescriptionNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput> | Prisma.PrescriptionItemCreateWithoutPrescriptionInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput | Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutPrescriptionInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutPrescriptionInput[];
    createMany?: Prisma.PrescriptionItemCreateManyPrescriptionInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutPrescriptionInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutPrescriptionInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutPrescriptionInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutPrescriptionInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput> | Prisma.PrescriptionItemCreateWithoutPrescriptionInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput | Prisma.PrescriptionItemCreateOrConnectWithoutPrescriptionInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutPrescriptionInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutPrescriptionInput[];
    createMany?: Prisma.PrescriptionItemCreateManyPrescriptionInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutPrescriptionInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutPrescriptionInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutPrescriptionInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutPrescriptionInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PrescriptionItemCreateNestedOneWithoutDispenseItemsInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutDispenseItemsInput;
    connect?: Prisma.PrescriptionItemWhereUniqueInput;
};
export type PrescriptionItemUpdateOneRequiredWithoutDispenseItemsNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedCreateWithoutDispenseItemsInput>;
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutDispenseItemsInput;
    upsert?: Prisma.PrescriptionItemUpsertWithoutDispenseItemsInput;
    connect?: Prisma.PrescriptionItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PrescriptionItemUpdateToOneWithWhereWithoutDispenseItemsInput, Prisma.PrescriptionItemUpdateWithoutDispenseItemsInput>, Prisma.PrescriptionItemUncheckedUpdateWithoutDispenseItemsInput>;
};
export type PrescriptionItemCreateNestedManyWithoutMedicationInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput> | Prisma.PrescriptionItemCreateWithoutMedicationInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput | Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput[];
    createMany?: Prisma.PrescriptionItemCreateManyMedicationInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUncheckedCreateNestedManyWithoutMedicationInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput> | Prisma.PrescriptionItemCreateWithoutMedicationInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput | Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput[];
    createMany?: Prisma.PrescriptionItemCreateManyMedicationInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUpdateManyWithoutMedicationNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput> | Prisma.PrescriptionItemCreateWithoutMedicationInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput | Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutMedicationInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutMedicationInput[];
    createMany?: Prisma.PrescriptionItemCreateManyMedicationInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutMedicationInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutMedicationInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutMedicationInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutMedicationInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type PrescriptionItemUncheckedUpdateManyWithoutMedicationNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput> | Prisma.PrescriptionItemCreateWithoutMedicationInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput | Prisma.PrescriptionItemCreateOrConnectWithoutMedicationInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutMedicationInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutMedicationInput[];
    createMany?: Prisma.PrescriptionItemCreateManyMedicationInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutMedicationInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutMedicationInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutMedicationInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutMedicationInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type PrescriptionItemCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionItemCreateWithoutTenantInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput | Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PrescriptionItemCreateManyTenantInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionItemCreateWithoutTenantInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput | Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PrescriptionItemCreateManyTenantInputEnvelope;
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
};
export type PrescriptionItemUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionItemCreateWithoutTenantInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput | Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PrescriptionItemCreateManyTenantInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutTenantInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type PrescriptionItemUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionItemCreateWithoutTenantInput[] | Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput | Prisma.PrescriptionItemCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionItemUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PrescriptionItemCreateManyTenantInputEnvelope;
    set?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    delete?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    connect?: Prisma.PrescriptionItemWhereUniqueInput | Prisma.PrescriptionItemWhereUniqueInput[];
    update?: Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionItemUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PrescriptionItemUpdateManyWithWhereWithoutTenantInput | Prisma.PrescriptionItemUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
};
export type PrescriptionItemCreateWithoutPrescriptionInput = {
    id?: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionItemsInput;
    medication?: Prisma.MedicationCreateNestedOneWithoutPrescriptionItemsInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemUncheckedCreateWithoutPrescriptionInput = {
    id?: string;
    tenantId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemCreateOrConnectWithoutPrescriptionInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput>;
};
export type PrescriptionItemCreateManyPrescriptionInputEnvelope = {
    data: Prisma.PrescriptionItemCreateManyPrescriptionInput | Prisma.PrescriptionItemCreateManyPrescriptionInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionItemUpsertWithWhereUniqueWithoutPrescriptionInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedUpdateWithoutPrescriptionInput>;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedCreateWithoutPrescriptionInput>;
};
export type PrescriptionItemUpdateWithWhereUniqueWithoutPrescriptionInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutPrescriptionInput, Prisma.PrescriptionItemUncheckedUpdateWithoutPrescriptionInput>;
};
export type PrescriptionItemUpdateManyWithWhereWithoutPrescriptionInput = {
    where: Prisma.PrescriptionItemScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateManyMutationInput, Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionInput>;
};
export type PrescriptionItemScalarWhereInput = {
    AND?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
    OR?: Prisma.PrescriptionItemScalarWhereInput[];
    NOT?: Prisma.PrescriptionItemScalarWhereInput | Prisma.PrescriptionItemScalarWhereInput[];
    id?: Prisma.StringFilter<"PrescriptionItem"> | string;
    tenantId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    prescriptionId?: Prisma.StringFilter<"PrescriptionItem"> | string;
    medicationId?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    medicationName?: Prisma.StringFilter<"PrescriptionItem"> | string;
    dosage?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    frequency?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    durationDays?: Prisma.IntNullableFilter<"PrescriptionItem"> | number | null;
    instructions?: Prisma.StringNullableFilter<"PrescriptionItem"> | string | null;
    quantity?: Prisma.DecimalNullableFilter<"PrescriptionItem"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFilter<"PrescriptionItem"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"PrescriptionItem"> | Date | string | null;
};
export type PrescriptionItemCreateWithoutDispenseItemsInput = {
    id?: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionItemsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutItemsInput;
    medication?: Prisma.MedicationCreateNestedOneWithoutPrescriptionItemsInput;
};
export type PrescriptionItemUncheckedCreateWithoutDispenseItemsInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionItemCreateOrConnectWithoutDispenseItemsInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedCreateWithoutDispenseItemsInput>;
};
export type PrescriptionItemUpsertWithoutDispenseItemsInput = {
    update: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedUpdateWithoutDispenseItemsInput>;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedCreateWithoutDispenseItemsInput>;
    where?: Prisma.PrescriptionItemWhereInput;
};
export type PrescriptionItemUpdateToOneWithWhereWithoutDispenseItemsInput = {
    where?: Prisma.PrescriptionItemWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutDispenseItemsInput, Prisma.PrescriptionItemUncheckedUpdateWithoutDispenseItemsInput>;
};
export type PrescriptionItemUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionItemsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneWithoutPrescriptionItemsNestedInput;
};
export type PrescriptionItemUncheckedUpdateWithoutDispenseItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionItemCreateWithoutMedicationInput = {
    id?: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionItemsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutItemsInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemUncheckedCreateWithoutMedicationInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemCreateOrConnectWithoutMedicationInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput>;
};
export type PrescriptionItemCreateManyMedicationInputEnvelope = {
    data: Prisma.PrescriptionItemCreateManyMedicationInput | Prisma.PrescriptionItemCreateManyMedicationInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionItemUpsertWithWhereUniqueWithoutMedicationInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedUpdateWithoutMedicationInput>;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedCreateWithoutMedicationInput>;
};
export type PrescriptionItemUpdateWithWhereUniqueWithoutMedicationInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutMedicationInput, Prisma.PrescriptionItemUncheckedUpdateWithoutMedicationInput>;
};
export type PrescriptionItemUpdateManyWithWhereWithoutMedicationInput = {
    where: Prisma.PrescriptionItemScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateManyMutationInput, Prisma.PrescriptionItemUncheckedUpdateManyWithoutMedicationInput>;
};
export type PrescriptionItemCreateWithoutTenantInput = {
    id?: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutItemsInput;
    medication?: Prisma.MedicationCreateNestedOneWithoutPrescriptionItemsInput;
    dispenseItems?: Prisma.DispenseItemCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemUncheckedCreateWithoutTenantInput = {
    id?: string;
    prescriptionId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutPrescriptionItemInput;
};
export type PrescriptionItemCreateOrConnectWithoutTenantInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput>;
};
export type PrescriptionItemCreateManyTenantInputEnvelope = {
    data: Prisma.PrescriptionItemCreateManyTenantInput | Prisma.PrescriptionItemCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionItemUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutTenantInput, Prisma.PrescriptionItemUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.PrescriptionItemCreateWithoutTenantInput, Prisma.PrescriptionItemUncheckedCreateWithoutTenantInput>;
};
export type PrescriptionItemUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PrescriptionItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateWithoutTenantInput, Prisma.PrescriptionItemUncheckedUpdateWithoutTenantInput>;
};
export type PrescriptionItemUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.PrescriptionItemScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateManyMutationInput, Prisma.PrescriptionItemUncheckedUpdateManyWithoutTenantInput>;
};
export type PrescriptionItemCreateManyPrescriptionInput = {
    id?: string;
    tenantId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionItemUpdateWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneWithoutPrescriptionItemsNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateManyWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionItemCreateManyMedicationInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionItemUpdateWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionItemsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutItemsNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateManyWithoutMedicationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionItemCreateManyTenantInput = {
    id?: string;
    prescriptionId: string;
    medicationId?: string | null;
    medicationName: string;
    dosage?: string | null;
    frequency?: string | null;
    durationDays?: number | null;
    instructions?: string | null;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionItemUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutItemsNestedInput;
    medication?: Prisma.MedicationUpdateOneWithoutPrescriptionItemsNestedInput;
    dispenseItems?: Prisma.DispenseItemUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseItems?: Prisma.DispenseItemUncheckedUpdateManyWithoutPrescriptionItemNestedInput;
};
export type PrescriptionItemUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    medicationName?: Prisma.StringFieldUpdateOperationsInput | string;
    dosage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frequency?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    durationDays?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    instructions?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type PrescriptionItemCountOutputType
 */
export type PrescriptionItemCountOutputType = {
    dispenseItems: number;
};
export type PrescriptionItemCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    dispenseItems?: boolean | PrescriptionItemCountOutputTypeCountDispenseItemsArgs;
};
/**
 * PrescriptionItemCountOutputType without action
 */
export type PrescriptionItemCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItemCountOutputType
     */
    select?: Prisma.PrescriptionItemCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PrescriptionItemCountOutputType without action
 */
export type PrescriptionItemCountOutputTypeCountDispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseItemWhereInput;
};
export type PrescriptionItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    prescriptionId?: boolean;
    medicationId?: boolean;
    medicationName?: boolean;
    dosage?: boolean;
    frequency?: boolean;
    durationDays?: boolean;
    instructions?: boolean;
    quantity?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    prescription?: boolean | Prisma.PrescriptionDefaultArgs<ExtArgs>;
    medication?: boolean | Prisma.PrescriptionItem$medicationArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.PrescriptionItem$dispenseItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PrescriptionItemCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["prescriptionItem"]>;
export type PrescriptionItemSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    prescriptionId?: boolean;
    medicationId?: boolean;
    medicationName?: boolean;
    dosage?: boolean;
    frequency?: boolean;
    durationDays?: boolean;
    instructions?: boolean;
    quantity?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
};
export type PrescriptionItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "prescriptionId" | "medicationId" | "medicationName" | "dosage" | "frequency" | "durationDays" | "instructions" | "quantity" | "createdAt" | "deletedAt", ExtArgs["result"]["prescriptionItem"]>;
export type PrescriptionItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    prescription?: boolean | Prisma.PrescriptionDefaultArgs<ExtArgs>;
    medication?: boolean | Prisma.PrescriptionItem$medicationArgs<ExtArgs>;
    dispenseItems?: boolean | Prisma.PrescriptionItem$dispenseItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PrescriptionItemCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $PrescriptionItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PrescriptionItem";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        prescription: Prisma.$PrescriptionPayload<ExtArgs>;
        medication: Prisma.$MedicationPayload<ExtArgs> | null;
        dispenseItems: Prisma.$DispenseItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        prescriptionId: string;
        medicationId: string | null;
        medicationName: string;
        dosage: string | null;
        frequency: string | null;
        durationDays: number | null;
        instructions: string | null;
        quantity: runtime.Decimal | null;
        createdAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["prescriptionItem"]>;
    composites: {};
};
export type PrescriptionItemGetPayload<S extends boolean | null | undefined | PrescriptionItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload, S>;
export type PrescriptionItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PrescriptionItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PrescriptionItemCountAggregateInputType | true;
};
export interface PrescriptionItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PrescriptionItem'];
        meta: {
            name: 'PrescriptionItem';
        };
    };
    /**
     * Find zero or one PrescriptionItem that matches the filter.
     * @param {PrescriptionItemFindUniqueArgs} args - Arguments to find a PrescriptionItem
     * @example
     * // Get one PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PrescriptionItemFindUniqueArgs>(args: Prisma.SelectSubset<T, PrescriptionItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one PrescriptionItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PrescriptionItemFindUniqueOrThrowArgs} args - Arguments to find a PrescriptionItem
     * @example
     * // Get one PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PrescriptionItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PrescriptionItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PrescriptionItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemFindFirstArgs} args - Arguments to find a PrescriptionItem
     * @example
     * // Get one PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PrescriptionItemFindFirstArgs>(args?: Prisma.SelectSubset<T, PrescriptionItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PrescriptionItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemFindFirstOrThrowArgs} args - Arguments to find a PrescriptionItem
     * @example
     * // Get one PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PrescriptionItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PrescriptionItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more PrescriptionItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PrescriptionItems
     * const prescriptionItems = await prisma.prescriptionItem.findMany()
     *
     * // Get first 10 PrescriptionItems
     * const prescriptionItems = await prisma.prescriptionItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const prescriptionItemWithIdOnly = await prisma.prescriptionItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PrescriptionItemFindManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a PrescriptionItem.
     * @param {PrescriptionItemCreateArgs} args - Arguments to create a PrescriptionItem.
     * @example
     * // Create one PrescriptionItem
     * const PrescriptionItem = await prisma.prescriptionItem.create({
     *   data: {
     *     // ... data to create a PrescriptionItem
     *   }
     * })
     *
     */
    create<T extends PrescriptionItemCreateArgs>(args: Prisma.SelectSubset<T, PrescriptionItemCreateArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many PrescriptionItems.
     * @param {PrescriptionItemCreateManyArgs} args - Arguments to create many PrescriptionItems.
     * @example
     * // Create many PrescriptionItems
     * const prescriptionItem = await prisma.prescriptionItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PrescriptionItemCreateManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a PrescriptionItem.
     * @param {PrescriptionItemDeleteArgs} args - Arguments to delete one PrescriptionItem.
     * @example
     * // Delete one PrescriptionItem
     * const PrescriptionItem = await prisma.prescriptionItem.delete({
     *   where: {
     *     // ... filter to delete one PrescriptionItem
     *   }
     * })
     *
     */
    delete<T extends PrescriptionItemDeleteArgs>(args: Prisma.SelectSubset<T, PrescriptionItemDeleteArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one PrescriptionItem.
     * @param {PrescriptionItemUpdateArgs} args - Arguments to update one PrescriptionItem.
     * @example
     * // Update one PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PrescriptionItemUpdateArgs>(args: Prisma.SelectSubset<T, PrescriptionItemUpdateArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more PrescriptionItems.
     * @param {PrescriptionItemDeleteManyArgs} args - Arguments to filter PrescriptionItems to delete.
     * @example
     * // Delete a few PrescriptionItems
     * const { count } = await prisma.prescriptionItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PrescriptionItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more PrescriptionItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PrescriptionItems
     * const prescriptionItem = await prisma.prescriptionItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PrescriptionItemUpdateManyArgs>(args: Prisma.SelectSubset<T, PrescriptionItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one PrescriptionItem.
     * @param {PrescriptionItemUpsertArgs} args - Arguments to update or create a PrescriptionItem.
     * @example
     * // Update or create a PrescriptionItem
     * const prescriptionItem = await prisma.prescriptionItem.upsert({
     *   create: {
     *     // ... data to create a PrescriptionItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PrescriptionItem we want to update
     *   }
     * })
     */
    upsert<T extends PrescriptionItemUpsertArgs>(args: Prisma.SelectSubset<T, PrescriptionItemUpsertArgs<ExtArgs>>): Prisma.Prisma__PrescriptionItemClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of PrescriptionItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemCountArgs} args - Arguments to filter PrescriptionItems to count.
     * @example
     * // Count the number of PrescriptionItems
     * const count = await prisma.prescriptionItem.count({
     *   where: {
     *     // ... the filter for the PrescriptionItems we want to count
     *   }
     * })
    **/
    count<T extends PrescriptionItemCountArgs>(args?: Prisma.Subset<T, PrescriptionItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PrescriptionItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a PrescriptionItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PrescriptionItemAggregateArgs>(args: Prisma.Subset<T, PrescriptionItemAggregateArgs>): Prisma.PrismaPromise<GetPrescriptionItemAggregateType<T>>;
    /**
     * Group by PrescriptionItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PrescriptionItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PrescriptionItemGroupByArgs['orderBy'];
    } : {
        orderBy?: PrescriptionItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PrescriptionItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrescriptionItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PrescriptionItem model
     */
    readonly fields: PrescriptionItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for PrescriptionItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PrescriptionItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    prescription<T extends Prisma.PrescriptionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrescriptionDefaultArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    medication<T extends Prisma.PrescriptionItem$medicationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrescriptionItem$medicationArgs<ExtArgs>>): Prisma.Prisma__MedicationClient<runtime.Types.Result.GetResult<Prisma.$MedicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    dispenseItems<T extends Prisma.PrescriptionItem$dispenseItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrescriptionItem$dispenseItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the PrescriptionItem model
 */
export interface PrescriptionItemFieldRefs {
    readonly id: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly tenantId: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly prescriptionId: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly medicationId: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly medicationName: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly dosage: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly frequency: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly durationDays: Prisma.FieldRef<"PrescriptionItem", 'Int'>;
    readonly instructions: Prisma.FieldRef<"PrescriptionItem", 'String'>;
    readonly quantity: Prisma.FieldRef<"PrescriptionItem", 'Decimal'>;
    readonly createdAt: Prisma.FieldRef<"PrescriptionItem", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"PrescriptionItem", 'DateTime'>;
}
/**
 * PrescriptionItem findUnique
 */
export type PrescriptionItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter, which PrescriptionItem to fetch.
     */
    where: Prisma.PrescriptionItemWhereUniqueInput;
};
/**
 * PrescriptionItem findUniqueOrThrow
 */
export type PrescriptionItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter, which PrescriptionItem to fetch.
     */
    where: Prisma.PrescriptionItemWhereUniqueInput;
};
/**
 * PrescriptionItem findFirst
 */
export type PrescriptionItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter, which PrescriptionItem to fetch.
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PrescriptionItems to fetch.
     */
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PrescriptionItems.
     */
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PrescriptionItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PrescriptionItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PrescriptionItems.
     */
    distinct?: Prisma.PrescriptionItemScalarFieldEnum | Prisma.PrescriptionItemScalarFieldEnum[];
};
/**
 * PrescriptionItem findFirstOrThrow
 */
export type PrescriptionItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter, which PrescriptionItem to fetch.
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PrescriptionItems to fetch.
     */
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PrescriptionItems.
     */
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PrescriptionItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PrescriptionItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PrescriptionItems.
     */
    distinct?: Prisma.PrescriptionItemScalarFieldEnum | Prisma.PrescriptionItemScalarFieldEnum[];
};
/**
 * PrescriptionItem findMany
 */
export type PrescriptionItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter, which PrescriptionItems to fetch.
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PrescriptionItems to fetch.
     */
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PrescriptionItems.
     */
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PrescriptionItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PrescriptionItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PrescriptionItems.
     */
    distinct?: Prisma.PrescriptionItemScalarFieldEnum | Prisma.PrescriptionItemScalarFieldEnum[];
};
/**
 * PrescriptionItem create
 */
export type PrescriptionItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * The data needed to create a PrescriptionItem.
     */
    data: Prisma.XOR<Prisma.PrescriptionItemCreateInput, Prisma.PrescriptionItemUncheckedCreateInput>;
};
/**
 * PrescriptionItem createMany
 */
export type PrescriptionItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many PrescriptionItems.
     */
    data: Prisma.PrescriptionItemCreateManyInput | Prisma.PrescriptionItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * PrescriptionItem update
 */
export type PrescriptionItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * The data needed to update a PrescriptionItem.
     */
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateInput, Prisma.PrescriptionItemUncheckedUpdateInput>;
    /**
     * Choose, which PrescriptionItem to update.
     */
    where: Prisma.PrescriptionItemWhereUniqueInput;
};
/**
 * PrescriptionItem updateMany
 */
export type PrescriptionItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update PrescriptionItems.
     */
    data: Prisma.XOR<Prisma.PrescriptionItemUpdateManyMutationInput, Prisma.PrescriptionItemUncheckedUpdateManyInput>;
    /**
     * Filter which PrescriptionItems to update
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * Limit how many PrescriptionItems to update.
     */
    limit?: number;
};
/**
 * PrescriptionItem upsert
 */
export type PrescriptionItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * The filter to search for the PrescriptionItem to update in case it exists.
     */
    where: Prisma.PrescriptionItemWhereUniqueInput;
    /**
     * In case the PrescriptionItem found by the `where` argument doesn't exist, create a new PrescriptionItem with this data.
     */
    create: Prisma.XOR<Prisma.PrescriptionItemCreateInput, Prisma.PrescriptionItemUncheckedCreateInput>;
    /**
     * In case the PrescriptionItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PrescriptionItemUpdateInput, Prisma.PrescriptionItemUncheckedUpdateInput>;
};
/**
 * PrescriptionItem delete
 */
export type PrescriptionItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
    /**
     * Filter which PrescriptionItem to delete.
     */
    where: Prisma.PrescriptionItemWhereUniqueInput;
};
/**
 * PrescriptionItem deleteMany
 */
export type PrescriptionItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PrescriptionItems to delete
     */
    where?: Prisma.PrescriptionItemWhereInput;
    /**
     * Limit how many PrescriptionItems to delete.
     */
    limit?: number;
};
/**
 * PrescriptionItem.medication
 */
export type PrescriptionItem$medicationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Medication
     */
    select?: Prisma.MedicationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Medication
     */
    omit?: Prisma.MedicationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MedicationInclude<ExtArgs> | null;
    where?: Prisma.MedicationWhereInput;
};
/**
 * PrescriptionItem.dispenseItems
 */
export type PrescriptionItem$dispenseItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * PrescriptionItem without action
 */
export type PrescriptionItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionItem
     */
    select?: Prisma.PrescriptionItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PrescriptionItem
     */
    omit?: Prisma.PrescriptionItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionItemInclude<ExtArgs> | null;
};
//# sourceMappingURL=PrescriptionItem.d.ts.map