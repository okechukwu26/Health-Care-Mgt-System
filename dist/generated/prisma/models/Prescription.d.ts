import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Prescription
 *
 */
export type PrescriptionModel = runtime.Types.Result.DefaultSelection<Prisma.$PrescriptionPayload>;
export type AggregatePrescription = {
    _count: PrescriptionCountAggregateOutputType | null;
    _min: PrescriptionMinAggregateOutputType | null;
    _max: PrescriptionMaxAggregateOutputType | null;
};
export type PrescriptionMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    prescribedById: string | null;
    notes: string | null;
    status: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PrescriptionMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    prescribedById: string | null;
    notes: string | null;
    status: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PrescriptionCountAggregateOutputType = {
    id: number;
    tenantId: number;
    encounterId: number;
    prescribedById: number;
    notes: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type PrescriptionMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    prescribedById?: true;
    notes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PrescriptionMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    prescribedById?: true;
    notes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PrescriptionCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    prescribedById?: true;
    notes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type PrescriptionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Prescription to aggregate.
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Prescriptions to fetch.
     */
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Prescriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Prescriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Prescriptions
    **/
    _count?: true | PrescriptionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PrescriptionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PrescriptionMaxAggregateInputType;
};
export type GetPrescriptionAggregateType<T extends PrescriptionAggregateArgs> = {
    [P in keyof T & keyof AggregatePrescription]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePrescription[P]> : Prisma.GetScalarType<T[P], AggregatePrescription[P]>;
};
export type PrescriptionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionWhereInput;
    orderBy?: Prisma.PrescriptionOrderByWithAggregationInput | Prisma.PrescriptionOrderByWithAggregationInput[];
    by: Prisma.PrescriptionScalarFieldEnum[] | Prisma.PrescriptionScalarFieldEnum;
    having?: Prisma.PrescriptionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PrescriptionCountAggregateInputType | true;
    _min?: PrescriptionMinAggregateInputType;
    _max?: PrescriptionMaxAggregateInputType;
};
export type PrescriptionGroupByOutputType = {
    id: string;
    tenantId: string;
    encounterId: string;
    prescribedById: string | null;
    notes: string | null;
    status: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: PrescriptionCountAggregateOutputType | null;
    _min: PrescriptionMinAggregateOutputType | null;
    _max: PrescriptionMaxAggregateOutputType | null;
};
export type GetPrescriptionGroupByPayload<T extends PrescriptionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PrescriptionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PrescriptionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PrescriptionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PrescriptionGroupByOutputType[P]>;
}>>;
export type PrescriptionWhereInput = {
    AND?: Prisma.PrescriptionWhereInput | Prisma.PrescriptionWhereInput[];
    OR?: Prisma.PrescriptionWhereInput[];
    NOT?: Prisma.PrescriptionWhereInput | Prisma.PrescriptionWhereInput[];
    id?: Prisma.StringFilter<"Prescription"> | string;
    tenantId?: Prisma.StringFilter<"Prescription"> | string;
    encounterId?: Prisma.StringFilter<"Prescription"> | string;
    prescribedById?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    notes?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    status?: Prisma.StringFilter<"Prescription"> | string;
    createdAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Prescription"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    prescribedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    items?: Prisma.PrescriptionItemListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
};
export type PrescriptionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    prescribedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    prescribedBy?: Prisma.UserOrderByWithRelationInput;
    items?: Prisma.PrescriptionItemOrderByRelationAggregateInput;
    dispenseRecords?: Prisma.DispenseRecordOrderByRelationAggregateInput;
    _relevance?: Prisma.PrescriptionOrderByRelevanceInput;
};
export type PrescriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PrescriptionWhereInput | Prisma.PrescriptionWhereInput[];
    OR?: Prisma.PrescriptionWhereInput[];
    NOT?: Prisma.PrescriptionWhereInput | Prisma.PrescriptionWhereInput[];
    tenantId?: Prisma.StringFilter<"Prescription"> | string;
    encounterId?: Prisma.StringFilter<"Prescription"> | string;
    prescribedById?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    notes?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    status?: Prisma.StringFilter<"Prescription"> | string;
    createdAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Prescription"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    prescribedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    items?: Prisma.PrescriptionItemListRelationFilter;
    dispenseRecords?: Prisma.DispenseRecordListRelationFilter;
}, "id">;
export type PrescriptionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    prescribedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PrescriptionCountOrderByAggregateInput;
    _max?: Prisma.PrescriptionMaxOrderByAggregateInput;
    _min?: Prisma.PrescriptionMinOrderByAggregateInput;
};
export type PrescriptionScalarWhereWithAggregatesInput = {
    AND?: Prisma.PrescriptionScalarWhereWithAggregatesInput | Prisma.PrescriptionScalarWhereWithAggregatesInput[];
    OR?: Prisma.PrescriptionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PrescriptionScalarWhereWithAggregatesInput | Prisma.PrescriptionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Prescription"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Prescription"> | string;
    encounterId?: Prisma.StringWithAggregatesFilter<"Prescription"> | string;
    prescribedById?: Prisma.StringNullableWithAggregatesFilter<"Prescription"> | string | null;
    notes?: Prisma.StringNullableWithAggregatesFilter<"Prescription"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"Prescription"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Prescription"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Prescription"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Prescription"> | Date | string | null;
};
export type PrescriptionCreateInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutPrescriptionsInput;
    prescribedBy?: Prisma.UserCreateNestedOneWithoutPrescriptionsWrittenInput;
    items?: Prisma.PrescriptionItemCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput;
    prescribedBy?: Prisma.UserUpdateOneWithoutPrescriptionsWrittenNestedInput;
    items?: Prisma.PrescriptionItemUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionCreateManyInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionListRelationFilter = {
    every?: Prisma.PrescriptionWhereInput;
    some?: Prisma.PrescriptionWhereInput;
    none?: Prisma.PrescriptionWhereInput;
};
export type PrescriptionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PrescriptionOrderByRelevanceInput = {
    fields: Prisma.PrescriptionOrderByRelevanceFieldEnum | Prisma.PrescriptionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PrescriptionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    prescribedById?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    prescribedById?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    prescribedById?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PrescriptionScalarRelationFilter = {
    is?: Prisma.PrescriptionWhereInput;
    isNot?: Prisma.PrescriptionWhereInput;
};
export type PrescriptionCreateNestedManyWithoutPrescribedByInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput> | Prisma.PrescriptionCreateWithoutPrescribedByInput[] | Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput | Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput[];
    createMany?: Prisma.PrescriptionCreateManyPrescribedByInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput> | Prisma.PrescriptionCreateWithoutPrescribedByInput[] | Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput | Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput[];
    createMany?: Prisma.PrescriptionCreateManyPrescribedByInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUpdateManyWithoutPrescribedByNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput> | Prisma.PrescriptionCreateWithoutPrescribedByInput[] | Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput | Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutPrescribedByInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutPrescribedByInput[];
    createMany?: Prisma.PrescriptionCreateManyPrescribedByInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutPrescribedByInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutPrescribedByInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutPrescribedByInput | Prisma.PrescriptionUpdateManyWithWhereWithoutPrescribedByInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput> | Prisma.PrescriptionCreateWithoutPrescribedByInput[] | Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput | Prisma.PrescriptionCreateOrConnectWithoutPrescribedByInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutPrescribedByInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutPrescribedByInput[];
    createMany?: Prisma.PrescriptionCreateManyPrescribedByInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutPrescribedByInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutPrescribedByInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutPrescribedByInput | Prisma.PrescriptionUpdateManyWithWhereWithoutPrescribedByInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput> | Prisma.PrescriptionCreateWithoutEncounterInput[] | Prisma.PrescriptionUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutEncounterInput | Prisma.PrescriptionCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.PrescriptionCreateManyEncounterInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUncheckedCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput> | Prisma.PrescriptionCreateWithoutEncounterInput[] | Prisma.PrescriptionUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutEncounterInput | Prisma.PrescriptionCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.PrescriptionCreateManyEncounterInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput> | Prisma.PrescriptionCreateWithoutEncounterInput[] | Prisma.PrescriptionUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutEncounterInput | Prisma.PrescriptionCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutEncounterInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.PrescriptionCreateManyEncounterInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutEncounterInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutEncounterInput | Prisma.PrescriptionUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput> | Prisma.PrescriptionCreateWithoutEncounterInput[] | Prisma.PrescriptionUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutEncounterInput | Prisma.PrescriptionCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutEncounterInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.PrescriptionCreateManyEncounterInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutEncounterInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutEncounterInput | Prisma.PrescriptionUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionCreateNestedOneWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutItemsInput, Prisma.PrescriptionUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutItemsInput;
    connect?: Prisma.PrescriptionWhereUniqueInput;
};
export type PrescriptionUpdateOneRequiredWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutItemsInput, Prisma.PrescriptionUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutItemsInput;
    upsert?: Prisma.PrescriptionUpsertWithoutItemsInput;
    connect?: Prisma.PrescriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PrescriptionUpdateToOneWithWhereWithoutItemsInput, Prisma.PrescriptionUpdateWithoutItemsInput>, Prisma.PrescriptionUncheckedUpdateWithoutItemsInput>;
};
export type PrescriptionCreateNestedOneWithoutDispenseRecordsInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutDispenseRecordsInput;
    connect?: Prisma.PrescriptionWhereUniqueInput;
};
export type PrescriptionUpdateOneRequiredWithoutDispenseRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedCreateWithoutDispenseRecordsInput>;
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutDispenseRecordsInput;
    upsert?: Prisma.PrescriptionUpsertWithoutDispenseRecordsInput;
    connect?: Prisma.PrescriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PrescriptionUpdateToOneWithWhereWithoutDispenseRecordsInput, Prisma.PrescriptionUpdateWithoutDispenseRecordsInput>, Prisma.PrescriptionUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type PrescriptionCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionCreateWithoutTenantInput[] | Prisma.PrescriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutTenantInput | Prisma.PrescriptionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PrescriptionCreateManyTenantInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionCreateWithoutTenantInput[] | Prisma.PrescriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutTenantInput | Prisma.PrescriptionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PrescriptionCreateManyTenantInputEnvelope;
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
};
export type PrescriptionUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionCreateWithoutTenantInput[] | Prisma.PrescriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutTenantInput | Prisma.PrescriptionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PrescriptionCreateManyTenantInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutTenantInput | Prisma.PrescriptionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput> | Prisma.PrescriptionCreateWithoutTenantInput[] | Prisma.PrescriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PrescriptionCreateOrConnectWithoutTenantInput | Prisma.PrescriptionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PrescriptionUpsertWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PrescriptionCreateManyTenantInputEnvelope;
    set?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    disconnect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    delete?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    connect?: Prisma.PrescriptionWhereUniqueInput | Prisma.PrescriptionWhereUniqueInput[];
    update?: Prisma.PrescriptionUpdateWithWhereUniqueWithoutTenantInput | Prisma.PrescriptionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PrescriptionUpdateManyWithWhereWithoutTenantInput | Prisma.PrescriptionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
};
export type PrescriptionCreateWithoutPrescribedByInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutPrescriptionsInput;
    items?: Prisma.PrescriptionItemCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateWithoutPrescribedByInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionCreateOrConnectWithoutPrescribedByInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput>;
};
export type PrescriptionCreateManyPrescribedByInputEnvelope = {
    data: Prisma.PrescriptionCreateManyPrescribedByInput | Prisma.PrescriptionCreateManyPrescribedByInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionUpsertWithWhereUniqueWithoutPrescribedByInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionUpdateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedUpdateWithoutPrescribedByInput>;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedCreateWithoutPrescribedByInput>;
};
export type PrescriptionUpdateWithWhereUniqueWithoutPrescribedByInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateWithoutPrescribedByInput, Prisma.PrescriptionUncheckedUpdateWithoutPrescribedByInput>;
};
export type PrescriptionUpdateManyWithWhereWithoutPrescribedByInput = {
    where: Prisma.PrescriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateManyMutationInput, Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByInput>;
};
export type PrescriptionScalarWhereInput = {
    AND?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
    OR?: Prisma.PrescriptionScalarWhereInput[];
    NOT?: Prisma.PrescriptionScalarWhereInput | Prisma.PrescriptionScalarWhereInput[];
    id?: Prisma.StringFilter<"Prescription"> | string;
    tenantId?: Prisma.StringFilter<"Prescription"> | string;
    encounterId?: Prisma.StringFilter<"Prescription"> | string;
    prescribedById?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    notes?: Prisma.StringNullableFilter<"Prescription"> | string | null;
    status?: Prisma.StringFilter<"Prescription"> | string;
    createdAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Prescription"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Prescription"> | Date | string | null;
};
export type PrescriptionCreateWithoutEncounterInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionsInput;
    prescribedBy?: Prisma.UserCreateNestedOneWithoutPrescriptionsWrittenInput;
    items?: Prisma.PrescriptionItemCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionCreateOrConnectWithoutEncounterInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput>;
};
export type PrescriptionCreateManyEncounterInputEnvelope = {
    data: Prisma.PrescriptionCreateManyEncounterInput | Prisma.PrescriptionCreateManyEncounterInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionUpsertWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionUpdateWithoutEncounterInput, Prisma.PrescriptionUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutEncounterInput, Prisma.PrescriptionUncheckedCreateWithoutEncounterInput>;
};
export type PrescriptionUpdateWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateWithoutEncounterInput, Prisma.PrescriptionUncheckedUpdateWithoutEncounterInput>;
};
export type PrescriptionUpdateManyWithWhereWithoutEncounterInput = {
    where: Prisma.PrescriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateManyMutationInput, Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterInput>;
};
export type PrescriptionCreateWithoutItemsInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutPrescriptionsInput;
    prescribedBy?: Prisma.UserCreateNestedOneWithoutPrescriptionsWrittenInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateWithoutItemsInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionCreateOrConnectWithoutItemsInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutItemsInput, Prisma.PrescriptionUncheckedCreateWithoutItemsInput>;
};
export type PrescriptionUpsertWithoutItemsInput = {
    update: Prisma.XOR<Prisma.PrescriptionUpdateWithoutItemsInput, Prisma.PrescriptionUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutItemsInput, Prisma.PrescriptionUncheckedCreateWithoutItemsInput>;
    where?: Prisma.PrescriptionWhereInput;
};
export type PrescriptionUpdateToOneWithWhereWithoutItemsInput = {
    where?: Prisma.PrescriptionWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateWithoutItemsInput, Prisma.PrescriptionUncheckedUpdateWithoutItemsInput>;
};
export type PrescriptionUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput;
    prescribedBy?: Prisma.UserUpdateOneWithoutPrescriptionsWrittenNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionCreateWithoutDispenseRecordsInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPrescriptionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutPrescriptionsInput;
    prescribedBy?: Prisma.UserCreateNestedOneWithoutPrescriptionsWrittenInput;
    items?: Prisma.PrescriptionItemCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateWithoutDispenseRecordsInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionCreateOrConnectWithoutDispenseRecordsInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedCreateWithoutDispenseRecordsInput>;
};
export type PrescriptionUpsertWithoutDispenseRecordsInput = {
    update: Prisma.XOR<Prisma.PrescriptionUpdateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedUpdateWithoutDispenseRecordsInput>;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedCreateWithoutDispenseRecordsInput>;
    where?: Prisma.PrescriptionWhereInput;
};
export type PrescriptionUpdateToOneWithWhereWithoutDispenseRecordsInput = {
    where?: Prisma.PrescriptionWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateWithoutDispenseRecordsInput, Prisma.PrescriptionUncheckedUpdateWithoutDispenseRecordsInput>;
};
export type PrescriptionUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput;
    prescribedBy?: Prisma.UserUpdateOneWithoutPrescriptionsWrittenNestedInput;
    items?: Prisma.PrescriptionItemUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateWithoutDispenseRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionCreateWithoutTenantInput = {
    id?: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter: Prisma.EncounterCreateNestedOneWithoutPrescriptionsInput;
    prescribedBy?: Prisma.UserCreateNestedOneWithoutPrescriptionsWrittenInput;
    items?: Prisma.PrescriptionItemCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionUncheckedCreateWithoutTenantInput = {
    id?: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedCreateNestedManyWithoutPrescriptionInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutPrescriptionInput;
};
export type PrescriptionCreateOrConnectWithoutTenantInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput>;
};
export type PrescriptionCreateManyTenantInputEnvelope = {
    data: Prisma.PrescriptionCreateManyTenantInput | Prisma.PrescriptionCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type PrescriptionUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.PrescriptionUpdateWithoutTenantInput, Prisma.PrescriptionUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.PrescriptionCreateWithoutTenantInput, Prisma.PrescriptionUncheckedCreateWithoutTenantInput>;
};
export type PrescriptionUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PrescriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateWithoutTenantInput, Prisma.PrescriptionUncheckedUpdateWithoutTenantInput>;
};
export type PrescriptionUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.PrescriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.PrescriptionUpdateManyMutationInput, Prisma.PrescriptionUncheckedUpdateManyWithoutTenantInput>;
};
export type PrescriptionCreateManyPrescribedByInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionUpdateWithoutPrescribedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput;
    items?: Prisma.PrescriptionItemUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateWithoutPrescribedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateManyWithoutPrescribedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionCreateManyEncounterInput = {
    id?: string;
    tenantId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPrescriptionsNestedInput;
    prescribedBy?: Prisma.UserUpdateOneWithoutPrescriptionsWrittenNestedInput;
    items?: Prisma.PrescriptionItemUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateManyWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PrescriptionCreateManyTenantInput = {
    id?: string;
    encounterId: string;
    prescribedById?: string | null;
    notes?: string | null;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PrescriptionUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput;
    prescribedBy?: Prisma.UserUpdateOneWithoutPrescriptionsWrittenNestedInput;
    items?: Prisma.PrescriptionItemUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    items?: Prisma.PrescriptionItemUncheckedUpdateManyWithoutPrescriptionNestedInput;
    dispenseRecords?: Prisma.DispenseRecordUncheckedUpdateManyWithoutPrescriptionNestedInput;
};
export type PrescriptionUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    prescribedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type PrescriptionCountOutputType
 */
export type PrescriptionCountOutputType = {
    items: number;
    dispenseRecords: number;
};
export type PrescriptionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | PrescriptionCountOutputTypeCountItemsArgs;
    dispenseRecords?: boolean | PrescriptionCountOutputTypeCountDispenseRecordsArgs;
};
/**
 * PrescriptionCountOutputType without action
 */
