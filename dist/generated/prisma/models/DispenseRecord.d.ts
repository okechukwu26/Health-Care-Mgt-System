import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model DispenseRecord
 * One dispensing event against a Prescription — a pharmacist handing over
 * some or all of the prescribed items. Kept separate from Prescription
 * itself because a prescription can be partially filled across multiple
 * visits (e.g. patient collects half now, rest next week).
 */
export type DispenseRecordModel = runtime.Types.Result.DefaultSelection<Prisma.$DispenseRecordPayload>;
export type AggregateDispenseRecord = {
    _count: DispenseRecordCountAggregateOutputType | null;
    _min: DispenseRecordMinAggregateOutputType | null;
    _max: DispenseRecordMaxAggregateOutputType | null;
};
export type DispenseRecordMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    prescriptionId: string | null;
    locationId: string | null;
    dispensedById: string | null;
    status: $Enums.DispenseStatus | null;
    notes: string | null;
    dispensedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type DispenseRecordMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    prescriptionId: string | null;
    locationId: string | null;
    dispensedById: string | null;
    status: $Enums.DispenseStatus | null;
    notes: string | null;
    dispensedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type DispenseRecordCountAggregateOutputType = {
    id: number;
    tenantId: number;
    prescriptionId: number;
    locationId: number;
    dispensedById: number;
    status: number;
    notes: number;
    dispensedAt: number;
    createdAt: number;
    deletedAt: number;
    _all: number;
};
export type DispenseRecordMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    locationId?: true;
    dispensedById?: true;
    status?: true;
    notes?: true;
    dispensedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type DispenseRecordMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    locationId?: true;
    dispensedById?: true;
    status?: true;
    notes?: true;
    dispensedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type DispenseRecordCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    prescriptionId?: true;
    locationId?: true;
    dispensedById?: true;
    status?: true;
    notes?: true;
    dispensedAt?: true;
    createdAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type DispenseRecordAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which DispenseRecord to aggregate.
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseRecords to fetch.
     */
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseRecords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseRecords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned DispenseRecords
    **/
    _count?: true | DispenseRecordCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DispenseRecordMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DispenseRecordMaxAggregateInputType;
};
export type GetDispenseRecordAggregateType<T extends DispenseRecordAggregateArgs> = {
    [P in keyof T & keyof AggregateDispenseRecord]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDispenseRecord[P]> : Prisma.GetScalarType<T[P], AggregateDispenseRecord[P]>;
};
export type DispenseRecordGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseRecordWhereInput;
    orderBy?: Prisma.DispenseRecordOrderByWithAggregationInput | Prisma.DispenseRecordOrderByWithAggregationInput[];
    by: Prisma.DispenseRecordScalarFieldEnum[] | Prisma.DispenseRecordScalarFieldEnum;
    having?: Prisma.DispenseRecordScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DispenseRecordCountAggregateInputType | true;
    _min?: DispenseRecordMinAggregateInputType;
    _max?: DispenseRecordMaxAggregateInputType;
};
export type DispenseRecordGroupByOutputType = {
    id: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    dispensedById: string | null;
    status: $Enums.DispenseStatus;
    notes: string | null;
    dispensedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
    _count: DispenseRecordCountAggregateOutputType | null;
    _min: DispenseRecordMinAggregateOutputType | null;
    _max: DispenseRecordMaxAggregateOutputType | null;
};
export type GetDispenseRecordGroupByPayload<T extends DispenseRecordGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DispenseRecordGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DispenseRecordGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DispenseRecordGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DispenseRecordGroupByOutputType[P]>;
}>>;
export type DispenseRecordWhereInput = {
    AND?: Prisma.DispenseRecordWhereInput | Prisma.DispenseRecordWhereInput[];
    OR?: Prisma.DispenseRecordWhereInput[];
    NOT?: Prisma.DispenseRecordWhereInput | Prisma.DispenseRecordWhereInput[];
    id?: Prisma.StringFilter<"DispenseRecord"> | string;
    tenantId?: Prisma.StringFilter<"DispenseRecord"> | string;
    prescriptionId?: Prisma.StringFilter<"DispenseRecord"> | string;
    locationId?: Prisma.StringFilter<"DispenseRecord"> | string;
    dispensedById?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    status?: Prisma.EnumDispenseStatusFilter<"DispenseRecord"> | $Enums.DispenseStatus;
    notes?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    dispensedAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"DispenseRecord"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    prescription?: Prisma.XOR<Prisma.PrescriptionScalarRelationFilter, Prisma.PrescriptionWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    dispensedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    items?: Prisma.DispenseItemListRelationFilter;
};
export type DispenseRecordOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    dispensedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    dispensedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    prescription?: Prisma.PrescriptionOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    dispensedBy?: Prisma.UserOrderByWithRelationInput;
    items?: Prisma.DispenseItemOrderByRelationAggregateInput;
    _relevance?: Prisma.DispenseRecordOrderByRelevanceInput;
};
export type DispenseRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.DispenseRecordWhereInput | Prisma.DispenseRecordWhereInput[];
    OR?: Prisma.DispenseRecordWhereInput[];
    NOT?: Prisma.DispenseRecordWhereInput | Prisma.DispenseRecordWhereInput[];
    tenantId?: Prisma.StringFilter<"DispenseRecord"> | string;
    prescriptionId?: Prisma.StringFilter<"DispenseRecord"> | string;
    locationId?: Prisma.StringFilter<"DispenseRecord"> | string;
    dispensedById?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    status?: Prisma.EnumDispenseStatusFilter<"DispenseRecord"> | $Enums.DispenseStatus;
    notes?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    dispensedAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"DispenseRecord"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    prescription?: Prisma.XOR<Prisma.PrescriptionScalarRelationFilter, Prisma.PrescriptionWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    dispensedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    items?: Prisma.DispenseItemListRelationFilter;
}, "id">;
export type DispenseRecordOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    dispensedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    dispensedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DispenseRecordCountOrderByAggregateInput;
    _max?: Prisma.DispenseRecordMaxOrderByAggregateInput;
    _min?: Prisma.DispenseRecordMinOrderByAggregateInput;
};
export type DispenseRecordScalarWhereWithAggregatesInput = {
    AND?: Prisma.DispenseRecordScalarWhereWithAggregatesInput | Prisma.DispenseRecordScalarWhereWithAggregatesInput[];
    OR?: Prisma.DispenseRecordScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DispenseRecordScalarWhereWithAggregatesInput | Prisma.DispenseRecordScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"DispenseRecord"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"DispenseRecord"> | string;
    prescriptionId?: Prisma.StringWithAggregatesFilter<"DispenseRecord"> | string;
    locationId?: Prisma.StringWithAggregatesFilter<"DispenseRecord"> | string;
    dispensedById?: Prisma.StringNullableWithAggregatesFilter<"DispenseRecord"> | string | null;
    status?: Prisma.EnumDispenseStatusWithAggregatesFilter<"DispenseRecord"> | $Enums.DispenseStatus;
    notes?: Prisma.StringNullableWithAggregatesFilter<"DispenseRecord"> | string | null;
    dispensedAt?: Prisma.DateTimeWithAggregatesFilter<"DispenseRecord"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"DispenseRecord"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"DispenseRecord"> | Date | string | null;
};
export type DispenseRecordCreateInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseRecordsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutDispenseRecordsInput;
    location: Prisma.LocationCreateNestedOneWithoutDispenseRecordsInput;
    dispensedBy?: Prisma.UserCreateNestedOneWithoutDispenseRecordsHandledInput;
    items?: Prisma.DispenseItemCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    dispensedBy?: Prisma.UserUpdateOneWithoutDispenseRecordsHandledNestedInput;
    items?: Prisma.DispenseItemUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordCreateManyInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordListRelationFilter = {
    every?: Prisma.DispenseRecordWhereInput;
    some?: Prisma.DispenseRecordWhereInput;
    none?: Prisma.DispenseRecordWhereInput;
};
export type DispenseRecordOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DispenseRecordOrderByRelevanceInput = {
    fields: Prisma.DispenseRecordOrderByRelevanceFieldEnum | Prisma.DispenseRecordOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DispenseRecordCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    dispensedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    dispensedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DispenseRecordMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    dispensedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    dispensedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DispenseRecordMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    prescriptionId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    dispensedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    dispensedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DispenseRecordScalarRelationFilter = {
    is?: Prisma.DispenseRecordWhereInput;
    isNot?: Prisma.DispenseRecordWhereInput;
};
export type DispenseRecordCreateNestedManyWithoutDispensedByInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput> | Prisma.DispenseRecordCreateWithoutDispensedByInput[] | Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput | Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput[];
    createMany?: Prisma.DispenseRecordCreateManyDispensedByInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput> | Prisma.DispenseRecordCreateWithoutDispensedByInput[] | Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput | Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput[];
    createMany?: Prisma.DispenseRecordCreateManyDispensedByInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUpdateManyWithoutDispensedByNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput> | Prisma.DispenseRecordCreateWithoutDispensedByInput[] | Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput | Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutDispensedByInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutDispensedByInput[];
    createMany?: Prisma.DispenseRecordCreateManyDispensedByInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutDispensedByInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutDispensedByInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutDispensedByInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutDispensedByInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput> | Prisma.DispenseRecordCreateWithoutDispensedByInput[] | Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput | Prisma.DispenseRecordCreateOrConnectWithoutDispensedByInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutDispensedByInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutDispensedByInput[];
    createMany?: Prisma.DispenseRecordCreateManyDispensedByInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutDispensedByInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutDispensedByInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutDispensedByInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutDispensedByInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordCreateNestedManyWithoutPrescriptionInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput> | Prisma.DispenseRecordCreateWithoutPrescriptionInput[] | Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput | Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput[];
    createMany?: Prisma.DispenseRecordCreateManyPrescriptionInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput> | Prisma.DispenseRecordCreateWithoutPrescriptionInput[] | Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput | Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput[];
    createMany?: Prisma.DispenseRecordCreateManyPrescriptionInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUpdateManyWithoutPrescriptionNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput> | Prisma.DispenseRecordCreateWithoutPrescriptionInput[] | Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput | Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutPrescriptionInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutPrescriptionInput[];
    createMany?: Prisma.DispenseRecordCreateManyPrescriptionInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutPrescriptionInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutPrescriptionInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutPrescriptionInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutPrescriptionInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput> | Prisma.DispenseRecordCreateWithoutPrescriptionInput[] | Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput | Prisma.DispenseRecordCreateOrConnectWithoutPrescriptionInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutPrescriptionInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutPrescriptionInput[];
    createMany?: Prisma.DispenseRecordCreateManyPrescriptionInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutPrescriptionInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutPrescriptionInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutPrescriptionInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutPrescriptionInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput> | Prisma.DispenseRecordCreateWithoutLocationInput[] | Prisma.DispenseRecordUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutLocationInput | Prisma.DispenseRecordCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.DispenseRecordCreateManyLocationInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput> | Prisma.DispenseRecordCreateWithoutLocationInput[] | Prisma.DispenseRecordUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutLocationInput | Prisma.DispenseRecordCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.DispenseRecordCreateManyLocationInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput> | Prisma.DispenseRecordCreateWithoutLocationInput[] | Prisma.DispenseRecordUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutLocationInput | Prisma.DispenseRecordCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutLocationInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.DispenseRecordCreateManyLocationInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutLocationInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutLocationInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput> | Prisma.DispenseRecordCreateWithoutLocationInput[] | Prisma.DispenseRecordUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutLocationInput | Prisma.DispenseRecordCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutLocationInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.DispenseRecordCreateManyLocationInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutLocationInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutLocationInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type EnumDispenseStatusFieldUpdateOperationsInput = {
    set?: $Enums.DispenseStatus;
};
export type DispenseRecordCreateNestedOneWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutItemsInput, Prisma.DispenseRecordUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutItemsInput;
    connect?: Prisma.DispenseRecordWhereUniqueInput;
};
export type DispenseRecordUpdateOneRequiredWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutItemsInput, Prisma.DispenseRecordUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutItemsInput;
    upsert?: Prisma.DispenseRecordUpsertWithoutItemsInput;
    connect?: Prisma.DispenseRecordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DispenseRecordUpdateToOneWithWhereWithoutItemsInput, Prisma.DispenseRecordUpdateWithoutItemsInput>, Prisma.DispenseRecordUncheckedUpdateWithoutItemsInput>;
};
export type DispenseRecordCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput> | Prisma.DispenseRecordCreateWithoutTenantInput[] | Prisma.DispenseRecordUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutTenantInput | Prisma.DispenseRecordCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DispenseRecordCreateManyTenantInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput> | Prisma.DispenseRecordCreateWithoutTenantInput[] | Prisma.DispenseRecordUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutTenantInput | Prisma.DispenseRecordCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DispenseRecordCreateManyTenantInputEnvelope;
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
};
export type DispenseRecordUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput> | Prisma.DispenseRecordCreateWithoutTenantInput[] | Prisma.DispenseRecordUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutTenantInput | Prisma.DispenseRecordCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutTenantInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DispenseRecordCreateManyTenantInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutTenantInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutTenantInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput> | Prisma.DispenseRecordCreateWithoutTenantInput[] | Prisma.DispenseRecordUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DispenseRecordCreateOrConnectWithoutTenantInput | Prisma.DispenseRecordCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DispenseRecordUpsertWithWhereUniqueWithoutTenantInput | Prisma.DispenseRecordUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DispenseRecordCreateManyTenantInputEnvelope;
    set?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    disconnect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    delete?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    connect?: Prisma.DispenseRecordWhereUniqueInput | Prisma.DispenseRecordWhereUniqueInput[];
    update?: Prisma.DispenseRecordUpdateWithWhereUniqueWithoutTenantInput | Prisma.DispenseRecordUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DispenseRecordUpdateManyWithWhereWithoutTenantInput | Prisma.DispenseRecordUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
};
export type DispenseRecordCreateWithoutDispensedByInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseRecordsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutDispenseRecordsInput;
    location: Prisma.LocationCreateNestedOneWithoutDispenseRecordsInput;
    items?: Prisma.DispenseItemCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUncheckedCreateWithoutDispensedByInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordCreateOrConnectWithoutDispensedByInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput>;
};
export type DispenseRecordCreateManyDispensedByInputEnvelope = {
    data: Prisma.DispenseRecordCreateManyDispensedByInput | Prisma.DispenseRecordCreateManyDispensedByInput[];
    skipDuplicates?: boolean;
};
export type DispenseRecordUpsertWithWhereUniqueWithoutDispensedByInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedUpdateWithoutDispensedByInput>;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedCreateWithoutDispensedByInput>;
};
export type DispenseRecordUpdateWithWhereUniqueWithoutDispensedByInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutDispensedByInput, Prisma.DispenseRecordUncheckedUpdateWithoutDispensedByInput>;
};
export type DispenseRecordUpdateManyWithWhereWithoutDispensedByInput = {
    where: Prisma.DispenseRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateManyMutationInput, Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByInput>;
};
export type DispenseRecordScalarWhereInput = {
    AND?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
    OR?: Prisma.DispenseRecordScalarWhereInput[];
    NOT?: Prisma.DispenseRecordScalarWhereInput | Prisma.DispenseRecordScalarWhereInput[];
    id?: Prisma.StringFilter<"DispenseRecord"> | string;
    tenantId?: Prisma.StringFilter<"DispenseRecord"> | string;
    prescriptionId?: Prisma.StringFilter<"DispenseRecord"> | string;
    locationId?: Prisma.StringFilter<"DispenseRecord"> | string;
    dispensedById?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    status?: Prisma.EnumDispenseStatusFilter<"DispenseRecord"> | $Enums.DispenseStatus;
    notes?: Prisma.StringNullableFilter<"DispenseRecord"> | string | null;
    dispensedAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"DispenseRecord"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"DispenseRecord"> | Date | string | null;
};
export type DispenseRecordCreateWithoutPrescriptionInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseRecordsInput;
    location: Prisma.LocationCreateNestedOneWithoutDispenseRecordsInput;
    dispensedBy?: Prisma.UserCreateNestedOneWithoutDispenseRecordsHandledInput;
    items?: Prisma.DispenseItemCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUncheckedCreateWithoutPrescriptionInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordCreateOrConnectWithoutPrescriptionInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput>;
};
export type DispenseRecordCreateManyPrescriptionInputEnvelope = {
    data: Prisma.DispenseRecordCreateManyPrescriptionInput | Prisma.DispenseRecordCreateManyPrescriptionInput[];
    skipDuplicates?: boolean;
};
export type DispenseRecordUpsertWithWhereUniqueWithoutPrescriptionInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedUpdateWithoutPrescriptionInput>;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedCreateWithoutPrescriptionInput>;
};
export type DispenseRecordUpdateWithWhereUniqueWithoutPrescriptionInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutPrescriptionInput, Prisma.DispenseRecordUncheckedUpdateWithoutPrescriptionInput>;
};
export type DispenseRecordUpdateManyWithWhereWithoutPrescriptionInput = {
    where: Prisma.DispenseRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateManyMutationInput, Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionInput>;
};
export type DispenseRecordCreateWithoutLocationInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseRecordsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutDispenseRecordsInput;
    dispensedBy?: Prisma.UserCreateNestedOneWithoutDispenseRecordsHandledInput;
    items?: Prisma.DispenseItemCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordCreateOrConnectWithoutLocationInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput>;
};
export type DispenseRecordCreateManyLocationInputEnvelope = {
    data: Prisma.DispenseRecordCreateManyLocationInput | Prisma.DispenseRecordCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type DispenseRecordUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutLocationInput, Prisma.DispenseRecordUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutLocationInput, Prisma.DispenseRecordUncheckedCreateWithoutLocationInput>;
};
export type DispenseRecordUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutLocationInput, Prisma.DispenseRecordUncheckedUpdateWithoutLocationInput>;
};
export type DispenseRecordUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.DispenseRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateManyMutationInput, Prisma.DispenseRecordUncheckedUpdateManyWithoutLocationInput>;
};
export type DispenseRecordCreateWithoutItemsInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDispenseRecordsInput;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutDispenseRecordsInput;
    location: Prisma.LocationCreateNestedOneWithoutDispenseRecordsInput;
    dispensedBy?: Prisma.UserCreateNestedOneWithoutDispenseRecordsHandledInput;
};
export type DispenseRecordUncheckedCreateWithoutItemsInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordCreateOrConnectWithoutItemsInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutItemsInput, Prisma.DispenseRecordUncheckedCreateWithoutItemsInput>;
};
export type DispenseRecordUpsertWithoutItemsInput = {
    update: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutItemsInput, Prisma.DispenseRecordUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutItemsInput, Prisma.DispenseRecordUncheckedCreateWithoutItemsInput>;
    where?: Prisma.DispenseRecordWhereInput;
};
export type DispenseRecordUpdateToOneWithWhereWithoutItemsInput = {
    where?: Prisma.DispenseRecordWhereInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutItemsInput, Prisma.DispenseRecordUncheckedUpdateWithoutItemsInput>;
};
export type DispenseRecordUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    dispensedBy?: Prisma.UserUpdateOneWithoutDispenseRecordsHandledNestedInput;
};
export type DispenseRecordUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    prescription: Prisma.PrescriptionCreateNestedOneWithoutDispenseRecordsInput;
    location: Prisma.LocationCreateNestedOneWithoutDispenseRecordsInput;
    dispensedBy?: Prisma.UserCreateNestedOneWithoutDispenseRecordsHandledInput;
    items?: Prisma.DispenseItemCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordUncheckedCreateWithoutTenantInput = {
    id?: string;
    prescriptionId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.DispenseItemUncheckedCreateNestedManyWithoutDispenseRecordInput;
};
export type DispenseRecordCreateOrConnectWithoutTenantInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput>;
};
export type DispenseRecordCreateManyTenantInputEnvelope = {
    data: Prisma.DispenseRecordCreateManyTenantInput | Prisma.DispenseRecordCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type DispenseRecordUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutTenantInput, Prisma.DispenseRecordUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.DispenseRecordCreateWithoutTenantInput, Prisma.DispenseRecordUncheckedCreateWithoutTenantInput>;
};
export type DispenseRecordUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DispenseRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateWithoutTenantInput, Prisma.DispenseRecordUncheckedUpdateWithoutTenantInput>;
};
export type DispenseRecordUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.DispenseRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.DispenseRecordUpdateManyMutationInput, Prisma.DispenseRecordUncheckedUpdateManyWithoutTenantInput>;
};
export type DispenseRecordCreateManyDispensedByInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    locationId: string;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordUpdateWithoutDispensedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    items?: Prisma.DispenseItemUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateWithoutDispensedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateManyWithoutDispensedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordCreateManyPrescriptionInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordUpdateWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    dispensedBy?: Prisma.UserUpdateOneWithoutDispenseRecordsHandledNestedInput;
    items?: Prisma.DispenseItemUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateManyWithoutPrescriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    prescriptionId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    dispensedBy?: Prisma.UserUpdateOneWithoutDispenseRecordsHandledNestedInput;
    items?: Prisma.DispenseItemUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DispenseRecordCreateManyTenantInput = {
    id?: string;
    prescriptionId: string;
    locationId: string;
    dispensedById?: string | null;
    status?: $Enums.DispenseStatus;
    notes?: string | null;
    dispensedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DispenseRecordUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    prescription?: Prisma.PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutDispenseRecordsNestedInput;
    dispensedBy?: Prisma.UserUpdateOneWithoutDispenseRecordsHandledNestedInput;
    items?: Prisma.DispenseItemUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.DispenseItemUncheckedUpdateManyWithoutDispenseRecordNestedInput;
};
export type DispenseRecordUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prescriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    dispensedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumDispenseStatusFieldUpdateOperationsInput | $Enums.DispenseStatus;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dispensedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type DispenseRecordCountOutputType
 */
