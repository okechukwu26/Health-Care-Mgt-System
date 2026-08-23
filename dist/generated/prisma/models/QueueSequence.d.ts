import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model QueueSequence
 *
 */
export type QueueSequenceModel = runtime.Types.Result.DefaultSelection<Prisma.$QueueSequencePayload>;
export type AggregateQueueSequence = {
    _count: QueueSequenceCountAggregateOutputType | null;
    _avg: QueueSequenceAvgAggregateOutputType | null;
    _sum: QueueSequenceSumAggregateOutputType | null;
    _min: QueueSequenceMinAggregateOutputType | null;
    _max: QueueSequenceMaxAggregateOutputType | null;
};
export type QueueSequenceAvgAggregateOutputType = {
    lastValue: number | null;
};
export type QueueSequenceSumAggregateOutputType = {
    lastValue: number | null;
};
export type QueueSequenceMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    queueDate: Date | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type QueueSequenceMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    queueDate: Date | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type QueueSequenceCountAggregateOutputType = {
    id: number;
    tenantId: number;
    locationId: number;
    queueDate: number;
    lastValue: number;
    updatedAt: number;
    _all: number;
};
export type QueueSequenceAvgAggregateInputType = {
    lastValue?: true;
};
export type QueueSequenceSumAggregateInputType = {
    lastValue?: true;
};
export type QueueSequenceMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    queueDate?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type QueueSequenceMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    queueDate?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type QueueSequenceCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    queueDate?: true;
    lastValue?: true;
    updatedAt?: true;
    _all?: true;
};
export type QueueSequenceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which QueueSequence to aggregate.
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QueueSequences to fetch.
     */
    orderBy?: Prisma.QueueSequenceOrderByWithRelationInput | Prisma.QueueSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.QueueSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QueueSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QueueSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned QueueSequences
    **/
    _count?: true | QueueSequenceCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: QueueSequenceAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: QueueSequenceSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: QueueSequenceMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: QueueSequenceMaxAggregateInputType;
};
export type GetQueueSequenceAggregateType<T extends QueueSequenceAggregateArgs> = {
    [P in keyof T & keyof AggregateQueueSequence]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQueueSequence[P]> : Prisma.GetScalarType<T[P], AggregateQueueSequence[P]>;
};
export type QueueSequenceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueSequenceWhereInput;
    orderBy?: Prisma.QueueSequenceOrderByWithAggregationInput | Prisma.QueueSequenceOrderByWithAggregationInput[];
    by: Prisma.QueueSequenceScalarFieldEnum[] | Prisma.QueueSequenceScalarFieldEnum;
    having?: Prisma.QueueSequenceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QueueSequenceCountAggregateInputType | true;
    _avg?: QueueSequenceAvgAggregateInputType;
    _sum?: QueueSequenceSumAggregateInputType;
    _min?: QueueSequenceMinAggregateInputType;
    _max?: QueueSequenceMaxAggregateInputType;
};
export type QueueSequenceGroupByOutputType = {
    id: string;
    tenantId: string;
    locationId: string;
    queueDate: Date;
    lastValue: number;
    updatedAt: Date;
    _count: QueueSequenceCountAggregateOutputType | null;
    _avg: QueueSequenceAvgAggregateOutputType | null;
    _sum: QueueSequenceSumAggregateOutputType | null;
    _min: QueueSequenceMinAggregateOutputType | null;
    _max: QueueSequenceMaxAggregateOutputType | null;
};
export type GetQueueSequenceGroupByPayload<T extends QueueSequenceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QueueSequenceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QueueSequenceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QueueSequenceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QueueSequenceGroupByOutputType[P]>;
}>>;
export type QueueSequenceWhereInput = {
    AND?: Prisma.QueueSequenceWhereInput | Prisma.QueueSequenceWhereInput[];
    OR?: Prisma.QueueSequenceWhereInput[];
    NOT?: Prisma.QueueSequenceWhereInput | Prisma.QueueSequenceWhereInput[];
    id?: Prisma.StringFilter<"QueueSequence"> | string;
    tenantId?: Prisma.StringFilter<"QueueSequence"> | string;
    locationId?: Prisma.StringFilter<"QueueSequence"> | string;
    queueDate?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
    lastValue?: Prisma.IntFilter<"QueueSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
};
export type QueueSequenceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    _relevance?: Prisma.QueueSequenceOrderByRelevanceInput;
};
export type QueueSequenceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_locationId_queueDate?: Prisma.QueueSequenceTenantIdLocationIdQueueDateCompoundUniqueInput;
    AND?: Prisma.QueueSequenceWhereInput | Prisma.QueueSequenceWhereInput[];
    OR?: Prisma.QueueSequenceWhereInput[];
    NOT?: Prisma.QueueSequenceWhereInput | Prisma.QueueSequenceWhereInput[];
    tenantId?: Prisma.StringFilter<"QueueSequence"> | string;
    locationId?: Prisma.StringFilter<"QueueSequence"> | string;
    queueDate?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
    lastValue?: Prisma.IntFilter<"QueueSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
}, "id" | "tenantId_locationId_queueDate">;
export type QueueSequenceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.QueueSequenceCountOrderByAggregateInput;
    _avg?: Prisma.QueueSequenceAvgOrderByAggregateInput;
    _max?: Prisma.QueueSequenceMaxOrderByAggregateInput;
    _min?: Prisma.QueueSequenceMinOrderByAggregateInput;
    _sum?: Prisma.QueueSequenceSumOrderByAggregateInput;
};
export type QueueSequenceScalarWhereWithAggregatesInput = {
    AND?: Prisma.QueueSequenceScalarWhereWithAggregatesInput | Prisma.QueueSequenceScalarWhereWithAggregatesInput[];
    OR?: Prisma.QueueSequenceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QueueSequenceScalarWhereWithAggregatesInput | Prisma.QueueSequenceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"QueueSequence"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"QueueSequence"> | string;
    locationId?: Prisma.StringWithAggregatesFilter<"QueueSequence"> | string;
    queueDate?: Prisma.DateTimeWithAggregatesFilter<"QueueSequence"> | Date | string;
    lastValue?: Prisma.IntWithAggregatesFilter<"QueueSequence"> | number;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"QueueSequence"> | Date | string;
};
export type QueueSequenceCreateInput = {
    id?: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutQueueSequenceInput;
    location: Prisma.LocationCreateNestedOneWithoutQueueSequenceInput;
};
export type QueueSequenceUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutQueueSequenceNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutQueueSequenceNestedInput;
};
export type QueueSequenceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceCreateManyInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceOrderByRelevanceInput = {
    fields: Prisma.QueueSequenceOrderByRelevanceFieldEnum | Prisma.QueueSequenceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type QueueSequenceTenantIdLocationIdQueueDateCompoundUniqueInput = {
    tenantId: string;
    locationId: string;
    queueDate: Date | string;
};
export type QueueSequenceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type QueueSequenceAvgOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type QueueSequenceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type QueueSequenceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type QueueSequenceSumOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type QueueSequenceListRelationFilter = {
    every?: Prisma.QueueSequenceWhereInput;
    some?: Prisma.QueueSequenceWhereInput;
    none?: Prisma.QueueSequenceWhereInput;
};
export type QueueSequenceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QueueSequenceCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput> | Prisma.QueueSequenceCreateWithoutLocationInput[] | Prisma.QueueSequenceUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutLocationInput | Prisma.QueueSequenceCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.QueueSequenceCreateManyLocationInputEnvelope;
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
};
export type QueueSequenceUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput> | Prisma.QueueSequenceCreateWithoutLocationInput[] | Prisma.QueueSequenceUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutLocationInput | Prisma.QueueSequenceCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.QueueSequenceCreateManyLocationInputEnvelope;
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
};
export type QueueSequenceUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput> | Prisma.QueueSequenceCreateWithoutLocationInput[] | Prisma.QueueSequenceUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutLocationInput | Prisma.QueueSequenceCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.QueueSequenceUpsertWithWhereUniqueWithoutLocationInput | Prisma.QueueSequenceUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.QueueSequenceCreateManyLocationInputEnvelope;
    set?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    disconnect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    delete?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    update?: Prisma.QueueSequenceUpdateWithWhereUniqueWithoutLocationInput | Prisma.QueueSequenceUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.QueueSequenceUpdateManyWithWhereWithoutLocationInput | Prisma.QueueSequenceUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
};
export type QueueSequenceUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput> | Prisma.QueueSequenceCreateWithoutLocationInput[] | Prisma.QueueSequenceUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutLocationInput | Prisma.QueueSequenceCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.QueueSequenceUpsertWithWhereUniqueWithoutLocationInput | Prisma.QueueSequenceUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.QueueSequenceCreateManyLocationInputEnvelope;
    set?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    disconnect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    delete?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    update?: Prisma.QueueSequenceUpdateWithWhereUniqueWithoutLocationInput | Prisma.QueueSequenceUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.QueueSequenceUpdateManyWithWhereWithoutLocationInput | Prisma.QueueSequenceUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
};
export type QueueSequenceCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput> | Prisma.QueueSequenceCreateWithoutTenantInput[] | Prisma.QueueSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutTenantInput | Prisma.QueueSequenceCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.QueueSequenceCreateManyTenantInputEnvelope;
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
};
export type QueueSequenceUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput> | Prisma.QueueSequenceCreateWithoutTenantInput[] | Prisma.QueueSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutTenantInput | Prisma.QueueSequenceCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.QueueSequenceCreateManyTenantInputEnvelope;
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
};
export type QueueSequenceUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput> | Prisma.QueueSequenceCreateWithoutTenantInput[] | Prisma.QueueSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutTenantInput | Prisma.QueueSequenceCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.QueueSequenceUpsertWithWhereUniqueWithoutTenantInput | Prisma.QueueSequenceUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.QueueSequenceCreateManyTenantInputEnvelope;
    set?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    disconnect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    delete?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    update?: Prisma.QueueSequenceUpdateWithWhereUniqueWithoutTenantInput | Prisma.QueueSequenceUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.QueueSequenceUpdateManyWithWhereWithoutTenantInput | Prisma.QueueSequenceUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
};
export type QueueSequenceUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput> | Prisma.QueueSequenceCreateWithoutTenantInput[] | Prisma.QueueSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.QueueSequenceCreateOrConnectWithoutTenantInput | Prisma.QueueSequenceCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.QueueSequenceUpsertWithWhereUniqueWithoutTenantInput | Prisma.QueueSequenceUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.QueueSequenceCreateManyTenantInputEnvelope;
    set?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    disconnect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    delete?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    connect?: Prisma.QueueSequenceWhereUniqueInput | Prisma.QueueSequenceWhereUniqueInput[];
    update?: Prisma.QueueSequenceUpdateWithWhereUniqueWithoutTenantInput | Prisma.QueueSequenceUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.QueueSequenceUpdateManyWithWhereWithoutTenantInput | Prisma.QueueSequenceUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
};
export type QueueSequenceCreateWithoutLocationInput = {
    id?: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutQueueSequenceInput;
};
export type QueueSequenceUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceCreateOrConnectWithoutLocationInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput>;
};
export type QueueSequenceCreateManyLocationInputEnvelope = {
    data: Prisma.QueueSequenceCreateManyLocationInput | Prisma.QueueSequenceCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type QueueSequenceUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    update: Prisma.XOR<Prisma.QueueSequenceUpdateWithoutLocationInput, Prisma.QueueSequenceUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.QueueSequenceCreateWithoutLocationInput, Prisma.QueueSequenceUncheckedCreateWithoutLocationInput>;
};
export type QueueSequenceUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    data: Prisma.XOR<Prisma.QueueSequenceUpdateWithoutLocationInput, Prisma.QueueSequenceUncheckedUpdateWithoutLocationInput>;
};
export type QueueSequenceUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.QueueSequenceScalarWhereInput;
    data: Prisma.XOR<Prisma.QueueSequenceUpdateManyMutationInput, Prisma.QueueSequenceUncheckedUpdateManyWithoutLocationInput>;
};
export type QueueSequenceScalarWhereInput = {
    AND?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
    OR?: Prisma.QueueSequenceScalarWhereInput[];
    NOT?: Prisma.QueueSequenceScalarWhereInput | Prisma.QueueSequenceScalarWhereInput[];
    id?: Prisma.StringFilter<"QueueSequence"> | string;
    tenantId?: Prisma.StringFilter<"QueueSequence"> | string;
    locationId?: Prisma.StringFilter<"QueueSequence"> | string;
    queueDate?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
    lastValue?: Prisma.IntFilter<"QueueSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"QueueSequence"> | Date | string;
};
export type QueueSequenceCreateWithoutTenantInput = {
    id?: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
    location: Prisma.LocationCreateNestedOneWithoutQueueSequenceInput;
};
export type QueueSequenceUncheckedCreateWithoutTenantInput = {
    id?: string;
    locationId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceCreateOrConnectWithoutTenantInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput>;
};
export type QueueSequenceCreateManyTenantInputEnvelope = {
    data: Prisma.QueueSequenceCreateManyTenantInput | Prisma.QueueSequenceCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type QueueSequenceUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    update: Prisma.XOR<Prisma.QueueSequenceUpdateWithoutTenantInput, Prisma.QueueSequenceUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.QueueSequenceCreateWithoutTenantInput, Prisma.QueueSequenceUncheckedCreateWithoutTenantInput>;
};
export type QueueSequenceUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.QueueSequenceWhereUniqueInput;
    data: Prisma.XOR<Prisma.QueueSequenceUpdateWithoutTenantInput, Prisma.QueueSequenceUncheckedUpdateWithoutTenantInput>;
};
export type QueueSequenceUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.QueueSequenceScalarWhereInput;
    data: Prisma.XOR<Prisma.QueueSequenceUpdateManyMutationInput, Prisma.QueueSequenceUncheckedUpdateManyWithoutTenantInput>;
};
export type QueueSequenceCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutQueueSequenceNestedInput;
};
export type QueueSequenceUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceCreateManyTenantInput = {
    id?: string;
    locationId: string;
    queueDate: Date | string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type QueueSequenceUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    location?: Prisma.LocationUpdateOneRequiredWithoutQueueSequenceNestedInput;
};
export type QueueSequenceUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QueueSequenceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    queueDate?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["queueSequence"]>;
export type QueueSequenceSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    queueDate?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
};
export type QueueSequenceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "locationId" | "queueDate" | "lastValue" | "updatedAt", ExtArgs["result"]["queueSequence"]>;
export type QueueSequenceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
};
export type $QueueSequencePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QueueSequence";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        locationId: string;
        queueDate: Date;
        lastValue: number;
        updatedAt: Date;
    }, ExtArgs["result"]["queueSequence"]>;
    composites: {};
};
export type QueueSequenceGetPayload<S extends boolean | null | undefined | QueueSequenceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload, S>;
export type QueueSequenceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QueueSequenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QueueSequenceCountAggregateInputType | true;
};
export interface QueueSequenceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QueueSequence'];
        meta: {
            name: 'QueueSequence';
        };
    };
    /**
     * Find zero or one QueueSequence that matches the filter.
     * @param {QueueSequenceFindUniqueArgs} args - Arguments to find a QueueSequence
     * @example
     * // Get one QueueSequence
     * const queueSequence = await prisma.queueSequence.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QueueSequenceFindUniqueArgs>(args: Prisma.SelectSubset<T, QueueSequenceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one QueueSequence that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {QueueSequenceFindUniqueOrThrowArgs} args - Arguments to find a QueueSequence
     * @example
     * // Get one QueueSequence
     * const queueSequence = await prisma.queueSequence.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QueueSequenceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QueueSequenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first QueueSequence that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceFindFirstArgs} args - Arguments to find a QueueSequence
     * @example
     * // Get one QueueSequence
     * const queueSequence = await prisma.queueSequence.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QueueSequenceFindFirstArgs>(args?: Prisma.SelectSubset<T, QueueSequenceFindFirstArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first QueueSequence that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceFindFirstOrThrowArgs} args - Arguments to find a QueueSequence
     * @example
     * // Get one QueueSequence
     * const queueSequence = await prisma.queueSequence.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QueueSequenceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QueueSequenceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more QueueSequences that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all QueueSequences
     * const queueSequences = await prisma.queueSequence.findMany()
     *
     * // Get first 10 QueueSequences
     * const queueSequences = await prisma.queueSequence.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const queueSequenceWithIdOnly = await prisma.queueSequence.findMany({ select: { id: true } })
     *
     */
    findMany<T extends QueueSequenceFindManyArgs>(args?: Prisma.SelectSubset<T, QueueSequenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a QueueSequence.
     * @param {QueueSequenceCreateArgs} args - Arguments to create a QueueSequence.
     * @example
     * // Create one QueueSequence
     * const QueueSequence = await prisma.queueSequence.create({
     *   data: {
     *     // ... data to create a QueueSequence
     *   }
     * })
     *
     */
    create<T extends QueueSequenceCreateArgs>(args: Prisma.SelectSubset<T, QueueSequenceCreateArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many QueueSequences.
     * @param {QueueSequenceCreateManyArgs} args - Arguments to create many QueueSequences.
     * @example
     * // Create many QueueSequences
     * const queueSequence = await prisma.queueSequence.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends QueueSequenceCreateManyArgs>(args?: Prisma.SelectSubset<T, QueueSequenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a QueueSequence.
     * @param {QueueSequenceDeleteArgs} args - Arguments to delete one QueueSequence.
     * @example
     * // Delete one QueueSequence
     * const QueueSequence = await prisma.queueSequence.delete({
     *   where: {
     *     // ... filter to delete one QueueSequence
     *   }
     * })
     *
     */
    delete<T extends QueueSequenceDeleteArgs>(args: Prisma.SelectSubset<T, QueueSequenceDeleteArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one QueueSequence.
     * @param {QueueSequenceUpdateArgs} args - Arguments to update one QueueSequence.
     * @example
     * // Update one QueueSequence
     * const queueSequence = await prisma.queueSequence.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends QueueSequenceUpdateArgs>(args: Prisma.SelectSubset<T, QueueSequenceUpdateArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more QueueSequences.
     * @param {QueueSequenceDeleteManyArgs} args - Arguments to filter QueueSequences to delete.
     * @example
     * // Delete a few QueueSequences
     * const { count } = await prisma.queueSequence.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends QueueSequenceDeleteManyArgs>(args?: Prisma.SelectSubset<T, QueueSequenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more QueueSequences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many QueueSequences
     * const queueSequence = await prisma.queueSequence.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends QueueSequenceUpdateManyArgs>(args: Prisma.SelectSubset<T, QueueSequenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one QueueSequence.
     * @param {QueueSequenceUpsertArgs} args - Arguments to update or create a QueueSequence.
     * @example
     * // Update or create a QueueSequence
     * const queueSequence = await prisma.queueSequence.upsert({
     *   create: {
     *     // ... data to create a QueueSequence
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the QueueSequence we want to update
     *   }
     * })
     */
    upsert<T extends QueueSequenceUpsertArgs>(args: Prisma.SelectSubset<T, QueueSequenceUpsertArgs<ExtArgs>>): Prisma.Prisma__QueueSequenceClient<runtime.Types.Result.GetResult<Prisma.$QueueSequencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of QueueSequences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceCountArgs} args - Arguments to filter QueueSequences to count.
     * @example
     * // Count the number of QueueSequences
     * const count = await prisma.queueSequence.count({
     *   where: {
     *     // ... the filter for the QueueSequences we want to count
     *   }
     * })
    **/
    count<T extends QueueSequenceCountArgs>(args?: Prisma.Subset<T, QueueSequenceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QueueSequenceCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a QueueSequence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends QueueSequenceAggregateArgs>(args: Prisma.Subset<T, QueueSequenceAggregateArgs>): Prisma.PrismaPromise<GetQueueSequenceAggregateType<T>>;
    /**
     * Group by QueueSequence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QueueSequenceGroupByArgs} args - Group by arguments.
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
    groupBy<T extends QueueSequenceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QueueSequenceGroupByArgs['orderBy'];
    } : {
        orderBy?: QueueSequenceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QueueSequenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQueueSequenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the QueueSequence model
     */
    readonly fields: QueueSequenceFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for QueueSequence.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__QueueSequenceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the QueueSequence model
 */
export interface QueueSequenceFieldRefs {
    readonly id: Prisma.FieldRef<"QueueSequence", 'String'>;
    readonly tenantId: Prisma.FieldRef<"QueueSequence", 'String'>;
    readonly locationId: Prisma.FieldRef<"QueueSequence", 'String'>;
    readonly queueDate: Prisma.FieldRef<"QueueSequence", 'DateTime'>;
    readonly lastValue: Prisma.FieldRef<"QueueSequence", 'Int'>;
    readonly updatedAt: Prisma.FieldRef<"QueueSequence", 'DateTime'>;
}
/**
 * QueueSequence findUnique
 */
export type QueueSequenceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which QueueSequence to fetch.
     */
    where: Prisma.QueueSequenceWhereUniqueInput;
};
/**
 * QueueSequence findUniqueOrThrow
 */
export type QueueSequenceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which QueueSequence to fetch.
     */
    where: Prisma.QueueSequenceWhereUniqueInput;
};
/**
 * QueueSequence findFirst
 */
export type QueueSequenceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which QueueSequence to fetch.
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QueueSequences to fetch.
     */
    orderBy?: Prisma.QueueSequenceOrderByWithRelationInput | Prisma.QueueSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QueueSequences.
     */
    cursor?: Prisma.QueueSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QueueSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QueueSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QueueSequences.
     */
    distinct?: Prisma.QueueSequenceScalarFieldEnum | Prisma.QueueSequenceScalarFieldEnum[];
};
/**
 * QueueSequence findFirstOrThrow
 */
export type QueueSequenceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which QueueSequence to fetch.
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QueueSequences to fetch.
     */
    orderBy?: Prisma.QueueSequenceOrderByWithRelationInput | Prisma.QueueSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QueueSequences.
     */
    cursor?: Prisma.QueueSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QueueSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QueueSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QueueSequences.
     */
    distinct?: Prisma.QueueSequenceScalarFieldEnum | Prisma.QueueSequenceScalarFieldEnum[];
};
/**
 * QueueSequence findMany
 */
export type QueueSequenceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which QueueSequences to fetch.
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QueueSequences to fetch.
     */
    orderBy?: Prisma.QueueSequenceOrderByWithRelationInput | Prisma.QueueSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing QueueSequences.
     */
    cursor?: Prisma.QueueSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QueueSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QueueSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QueueSequences.
     */
    distinct?: Prisma.QueueSequenceScalarFieldEnum | Prisma.QueueSequenceScalarFieldEnum[];
};
/**
 * QueueSequence create
 */
export type QueueSequenceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * The data needed to create a QueueSequence.
     */
    data: Prisma.XOR<Prisma.QueueSequenceCreateInput, Prisma.QueueSequenceUncheckedCreateInput>;
};
/**
 * QueueSequence createMany
 */
export type QueueSequenceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many QueueSequences.
     */
    data: Prisma.QueueSequenceCreateManyInput | Prisma.QueueSequenceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * QueueSequence update
 */
export type QueueSequenceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * The data needed to update a QueueSequence.
     */
    data: Prisma.XOR<Prisma.QueueSequenceUpdateInput, Prisma.QueueSequenceUncheckedUpdateInput>;
    /**
     * Choose, which QueueSequence to update.
     */
    where: Prisma.QueueSequenceWhereUniqueInput;
};
/**
 * QueueSequence updateMany
 */
