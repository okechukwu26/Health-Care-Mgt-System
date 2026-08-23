import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model MrnSequence
 *
 */
export type MrnSequenceModel = runtime.Types.Result.DefaultSelection<Prisma.$MrnSequencePayload>;
export type AggregateMrnSequence = {
    _count: MrnSequenceCountAggregateOutputType | null;
    _avg: MrnSequenceAvgAggregateOutputType | null;
    _sum: MrnSequenceSumAggregateOutputType | null;
    _min: MrnSequenceMinAggregateOutputType | null;
    _max: MrnSequenceMaxAggregateOutputType | null;
};
export type MrnSequenceAvgAggregateOutputType = {
    lastValue: number | null;
};
export type MrnSequenceSumAggregateOutputType = {
    lastValue: number | null;
};
export type MrnSequenceMinAggregateOutputType = {
    tenantId: string | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type MrnSequenceMaxAggregateOutputType = {
    tenantId: string | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type MrnSequenceCountAggregateOutputType = {
    tenantId: number;
    lastValue: number;
    updatedAt: number;
    _all: number;
};
export type MrnSequenceAvgAggregateInputType = {
    lastValue?: true;
};
export type MrnSequenceSumAggregateInputType = {
    lastValue?: true;
};
export type MrnSequenceMinAggregateInputType = {
    tenantId?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type MrnSequenceMaxAggregateInputType = {
    tenantId?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type MrnSequenceCountAggregateInputType = {
    tenantId?: true;
    lastValue?: true;
    updatedAt?: true;
    _all?: true;
};
export type MrnSequenceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MrnSequence to aggregate.
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MrnSequences to fetch.
     */
    orderBy?: Prisma.MrnSequenceOrderByWithRelationInput | Prisma.MrnSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MrnSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MrnSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MrnSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MrnSequences
    **/
    _count?: true | MrnSequenceCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MrnSequenceAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MrnSequenceSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MrnSequenceMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MrnSequenceMaxAggregateInputType;
};
export type GetMrnSequenceAggregateType<T extends MrnSequenceAggregateArgs> = {
    [P in keyof T & keyof AggregateMrnSequence]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMrnSequence[P]> : Prisma.GetScalarType<T[P], AggregateMrnSequence[P]>;
};
export type MrnSequenceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MrnSequenceWhereInput;
    orderBy?: Prisma.MrnSequenceOrderByWithAggregationInput | Prisma.MrnSequenceOrderByWithAggregationInput[];
    by: Prisma.MrnSequenceScalarFieldEnum[] | Prisma.MrnSequenceScalarFieldEnum;
    having?: Prisma.MrnSequenceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MrnSequenceCountAggregateInputType | true;
    _avg?: MrnSequenceAvgAggregateInputType;
    _sum?: MrnSequenceSumAggregateInputType;
    _min?: MrnSequenceMinAggregateInputType;
    _max?: MrnSequenceMaxAggregateInputType;
};
export type MrnSequenceGroupByOutputType = {
    tenantId: string;
    lastValue: number;
    updatedAt: Date;
    _count: MrnSequenceCountAggregateOutputType | null;
    _avg: MrnSequenceAvgAggregateOutputType | null;
    _sum: MrnSequenceSumAggregateOutputType | null;
    _min: MrnSequenceMinAggregateOutputType | null;
    _max: MrnSequenceMaxAggregateOutputType | null;
};
export type GetMrnSequenceGroupByPayload<T extends MrnSequenceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MrnSequenceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MrnSequenceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MrnSequenceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MrnSequenceGroupByOutputType[P]>;
}>>;
export type MrnSequenceWhereInput = {
    AND?: Prisma.MrnSequenceWhereInput | Prisma.MrnSequenceWhereInput[];
    OR?: Prisma.MrnSequenceWhereInput[];
    NOT?: Prisma.MrnSequenceWhereInput | Prisma.MrnSequenceWhereInput[];
    tenantId?: Prisma.StringFilter<"MrnSequence"> | string;
    lastValue?: Prisma.IntFilter<"MrnSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"MrnSequence"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
};
export type MrnSequenceOrderByWithRelationInput = {
    tenantId?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    _relevance?: Prisma.MrnSequenceOrderByRelevanceInput;
};
export type MrnSequenceWhereUniqueInput = Prisma.AtLeast<{
    tenantId?: string;
    AND?: Prisma.MrnSequenceWhereInput | Prisma.MrnSequenceWhereInput[];
    OR?: Prisma.MrnSequenceWhereInput[];
    NOT?: Prisma.MrnSequenceWhereInput | Prisma.MrnSequenceWhereInput[];
    lastValue?: Prisma.IntFilter<"MrnSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"MrnSequence"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
}, "tenantId">;
export type MrnSequenceOrderByWithAggregationInput = {
    tenantId?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MrnSequenceCountOrderByAggregateInput;
    _avg?: Prisma.MrnSequenceAvgOrderByAggregateInput;
    _max?: Prisma.MrnSequenceMaxOrderByAggregateInput;
    _min?: Prisma.MrnSequenceMinOrderByAggregateInput;
    _sum?: Prisma.MrnSequenceSumOrderByAggregateInput;
};
export type MrnSequenceScalarWhereWithAggregatesInput = {
    AND?: Prisma.MrnSequenceScalarWhereWithAggregatesInput | Prisma.MrnSequenceScalarWhereWithAggregatesInput[];
    OR?: Prisma.MrnSequenceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MrnSequenceScalarWhereWithAggregatesInput | Prisma.MrnSequenceScalarWhereWithAggregatesInput[];
    tenantId?: Prisma.StringWithAggregatesFilter<"MrnSequence"> | string;
    lastValue?: Prisma.IntWithAggregatesFilter<"MrnSequence"> | number;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MrnSequence"> | Date | string;
};
export type MrnSequenceCreateInput = {
    lastValue?: number;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutMrnSequencesInput;
};
export type MrnSequenceUncheckedCreateInput = {
    tenantId: string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type MrnSequenceUpdateInput = {
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutMrnSequencesNestedInput;
};
export type MrnSequenceUncheckedUpdateInput = {
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceCreateManyInput = {
    tenantId: string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type MrnSequenceUpdateManyMutationInput = {
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceUncheckedUpdateManyInput = {
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceListRelationFilter = {
    every?: Prisma.MrnSequenceWhereInput;
    some?: Prisma.MrnSequenceWhereInput;
    none?: Prisma.MrnSequenceWhereInput;
};
export type MrnSequenceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MrnSequenceOrderByRelevanceInput = {
    fields: Prisma.MrnSequenceOrderByRelevanceFieldEnum | Prisma.MrnSequenceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MrnSequenceCountOrderByAggregateInput = {
    tenantId?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MrnSequenceAvgOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type MrnSequenceMaxOrderByAggregateInput = {
    tenantId?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MrnSequenceMinOrderByAggregateInput = {
    tenantId?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MrnSequenceSumOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type MrnSequenceCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput> | Prisma.MrnSequenceCreateWithoutTenantInput[] | Prisma.MrnSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MrnSequenceCreateOrConnectWithoutTenantInput | Prisma.MrnSequenceCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MrnSequenceCreateManyTenantInputEnvelope;
    connect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
};
export type MrnSequenceUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput> | Prisma.MrnSequenceCreateWithoutTenantInput[] | Prisma.MrnSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MrnSequenceCreateOrConnectWithoutTenantInput | Prisma.MrnSequenceCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.MrnSequenceCreateManyTenantInputEnvelope;
    connect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
};
export type MrnSequenceUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput> | Prisma.MrnSequenceCreateWithoutTenantInput[] | Prisma.MrnSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MrnSequenceCreateOrConnectWithoutTenantInput | Prisma.MrnSequenceCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MrnSequenceUpsertWithWhereUniqueWithoutTenantInput | Prisma.MrnSequenceUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MrnSequenceCreateManyTenantInputEnvelope;
    set?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    disconnect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    delete?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    connect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    update?: Prisma.MrnSequenceUpdateWithWhereUniqueWithoutTenantInput | Prisma.MrnSequenceUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MrnSequenceUpdateManyWithWhereWithoutTenantInput | Prisma.MrnSequenceUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MrnSequenceScalarWhereInput | Prisma.MrnSequenceScalarWhereInput[];
};
export type MrnSequenceUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput> | Prisma.MrnSequenceCreateWithoutTenantInput[] | Prisma.MrnSequenceUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.MrnSequenceCreateOrConnectWithoutTenantInput | Prisma.MrnSequenceCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.MrnSequenceUpsertWithWhereUniqueWithoutTenantInput | Prisma.MrnSequenceUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.MrnSequenceCreateManyTenantInputEnvelope;
    set?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    disconnect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    delete?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    connect?: Prisma.MrnSequenceWhereUniqueInput | Prisma.MrnSequenceWhereUniqueInput[];
    update?: Prisma.MrnSequenceUpdateWithWhereUniqueWithoutTenantInput | Prisma.MrnSequenceUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.MrnSequenceUpdateManyWithWhereWithoutTenantInput | Prisma.MrnSequenceUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.MrnSequenceScalarWhereInput | Prisma.MrnSequenceScalarWhereInput[];
};
export type MrnSequenceCreateWithoutTenantInput = {
    lastValue?: number;
    updatedAt?: Date | string;
};
export type MrnSequenceUncheckedCreateWithoutTenantInput = {
    lastValue?: number;
    updatedAt?: Date | string;
};
export type MrnSequenceCreateOrConnectWithoutTenantInput = {
    where: Prisma.MrnSequenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput>;
};
export type MrnSequenceCreateManyTenantInputEnvelope = {
    data: Prisma.MrnSequenceCreateManyTenantInput | Prisma.MrnSequenceCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type MrnSequenceUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MrnSequenceWhereUniqueInput;
    update: Prisma.XOR<Prisma.MrnSequenceUpdateWithoutTenantInput, Prisma.MrnSequenceUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.MrnSequenceCreateWithoutTenantInput, Prisma.MrnSequenceUncheckedCreateWithoutTenantInput>;
};
export type MrnSequenceUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.MrnSequenceWhereUniqueInput;
    data: Prisma.XOR<Prisma.MrnSequenceUpdateWithoutTenantInput, Prisma.MrnSequenceUncheckedUpdateWithoutTenantInput>;
};
export type MrnSequenceUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.MrnSequenceScalarWhereInput;
    data: Prisma.XOR<Prisma.MrnSequenceUpdateManyMutationInput, Prisma.MrnSequenceUncheckedUpdateManyWithoutTenantInput>;
};
export type MrnSequenceScalarWhereInput = {
    AND?: Prisma.MrnSequenceScalarWhereInput | Prisma.MrnSequenceScalarWhereInput[];
    OR?: Prisma.MrnSequenceScalarWhereInput[];
    NOT?: Prisma.MrnSequenceScalarWhereInput | Prisma.MrnSequenceScalarWhereInput[];
    tenantId?: Prisma.StringFilter<"MrnSequence"> | string;
    lastValue?: Prisma.IntFilter<"MrnSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"MrnSequence"> | Date | string;
};
export type MrnSequenceCreateManyTenantInput = {
    lastValue?: number;
    updatedAt?: Date | string;
};
export type MrnSequenceUpdateWithoutTenantInput = {
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceUncheckedUpdateWithoutTenantInput = {
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceUncheckedUpdateManyWithoutTenantInput = {
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MrnSequenceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    tenantId?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mrnSequence"]>;
export type MrnSequenceSelectScalar = {
    tenantId?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
};
export type MrnSequenceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"tenantId" | "lastValue" | "updatedAt", ExtArgs["result"]["mrnSequence"]>;
export type MrnSequenceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
};
export type $MrnSequencePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MrnSequence";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        tenantId: string;
        lastValue: number;
        updatedAt: Date;
    }, ExtArgs["result"]["mrnSequence"]>;
    composites: {};
};
export type MrnSequenceGetPayload<S extends boolean | null | undefined | MrnSequenceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload, S>;
export type MrnSequenceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MrnSequenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MrnSequenceCountAggregateInputType | true;
};
export interface MrnSequenceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MrnSequence'];
        meta: {
            name: 'MrnSequence';
        };
    };
    /**
     * Find zero or one MrnSequence that matches the filter.
     * @param {MrnSequenceFindUniqueArgs} args - Arguments to find a MrnSequence
     * @example
     * // Get one MrnSequence
     * const mrnSequence = await prisma.mrnSequence.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MrnSequenceFindUniqueArgs>(args: Prisma.SelectSubset<T, MrnSequenceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MrnSequence that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MrnSequenceFindUniqueOrThrowArgs} args - Arguments to find a MrnSequence
     * @example
     * // Get one MrnSequence
     * const mrnSequence = await prisma.mrnSequence.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MrnSequenceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MrnSequenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MrnSequence that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceFindFirstArgs} args - Arguments to find a MrnSequence
     * @example
     * // Get one MrnSequence
     * const mrnSequence = await prisma.mrnSequence.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MrnSequenceFindFirstArgs>(args?: Prisma.SelectSubset<T, MrnSequenceFindFirstArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MrnSequence that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceFindFirstOrThrowArgs} args - Arguments to find a MrnSequence
     * @example
     * // Get one MrnSequence
     * const mrnSequence = await prisma.mrnSequence.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MrnSequenceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MrnSequenceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MrnSequences that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MrnSequences
     * const mrnSequences = await prisma.mrnSequence.findMany()
     *
     * // Get first 10 MrnSequences
     * const mrnSequences = await prisma.mrnSequence.findMany({ take: 10 })
     *
     * // Only select the `tenantId`
     * const mrnSequenceWithTenantIdOnly = await prisma.mrnSequence.findMany({ select: { tenantId: true } })
     *
     */
    findMany<T extends MrnSequenceFindManyArgs>(args?: Prisma.SelectSubset<T, MrnSequenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MrnSequence.
     * @param {MrnSequenceCreateArgs} args - Arguments to create a MrnSequence.
     * @example
     * // Create one MrnSequence
     * const MrnSequence = await prisma.mrnSequence.create({
     *   data: {
     *     // ... data to create a MrnSequence
     *   }
     * })
     *
     */
    create<T extends MrnSequenceCreateArgs>(args: Prisma.SelectSubset<T, MrnSequenceCreateArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MrnSequences.
     * @param {MrnSequenceCreateManyArgs} args - Arguments to create many MrnSequences.
     * @example
     * // Create many MrnSequences
     * const mrnSequence = await prisma.mrnSequence.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MrnSequenceCreateManyArgs>(args?: Prisma.SelectSubset<T, MrnSequenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a MrnSequence.
     * @param {MrnSequenceDeleteArgs} args - Arguments to delete one MrnSequence.
     * @example
     * // Delete one MrnSequence
     * const MrnSequence = await prisma.mrnSequence.delete({
     *   where: {
     *     // ... filter to delete one MrnSequence
     *   }
     * })
     *
     */
    delete<T extends MrnSequenceDeleteArgs>(args: Prisma.SelectSubset<T, MrnSequenceDeleteArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MrnSequence.
     * @param {MrnSequenceUpdateArgs} args - Arguments to update one MrnSequence.
     * @example
     * // Update one MrnSequence
     * const mrnSequence = await prisma.mrnSequence.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MrnSequenceUpdateArgs>(args: Prisma.SelectSubset<T, MrnSequenceUpdateArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MrnSequences.
     * @param {MrnSequenceDeleteManyArgs} args - Arguments to filter MrnSequences to delete.
     * @example
     * // Delete a few MrnSequences
     * const { count } = await prisma.mrnSequence.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MrnSequenceDeleteManyArgs>(args?: Prisma.SelectSubset<T, MrnSequenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MrnSequences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MrnSequences
     * const mrnSequence = await prisma.mrnSequence.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MrnSequenceUpdateManyArgs>(args: Prisma.SelectSubset<T, MrnSequenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one MrnSequence.
     * @param {MrnSequenceUpsertArgs} args - Arguments to update or create a MrnSequence.
     * @example
     * // Update or create a MrnSequence
     * const mrnSequence = await prisma.mrnSequence.upsert({
     *   create: {
     *     // ... data to create a MrnSequence
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MrnSequence we want to update
     *   }
     * })
     */
    upsert<T extends MrnSequenceUpsertArgs>(args: Prisma.SelectSubset<T, MrnSequenceUpsertArgs<ExtArgs>>): Prisma.Prisma__MrnSequenceClient<runtime.Types.Result.GetResult<Prisma.$MrnSequencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MrnSequences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceCountArgs} args - Arguments to filter MrnSequences to count.
     * @example
     * // Count the number of MrnSequences
     * const count = await prisma.mrnSequence.count({
     *   where: {
     *     // ... the filter for the MrnSequences we want to count
     *   }
     * })
    **/
    count<T extends MrnSequenceCountArgs>(args?: Prisma.Subset<T, MrnSequenceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MrnSequenceCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MrnSequence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MrnSequenceAggregateArgs>(args: Prisma.Subset<T, MrnSequenceAggregateArgs>): Prisma.PrismaPromise<GetMrnSequenceAggregateType<T>>;
    /**
     * Group by MrnSequence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MrnSequenceGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MrnSequenceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MrnSequenceGroupByArgs['orderBy'];
    } : {
        orderBy?: MrnSequenceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MrnSequenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMrnSequenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MrnSequence model
     */
    readonly fields: MrnSequenceFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MrnSequence.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MrnSequenceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MrnSequence model
 */
export interface MrnSequenceFieldRefs {
    readonly tenantId: Prisma.FieldRef<"MrnSequence", 'String'>;
    readonly lastValue: Prisma.FieldRef<"MrnSequence", 'Int'>;
    readonly updatedAt: Prisma.FieldRef<"MrnSequence", 'DateTime'>;
}
/**
 * MrnSequence findUnique
 */
export type MrnSequenceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which MrnSequence to fetch.
     */
    where: Prisma.MrnSequenceWhereUniqueInput;
};
/**
 * MrnSequence findUniqueOrThrow
 */
export type MrnSequenceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which MrnSequence to fetch.
     */
    where: Prisma.MrnSequenceWhereUniqueInput;
};
/**
 * MrnSequence findFirst
 */
export type MrnSequenceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which MrnSequence to fetch.
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MrnSequences to fetch.
     */
    orderBy?: Prisma.MrnSequenceOrderByWithRelationInput | Prisma.MrnSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MrnSequences.
     */
    cursor?: Prisma.MrnSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MrnSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MrnSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MrnSequences.
     */
    distinct?: Prisma.MrnSequenceScalarFieldEnum | Prisma.MrnSequenceScalarFieldEnum[];
};
/**
 * MrnSequence findFirstOrThrow
 */
export type MrnSequenceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which MrnSequence to fetch.
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MrnSequences to fetch.
     */
    orderBy?: Prisma.MrnSequenceOrderByWithRelationInput | Prisma.MrnSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MrnSequences.
     */
    cursor?: Prisma.MrnSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MrnSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MrnSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MrnSequences.
     */
    distinct?: Prisma.MrnSequenceScalarFieldEnum | Prisma.MrnSequenceScalarFieldEnum[];
};
/**
 * MrnSequence findMany
 */
export type MrnSequenceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter, which MrnSequences to fetch.
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MrnSequences to fetch.
     */
    orderBy?: Prisma.MrnSequenceOrderByWithRelationInput | Prisma.MrnSequenceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MrnSequences.
     */
    cursor?: Prisma.MrnSequenceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MrnSequences from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MrnSequences.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MrnSequences.
     */
    distinct?: Prisma.MrnSequenceScalarFieldEnum | Prisma.MrnSequenceScalarFieldEnum[];
};
/**
 * MrnSequence create
 */
export type MrnSequenceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * The data needed to create a MrnSequence.
     */
    data: Prisma.XOR<Prisma.MrnSequenceCreateInput, Prisma.MrnSequenceUncheckedCreateInput>;
};
/**
 * MrnSequence createMany
 */
export type MrnSequenceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MrnSequences.
     */
    data: Prisma.MrnSequenceCreateManyInput | Prisma.MrnSequenceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MrnSequence update
 */
export type MrnSequenceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * The data needed to update a MrnSequence.
     */
    data: Prisma.XOR<Prisma.MrnSequenceUpdateInput, Prisma.MrnSequenceUncheckedUpdateInput>;
    /**
     * Choose, which MrnSequence to update.
     */
    where: Prisma.MrnSequenceWhereUniqueInput;
};
/**
 * MrnSequence updateMany
 */
export type MrnSequenceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MrnSequences.
     */
    data: Prisma.XOR<Prisma.MrnSequenceUpdateManyMutationInput, Prisma.MrnSequenceUncheckedUpdateManyInput>;
    /**
     * Filter which MrnSequences to update
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * Limit how many MrnSequences to update.
     */
    limit?: number;
};
/**
 * MrnSequence upsert
 */
export type MrnSequenceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * The filter to search for the MrnSequence to update in case it exists.
     */
    where: Prisma.MrnSequenceWhereUniqueInput;
    /**
     * In case the MrnSequence found by the `where` argument doesn't exist, create a new MrnSequence with this data.
     */
    create: Prisma.XOR<Prisma.MrnSequenceCreateInput, Prisma.MrnSequenceUncheckedCreateInput>;
    /**
     * In case the MrnSequence was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MrnSequenceUpdateInput, Prisma.MrnSequenceUncheckedUpdateInput>;
};
/**
 * MrnSequence delete
 */
export type MrnSequenceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
    /**
     * Filter which MrnSequence to delete.
     */
    where: Prisma.MrnSequenceWhereUniqueInput;
};
/**
 * MrnSequence deleteMany
 */
export type MrnSequenceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MrnSequences to delete
     */
    where?: Prisma.MrnSequenceWhereInput;
    /**
     * Limit how many MrnSequences to delete.
     */
    limit?: number;
};
/**
 * MrnSequence without action
 */
export type MrnSequenceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MrnSequence
     */
    select?: Prisma.MrnSequenceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MrnSequence
     */
    omit?: Prisma.MrnSequenceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MrnSequenceInclude<ExtArgs> | null;
};
//# sourceMappingURL=MrnSequence.d.ts.map