export type PrescriptionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrescriptionCountOutputType
     */
    select?: Prisma.PrescriptionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PrescriptionCountOutputType without action
 */
export type PrescriptionCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionItemWhereInput;
};
/**
 * PrescriptionCountOutputType without action
 */
export type PrescriptionCountOutputTypeCountDispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseRecordWhereInput;
};
export type PrescriptionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    prescribedById?: boolean;
    notes?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    prescribedBy?: boolean | Prisma.Prescription$prescribedByArgs<ExtArgs>;
    items?: boolean | Prisma.Prescription$itemsArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Prescription$dispenseRecordsArgs<ExtArgs>;
    _count?: boolean | Prisma.PrescriptionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["prescription"]>;
export type PrescriptionSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    prescribedById?: boolean;
    notes?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type PrescriptionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "encounterId" | "prescribedById" | "notes" | "status" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["prescription"]>;
export type PrescriptionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    prescribedBy?: boolean | Prisma.Prescription$prescribedByArgs<ExtArgs>;
    items?: boolean | Prisma.Prescription$itemsArgs<ExtArgs>;
    dispenseRecords?: boolean | Prisma.Prescription$dispenseRecordsArgs<ExtArgs>;
    _count?: boolean | Prisma.PrescriptionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $PrescriptionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Prescription";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        encounter: Prisma.$EncounterPayload<ExtArgs>;
        prescribedBy: Prisma.$UserPayload<ExtArgs> | null;
        items: Prisma.$PrescriptionItemPayload<ExtArgs>[];
        dispenseRecords: Prisma.$DispenseRecordPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        encounterId: string;
        prescribedById: string | null;
        notes: string | null;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["prescription"]>;
    composites: {};
};
export type PrescriptionGetPayload<S extends boolean | null | undefined | PrescriptionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload, S>;
export type PrescriptionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PrescriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PrescriptionCountAggregateInputType | true;
};
export interface PrescriptionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Prescription'];
        meta: {
            name: 'Prescription';
        };
    };
    /**
     * Find zero or one Prescription that matches the filter.
     * @param {PrescriptionFindUniqueArgs} args - Arguments to find a Prescription
     * @example
     * // Get one Prescription
     * const prescription = await prisma.prescription.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PrescriptionFindUniqueArgs>(args: Prisma.SelectSubset<T, PrescriptionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Prescription that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PrescriptionFindUniqueOrThrowArgs} args - Arguments to find a Prescription
     * @example
     * // Get one Prescription
     * const prescription = await prisma.prescription.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PrescriptionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PrescriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Prescription that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionFindFirstArgs} args - Arguments to find a Prescription
     * @example
     * // Get one Prescription
     * const prescription = await prisma.prescription.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PrescriptionFindFirstArgs>(args?: Prisma.SelectSubset<T, PrescriptionFindFirstArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Prescription that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionFindFirstOrThrowArgs} args - Arguments to find a Prescription
     * @example
     * // Get one Prescription
     * const prescription = await prisma.prescription.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PrescriptionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PrescriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Prescriptions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Prescriptions
     * const prescriptions = await prisma.prescription.findMany()
     *
     * // Get first 10 Prescriptions
     * const prescriptions = await prisma.prescription.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const prescriptionWithIdOnly = await prisma.prescription.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PrescriptionFindManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Prescription.
     * @param {PrescriptionCreateArgs} args - Arguments to create a Prescription.
     * @example
     * // Create one Prescription
     * const Prescription = await prisma.prescription.create({
     *   data: {
     *     // ... data to create a Prescription
     *   }
     * })
     *
     */
    create<T extends PrescriptionCreateArgs>(args: Prisma.SelectSubset<T, PrescriptionCreateArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Prescriptions.
     * @param {PrescriptionCreateManyArgs} args - Arguments to create many Prescriptions.
     * @example
     * // Create many Prescriptions
     * const prescription = await prisma.prescription.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PrescriptionCreateManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Prescription.
     * @param {PrescriptionDeleteArgs} args - Arguments to delete one Prescription.
     * @example
     * // Delete one Prescription
     * const Prescription = await prisma.prescription.delete({
     *   where: {
     *     // ... filter to delete one Prescription
     *   }
     * })
     *
     */
    delete<T extends PrescriptionDeleteArgs>(args: Prisma.SelectSubset<T, PrescriptionDeleteArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Prescription.
     * @param {PrescriptionUpdateArgs} args - Arguments to update one Prescription.
     * @example
     * // Update one Prescription
     * const prescription = await prisma.prescription.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PrescriptionUpdateArgs>(args: Prisma.SelectSubset<T, PrescriptionUpdateArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Prescriptions.
     * @param {PrescriptionDeleteManyArgs} args - Arguments to filter Prescriptions to delete.
     * @example
     * // Delete a few Prescriptions
     * const { count } = await prisma.prescription.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PrescriptionDeleteManyArgs>(args?: Prisma.SelectSubset<T, PrescriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Prescriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Prescriptions
     * const prescription = await prisma.prescription.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PrescriptionUpdateManyArgs>(args: Prisma.SelectSubset<T, PrescriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Prescription.
     * @param {PrescriptionUpsertArgs} args - Arguments to update or create a Prescription.
     * @example
     * // Update or create a Prescription
     * const prescription = await prisma.prescription.upsert({
     *   create: {
     *     // ... data to create a Prescription
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Prescription we want to update
     *   }
     * })
     */
    upsert<T extends PrescriptionUpsertArgs>(args: Prisma.SelectSubset<T, PrescriptionUpsertArgs<ExtArgs>>): Prisma.Prisma__PrescriptionClient<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Prescriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionCountArgs} args - Arguments to filter Prescriptions to count.
     * @example
     * // Count the number of Prescriptions
     * const count = await prisma.prescription.count({
     *   where: {
     *     // ... the filter for the Prescriptions we want to count
     *   }
     * })
    **/
    count<T extends PrescriptionCountArgs>(args?: Prisma.Subset<T, PrescriptionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PrescriptionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Prescription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PrescriptionAggregateArgs>(args: Prisma.Subset<T, PrescriptionAggregateArgs>): Prisma.PrismaPromise<GetPrescriptionAggregateType<T>>;
    /**
     * Group by Prescription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrescriptionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PrescriptionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PrescriptionGroupByArgs['orderBy'];
    } : {
        orderBy?: PrescriptionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PrescriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrescriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Prescription model
     */
    readonly fields: PrescriptionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Prescription.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PrescriptionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    encounter<T extends Prisma.EncounterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EncounterDefaultArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    prescribedBy<T extends Prisma.Prescription$prescribedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Prescription$prescribedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    items<T extends Prisma.Prescription$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Prescription$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseRecords<T extends Prisma.Prescription$dispenseRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Prescription$dispenseRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Prescription model
 */
export interface PrescriptionFieldRefs {
    readonly id: Prisma.FieldRef<"Prescription", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Prescription", 'String'>;
    readonly encounterId: Prisma.FieldRef<"Prescription", 'String'>;
    readonly prescribedById: Prisma.FieldRef<"Prescription", 'String'>;
    readonly notes: Prisma.FieldRef<"Prescription", 'String'>;
    readonly status: Prisma.FieldRef<"Prescription", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Prescription", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Prescription", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Prescription", 'DateTime'>;
}
/**
 * Prescription findUnique
 */
export type PrescriptionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter, which Prescription to fetch.
     */
    where: Prisma.PrescriptionWhereUniqueInput;
};
/**
 * Prescription findUniqueOrThrow
 */
export type PrescriptionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter, which Prescription to fetch.
     */
    where: Prisma.PrescriptionWhereUniqueInput;
};
/**
 * Prescription findFirst
 */
export type PrescriptionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter, which Prescription to fetch.
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Prescriptions to fetch.
     */
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Prescriptions.
     */
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Prescriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Prescriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Prescriptions.
     */
    distinct?: Prisma.PrescriptionScalarFieldEnum | Prisma.PrescriptionScalarFieldEnum[];
};
/**
 * Prescription findFirstOrThrow
 */
export type PrescriptionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter, which Prescription to fetch.
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Prescriptions to fetch.
     */
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Prescriptions.
     */
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Prescriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Prescriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Prescriptions.
     */
    distinct?: Prisma.PrescriptionScalarFieldEnum | Prisma.PrescriptionScalarFieldEnum[];
};
/**
 * Prescription findMany
 */
export type PrescriptionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter, which Prescriptions to fetch.
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Prescriptions to fetch.
     */
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Prescriptions.
     */
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Prescriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Prescriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Prescriptions.
     */
    distinct?: Prisma.PrescriptionScalarFieldEnum | Prisma.PrescriptionScalarFieldEnum[];
};
/**
 * Prescription create
 */