export type QueueSequenceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update QueueSequences.
     */
    data: Prisma.XOR<Prisma.QueueSequenceUpdateManyMutationInput, Prisma.QueueSequenceUncheckedUpdateManyInput>;
    /**
     * Filter which QueueSequences to update
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * Limit how many QueueSequences to update.
     */
    limit?: number;
};
/**
 * QueueSequence upsert
 */
export type QueueSequenceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * The filter to search for the QueueSequence to update in case it exists.
     */
    where: Prisma.QueueSequenceWhereUniqueInput;
    /**
     * In case the QueueSequence found by the `where` argument doesn't exist, create a new QueueSequence with this data.
     */
    create: Prisma.XOR<Prisma.QueueSequenceCreateInput, Prisma.QueueSequenceUncheckedCreateInput>;
    /**
     * In case the QueueSequence was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.QueueSequenceUpdateInput, Prisma.QueueSequenceUncheckedUpdateInput>;
};
/**
 * QueueSequence delete
 */
export type QueueSequenceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
    /**
     * Filter which QueueSequence to delete.
     */
    where: Prisma.QueueSequenceWhereUniqueInput;
};
/**
 * QueueSequence deleteMany
 */
export type QueueSequenceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which QueueSequences to delete
     */
    where?: Prisma.QueueSequenceWhereInput;
    /**
     * Limit how many QueueSequences to delete.
     */
    limit?: number;
};
/**
 * QueueSequence without action
 */
export type QueueSequenceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QueueSequence
     */
    select?: Prisma.QueueSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QueueSequence
     */
    omit?: Prisma.QueueSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QueueSequenceInclude<ExtArgs> | null;
};
//# sourceMappingURL=QueueSequence.d.ts.map