export type DispenseRecordCountOutputType = {
    items: number;
};
export type DispenseRecordCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | DispenseRecordCountOutputTypeCountItemsArgs;
};
/**
 * DispenseRecordCountOutputType without action
 */
export type DispenseRecordCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecordCountOutputType
     */
    select?: Prisma.DispenseRecordCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * DispenseRecordCountOutputType without action
 */
export type DispenseRecordCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseItemWhereInput;
};
export type DispenseRecordSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    prescriptionId?: boolean;
    locationId?: boolean;
    dispensedById?: boolean;
    status?: boolean;
    notes?: boolean;
    dispensedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    prescription?: boolean | Prisma.PrescriptionDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    dispensedBy?: boolean | Prisma.DispenseRecord$dispensedByArgs<ExtArgs>;
    items?: boolean | Prisma.DispenseRecord$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.DispenseRecordCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["dispenseRecord"]>;
export type DispenseRecordSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    prescriptionId?: boolean;
    locationId?: boolean;
    dispensedById?: boolean;
    status?: boolean;
    notes?: boolean;
    dispensedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
};
export type DispenseRecordOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "prescriptionId" | "locationId" | "dispensedById" | "status" | "notes" | "dispensedAt" | "createdAt" | "deletedAt", ExtArgs["result"]["dispenseRecord"]>;
export type DispenseRecordInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    prescription?: boolean | Prisma.PrescriptionDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    dispensedBy?: boolean | Prisma.DispenseRecord$dispensedByArgs<ExtArgs>;
    items?: boolean | Prisma.DispenseRecord$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.DispenseRecordCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $DispenseRecordPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "DispenseRecord";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        prescription: Prisma.$PrescriptionPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs>;
        dispensedBy: Prisma.$UserPayload<ExtArgs> | null;
        items: Prisma.$DispenseItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        prescriptionId: string;
        locationId: string;
        dispensedById: string | null;
        status: $Enums.DispenseStatus;
        notes: string | null;
        dispensedAt: Date;
        createdAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["dispenseRecord"]>;
    composites: {};
};
export type DispenseRecordGetPayload<S extends boolean | null | undefined | DispenseRecordDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload, S>;
export type DispenseRecordCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DispenseRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DispenseRecordCountAggregateInputType | true;
};
export interface DispenseRecordDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['DispenseRecord'];
        meta: {
            name: 'DispenseRecord';
        };
    };
    /**
     * Find zero or one DispenseRecord that matches the filter.
     * @param {DispenseRecordFindUniqueArgs} args - Arguments to find a DispenseRecord
     * @example
     * // Get one DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DispenseRecordFindUniqueArgs>(args: Prisma.SelectSubset<T, DispenseRecordFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one DispenseRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DispenseRecordFindUniqueOrThrowArgs} args - Arguments to find a DispenseRecord
     * @example
     * // Get one DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DispenseRecordFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DispenseRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first DispenseRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordFindFirstArgs} args - Arguments to find a DispenseRecord
     * @example
     * // Get one DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DispenseRecordFindFirstArgs>(args?: Prisma.SelectSubset<T, DispenseRecordFindFirstArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first DispenseRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordFindFirstOrThrowArgs} args - Arguments to find a DispenseRecord
     * @example
     * // Get one DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DispenseRecordFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DispenseRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more DispenseRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DispenseRecords
     * const dispenseRecords = await prisma.dispenseRecord.findMany()
     *
     * // Get first 10 DispenseRecords
     * const dispenseRecords = await prisma.dispenseRecord.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const dispenseRecordWithIdOnly = await prisma.dispenseRecord.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DispenseRecordFindManyArgs>(args?: Prisma.SelectSubset<T, DispenseRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a DispenseRecord.
     * @param {DispenseRecordCreateArgs} args - Arguments to create a DispenseRecord.
     * @example
     * // Create one DispenseRecord
     * const DispenseRecord = await prisma.dispenseRecord.create({
     *   data: {
     *     // ... data to create a DispenseRecord
     *   }
     * })
     *
     */
    create<T extends DispenseRecordCreateArgs>(args: Prisma.SelectSubset<T, DispenseRecordCreateArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many DispenseRecords.
     * @param {DispenseRecordCreateManyArgs} args - Arguments to create many DispenseRecords.
     * @example
     * // Create many DispenseRecords
     * const dispenseRecord = await prisma.dispenseRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DispenseRecordCreateManyArgs>(args?: Prisma.SelectSubset<T, DispenseRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a DispenseRecord.
     * @param {DispenseRecordDeleteArgs} args - Arguments to delete one DispenseRecord.
     * @example
     * // Delete one DispenseRecord
     * const DispenseRecord = await prisma.dispenseRecord.delete({
     *   where: {
     *     // ... filter to delete one DispenseRecord
     *   }
     * })
     *
     */
    delete<T extends DispenseRecordDeleteArgs>(args: Prisma.SelectSubset<T, DispenseRecordDeleteArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one DispenseRecord.
     * @param {DispenseRecordUpdateArgs} args - Arguments to update one DispenseRecord.
     * @example
     * // Update one DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DispenseRecordUpdateArgs>(args: Prisma.SelectSubset<T, DispenseRecordUpdateArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more DispenseRecords.
     * @param {DispenseRecordDeleteManyArgs} args - Arguments to filter DispenseRecords to delete.
     * @example
     * // Delete a few DispenseRecords
     * const { count } = await prisma.dispenseRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DispenseRecordDeleteManyArgs>(args?: Prisma.SelectSubset<T, DispenseRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more DispenseRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DispenseRecords
     * const dispenseRecord = await prisma.dispenseRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DispenseRecordUpdateManyArgs>(args: Prisma.SelectSubset<T, DispenseRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one DispenseRecord.
     * @param {DispenseRecordUpsertArgs} args - Arguments to update or create a DispenseRecord.
     * @example
     * // Update or create a DispenseRecord
     * const dispenseRecord = await prisma.dispenseRecord.upsert({
     *   create: {
     *     // ... data to create a DispenseRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DispenseRecord we want to update
     *   }
     * })
     */
    upsert<T extends DispenseRecordUpsertArgs>(args: Prisma.SelectSubset<T, DispenseRecordUpsertArgs<ExtArgs>>): Prisma.Prisma__DispenseRecordClient<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of DispenseRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordCountArgs} args - Arguments to filter DispenseRecords to count.
     * @example
     * // Count the number of DispenseRecords
     * const count = await prisma.dispenseRecord.count({
     *   where: {
     *     // ... the filter for the DispenseRecords we want to count
     *   }
     * })
    **/
    count<T extends DispenseRecordCountArgs>(args?: Prisma.Subset<T, DispenseRecordCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DispenseRecordCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a DispenseRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DispenseRecordAggregateArgs>(args: Prisma.Subset<T, DispenseRecordAggregateArgs>): Prisma.PrismaPromise<GetDispenseRecordAggregateType<T>>;
    /**
     * Group by DispenseRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DispenseRecordGroupByArgs} args - Group by arguments.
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
    groupBy<T extends DispenseRecordGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DispenseRecordGroupByArgs['orderBy'];
    } : {
        orderBy?: DispenseRecordGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DispenseRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDispenseRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the DispenseRecord model
     */
    readonly fields: DispenseRecordFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for DispenseRecord.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__DispenseRecordClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    prescription<T extends Prisma.PrescriptionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PrescriptionDefaultArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    dispensedBy<T extends Prisma.DispenseRecord$dispensedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DispenseRecord$dispensedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    items<T extends Prisma.DispenseRecord$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DispenseRecord$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the DispenseRecord model
 */
export interface DispenseRecordFieldRefs {
    readonly id: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly tenantId: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly prescriptionId: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly locationId: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly dispensedById: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly status: Prisma.FieldRef<"DispenseRecord", 'DispenseStatus'>;
    readonly notes: Prisma.FieldRef<"DispenseRecord", 'String'>;
    readonly dispensedAt: Prisma.FieldRef<"DispenseRecord", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"DispenseRecord", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"DispenseRecord", 'DateTime'>;
}
/**
 * DispenseRecord findUnique
 */
export type DispenseRecordFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter, which DispenseRecord to fetch.
     */
    where: Prisma.DispenseRecordWhereUniqueInput;
};
/**
 * DispenseRecord findUniqueOrThrow
 */
export type DispenseRecordFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter, which DispenseRecord to fetch.
     */
    where: Prisma.DispenseRecordWhereUniqueInput;
};
/**
 * DispenseRecord findFirst
 */
export type DispenseRecordFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter, which DispenseRecord to fetch.
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseRecords to fetch.
     */
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DispenseRecords.
     */
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseRecords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseRecords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseRecords.
     */
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * DispenseRecord findFirstOrThrow
 */
export type DispenseRecordFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter, which DispenseRecord to fetch.
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseRecords to fetch.
     */
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DispenseRecords.
     */
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseRecords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseRecords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseRecords.
     */
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * DispenseRecord findMany
 */
export type DispenseRecordFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter, which DispenseRecords to fetch.
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DispenseRecords to fetch.
     */
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing DispenseRecords.
     */
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DispenseRecords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DispenseRecords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DispenseRecords.
     */
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * DispenseRecord create
 */
export type DispenseRecordCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * The data needed to create a DispenseRecord.
     */
    data: Prisma.XOR<Prisma.DispenseRecordCreateInput, Prisma.DispenseRecordUncheckedCreateInput>;
};
/**
 * DispenseRecord createMany
 */
export type DispenseRecordCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many DispenseRecords.
     */
    data: Prisma.DispenseRecordCreateManyInput | Prisma.DispenseRecordCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * DispenseRecord update
 */
export type DispenseRecordUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * The data needed to update a DispenseRecord.
     */
    data: Prisma.XOR<Prisma.DispenseRecordUpdateInput, Prisma.DispenseRecordUncheckedUpdateInput>;
    /**
     * Choose, which DispenseRecord to update.
     */
    where: Prisma.DispenseRecordWhereUniqueInput;
};
/**
 * DispenseRecord updateMany
 */
export type DispenseRecordUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update DispenseRecords.
     */
    data: Prisma.XOR<Prisma.DispenseRecordUpdateManyMutationInput, Prisma.DispenseRecordUncheckedUpdateManyInput>;
    /**
     * Filter which DispenseRecords to update
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * Limit how many DispenseRecords to update.
     */
    limit?: number;
};
/**
 * DispenseRecord upsert
 */