export type PrescriptionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * The data needed to create a Prescription.
     */
    data: Prisma.XOR<Prisma.PrescriptionCreateInput, Prisma.PrescriptionUncheckedCreateInput>;
};
/**
 * Prescription createMany
 */
export type PrescriptionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Prescriptions.
     */
    data: Prisma.PrescriptionCreateManyInput | Prisma.PrescriptionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Prescription update
 */
export type PrescriptionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * The data needed to update a Prescription.
     */
    data: Prisma.XOR<Prisma.PrescriptionUpdateInput, Prisma.PrescriptionUncheckedUpdateInput>;
    /**
     * Choose, which Prescription to update.
     */
    where: Prisma.PrescriptionWhereUniqueInput;
};
/**
 * Prescription updateMany
 */
export type PrescriptionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Prescriptions.
     */
    data: Prisma.XOR<Prisma.PrescriptionUpdateManyMutationInput, Prisma.PrescriptionUncheckedUpdateManyInput>;
    /**
     * Filter which Prescriptions to update
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * Limit how many Prescriptions to update.
     */
    limit?: number;
};
/**
 * Prescription upsert
 */
export type PrescriptionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * The filter to search for the Prescription to update in case it exists.
     */
    where: Prisma.PrescriptionWhereUniqueInput;
    /**
     * In case the Prescription found by the `where` argument doesn't exist, create a new Prescription with this data.
     */
    create: Prisma.XOR<Prisma.PrescriptionCreateInput, Prisma.PrescriptionUncheckedCreateInput>;
    /**
     * In case the Prescription was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PrescriptionUpdateInput, Prisma.PrescriptionUncheckedUpdateInput>;
};
/**
 * Prescription delete
 */
export type PrescriptionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    /**
     * Filter which Prescription to delete.
     */
    where: Prisma.PrescriptionWhereUniqueInput;
};
/**
 * Prescription deleteMany
 */
export type PrescriptionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Prescriptions to delete
     */
    where?: Prisma.PrescriptionWhereInput;
    /**
     * Limit how many Prescriptions to delete.
     */
    limit?: number;
};
/**
 * Prescription.prescribedBy
 */
export type Prescription$prescribedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Prescription.items
 */
export type Prescription$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.PrescriptionItemWhereInput;
    orderBy?: Prisma.PrescriptionItemOrderByWithRelationInput | Prisma.PrescriptionItemOrderByWithRelationInput[];
    cursor?: Prisma.PrescriptionItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrescriptionItemScalarFieldEnum | Prisma.PrescriptionItemScalarFieldEnum[];
};
/**
 * Prescription.dispenseRecords
 */
export type Prescription$dispenseRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.DispenseRecordWhereInput;
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * Prescription without action
 */
export type PrescriptionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
};
//# sourceMappingURL=Prescription.d.ts.map