export type DispenseRecordUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * The filter to search for the DispenseRecord to update in case it exists.
     */
    where: Prisma.DispenseRecordWhereUniqueInput;
    /**
     * In case the DispenseRecord found by the `where` argument doesn't exist, create a new DispenseRecord with this data.
     */
    create: Prisma.XOR<Prisma.DispenseRecordCreateInput, Prisma.DispenseRecordUncheckedCreateInput>;
    /**
     * In case the DispenseRecord was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.DispenseRecordUpdateInput, Prisma.DispenseRecordUncheckedUpdateInput>;
};
/**
 * DispenseRecord delete
 */
export type DispenseRecordDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    /**
     * Filter which DispenseRecord to delete.
     */
    where: Prisma.DispenseRecordWhereUniqueInput;
};
/**
 * DispenseRecord deleteMany
 */
export type DispenseRecordDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which DispenseRecords to delete
     */
    where?: Prisma.DispenseRecordWhereInput;
    /**
     * Limit how many DispenseRecords to delete.
     */
    limit?: number;
};
/**
 * DispenseRecord.dispensedBy
 */
export type DispenseRecord$dispensedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * DispenseRecord.items
 */
export type DispenseRecord$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * DispenseRecord without action
 */
export type DispenseRecordDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
};
//# sourceMappingURL=DispenseRecord.d.ts.map