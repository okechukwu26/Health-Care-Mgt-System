import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model PlanLimit
 *
 */
export type PlanLimitModel = runtime.Types.Result.DefaultSelection<Prisma.$PlanLimitPayload>;
export type AggregatePlanLimit = {
    _count: PlanLimitCountAggregateOutputType | null;
    _avg: PlanLimitAvgAggregateOutputType | null;
    _sum: PlanLimitSumAggregateOutputType | null;
    _min: PlanLimitMinAggregateOutputType | null;
    _max: PlanLimitMaxAggregateOutputType | null;
};
export type PlanLimitAvgAggregateOutputType = {
    value: number | null;
};
export type PlanLimitSumAggregateOutputType = {
    value: number | null;
};
export type PlanLimitMinAggregateOutputType = {
    id: string | null;
    planId: string | null;
    key: $Enums.LimitKey | null;
    value: number | null;
};
export type PlanLimitMaxAggregateOutputType = {
    id: string | null;
    planId: string | null;
    key: $Enums.LimitKey | null;
    value: number | null;
};
export type PlanLimitCountAggregateOutputType = {
    id: number;
    planId: number;
    key: number;
    value: number;
    _all: number;
};
export type PlanLimitAvgAggregateInputType = {
    value?: true;
};
export type PlanLimitSumAggregateInputType = {
    value?: true;
};
export type PlanLimitMinAggregateInputType = {
    id?: true;
    planId?: true;
    key?: true;
    value?: true;
};
export type PlanLimitMaxAggregateInputType = {
    id?: true;
    planId?: true;
    key?: true;
    value?: true;
};
export type PlanLimitCountAggregateInputType = {
    id?: true;
    planId?: true;
    key?: true;
    value?: true;
    _all?: true;
};
export type PlanLimitAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanLimit to aggregate.
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanLimits to fetch.
     */
    orderBy?: Prisma.PlanLimitOrderByWithRelationInput | Prisma.PlanLimitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PlanLimitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanLimits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanLimits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PlanLimits
    **/
    _count?: true | PlanLimitCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PlanLimitAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PlanLimitSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PlanLimitMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PlanLimitMaxAggregateInputType;
};
export type GetPlanLimitAggregateType<T extends PlanLimitAggregateArgs> = {
    [P in keyof T & keyof AggregatePlanLimit]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlanLimit[P]> : Prisma.GetScalarType<T[P], AggregatePlanLimit[P]>;
};
export type PlanLimitGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlanLimitWhereInput;
    orderBy?: Prisma.PlanLimitOrderByWithAggregationInput | Prisma.PlanLimitOrderByWithAggregationInput[];
    by: Prisma.PlanLimitScalarFieldEnum[] | Prisma.PlanLimitScalarFieldEnum;
    having?: Prisma.PlanLimitScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PlanLimitCountAggregateInputType | true;
    _avg?: PlanLimitAvgAggregateInputType;
    _sum?: PlanLimitSumAggregateInputType;
    _min?: PlanLimitMinAggregateInputType;
    _max?: PlanLimitMaxAggregateInputType;
};
export type PlanLimitGroupByOutputType = {
    id: string;
    planId: string;
    key: $Enums.LimitKey;
    value: number | null;
    _count: PlanLimitCountAggregateOutputType | null;
    _avg: PlanLimitAvgAggregateOutputType | null;
    _sum: PlanLimitSumAggregateOutputType | null;
    _min: PlanLimitMinAggregateOutputType | null;
    _max: PlanLimitMaxAggregateOutputType | null;
};
export type GetPlanLimitGroupByPayload<T extends PlanLimitGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PlanLimitGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PlanLimitGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PlanLimitGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PlanLimitGroupByOutputType[P]>;
}>>;
export type PlanLimitWhereInput = {
    AND?: Prisma.PlanLimitWhereInput | Prisma.PlanLimitWhereInput[];
    OR?: Prisma.PlanLimitWhereInput[];
    NOT?: Prisma.PlanLimitWhereInput | Prisma.PlanLimitWhereInput[];
    id?: Prisma.StringFilter<"PlanLimit"> | string;
    planId?: Prisma.StringFilter<"PlanLimit"> | string;
    key?: Prisma.EnumLimitKeyFilter<"PlanLimit"> | $Enums.LimitKey;
    value?: Prisma.IntNullableFilter<"PlanLimit"> | number | null;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
};
export type PlanLimitOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    value?: Prisma.SortOrderInput | Prisma.SortOrder;
    plan?: Prisma.SubscriptionPlanOrderByWithRelationInput;
    _relevance?: Prisma.PlanLimitOrderByRelevanceInput;
};
export type PlanLimitWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    planId_key?: Prisma.PlanLimitPlanIdKeyCompoundUniqueInput;
    AND?: Prisma.PlanLimitWhereInput | Prisma.PlanLimitWhereInput[];
    OR?: Prisma.PlanLimitWhereInput[];
    NOT?: Prisma.PlanLimitWhereInput | Prisma.PlanLimitWhereInput[];
    planId?: Prisma.StringFilter<"PlanLimit"> | string;
    key?: Prisma.EnumLimitKeyFilter<"PlanLimit"> | $Enums.LimitKey;
    value?: Prisma.IntNullableFilter<"PlanLimit"> | number | null;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
}, "id" | "planId_key">;
export type PlanLimitOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    value?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PlanLimitCountOrderByAggregateInput;
    _avg?: Prisma.PlanLimitAvgOrderByAggregateInput;
    _max?: Prisma.PlanLimitMaxOrderByAggregateInput;
    _min?: Prisma.PlanLimitMinOrderByAggregateInput;
    _sum?: Prisma.PlanLimitSumOrderByAggregateInput;
};
export type PlanLimitScalarWhereWithAggregatesInput = {
    AND?: Prisma.PlanLimitScalarWhereWithAggregatesInput | Prisma.PlanLimitScalarWhereWithAggregatesInput[];
    OR?: Prisma.PlanLimitScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PlanLimitScalarWhereWithAggregatesInput | Prisma.PlanLimitScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PlanLimit"> | string;
    planId?: Prisma.StringWithAggregatesFilter<"PlanLimit"> | string;
    key?: Prisma.EnumLimitKeyWithAggregatesFilter<"PlanLimit"> | $Enums.LimitKey;
    value?: Prisma.IntNullableWithAggregatesFilter<"PlanLimit"> | number | null;
};
export type PlanLimitCreateInput = {
    id?: string;
    key: $Enums.LimitKey;
    value?: number | null;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutLimitsInput;
};
export type PlanLimitUncheckedCreateInput = {
    id?: string;
    planId: string;
    key: $Enums.LimitKey;
    value?: number | null;
};
export type PlanLimitUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutLimitsNestedInput;
};
export type PlanLimitUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitCreateManyInput = {
    id?: string;
    planId: string;
    key: $Enums.LimitKey;
    value?: number | null;
};
export type PlanLimitUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitListRelationFilter = {
    every?: Prisma.PlanLimitWhereInput;
    some?: Prisma.PlanLimitWhereInput;
    none?: Prisma.PlanLimitWhereInput;
};
export type PlanLimitOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PlanLimitOrderByRelevanceInput = {
    fields: Prisma.PlanLimitOrderByRelevanceFieldEnum | Prisma.PlanLimitOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PlanLimitPlanIdKeyCompoundUniqueInput = {
    planId: string;
    key: $Enums.LimitKey;
};
export type PlanLimitCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type PlanLimitAvgOrderByAggregateInput = {
    value?: Prisma.SortOrder;
};
export type PlanLimitMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type PlanLimitMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    key?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type PlanLimitSumOrderByAggregateInput = {
    value?: Prisma.SortOrder;
};
export type PlanLimitCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput> | Prisma.PlanLimitCreateWithoutPlanInput[] | Prisma.PlanLimitUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanLimitCreateOrConnectWithoutPlanInput | Prisma.PlanLimitCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.PlanLimitCreateManyPlanInputEnvelope;
    connect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
};
export type PlanLimitUncheckedCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput> | Prisma.PlanLimitCreateWithoutPlanInput[] | Prisma.PlanLimitUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanLimitCreateOrConnectWithoutPlanInput | Prisma.PlanLimitCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.PlanLimitCreateManyPlanInputEnvelope;
    connect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
};
export type PlanLimitUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput> | Prisma.PlanLimitCreateWithoutPlanInput[] | Prisma.PlanLimitUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanLimitCreateOrConnectWithoutPlanInput | Prisma.PlanLimitCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.PlanLimitUpsertWithWhereUniqueWithoutPlanInput | Prisma.PlanLimitUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.PlanLimitCreateManyPlanInputEnvelope;
    set?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    disconnect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    delete?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    connect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    update?: Prisma.PlanLimitUpdateWithWhereUniqueWithoutPlanInput | Prisma.PlanLimitUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.PlanLimitUpdateManyWithWhereWithoutPlanInput | Prisma.PlanLimitUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.PlanLimitScalarWhereInput | Prisma.PlanLimitScalarWhereInput[];
};
export type PlanLimitUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput> | Prisma.PlanLimitCreateWithoutPlanInput[] | Prisma.PlanLimitUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanLimitCreateOrConnectWithoutPlanInput | Prisma.PlanLimitCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.PlanLimitUpsertWithWhereUniqueWithoutPlanInput | Prisma.PlanLimitUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.PlanLimitCreateManyPlanInputEnvelope;
    set?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    disconnect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    delete?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    connect?: Prisma.PlanLimitWhereUniqueInput | Prisma.PlanLimitWhereUniqueInput[];
    update?: Prisma.PlanLimitUpdateWithWhereUniqueWithoutPlanInput | Prisma.PlanLimitUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.PlanLimitUpdateManyWithWhereWithoutPlanInput | Prisma.PlanLimitUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.PlanLimitScalarWhereInput | Prisma.PlanLimitScalarWhereInput[];
};
export type EnumLimitKeyFieldUpdateOperationsInput = {
    set?: $Enums.LimitKey;
};
export type PlanLimitCreateWithoutPlanInput = {
    id?: string;
    key: $Enums.LimitKey;
    value?: number | null;
};
export type PlanLimitUncheckedCreateWithoutPlanInput = {
    id?: string;
    key: $Enums.LimitKey;
    value?: number | null;
};
export type PlanLimitCreateOrConnectWithoutPlanInput = {
    where: Prisma.PlanLimitWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput>;
};
export type PlanLimitCreateManyPlanInputEnvelope = {
    data: Prisma.PlanLimitCreateManyPlanInput | Prisma.PlanLimitCreateManyPlanInput[];
    skipDuplicates?: boolean;
};
export type PlanLimitUpsertWithWhereUniqueWithoutPlanInput = {
    where: Prisma.PlanLimitWhereUniqueInput;
    update: Prisma.XOR<Prisma.PlanLimitUpdateWithoutPlanInput, Prisma.PlanLimitUncheckedUpdateWithoutPlanInput>;
    create: Prisma.XOR<Prisma.PlanLimitCreateWithoutPlanInput, Prisma.PlanLimitUncheckedCreateWithoutPlanInput>;
};
export type PlanLimitUpdateWithWhereUniqueWithoutPlanInput = {
    where: Prisma.PlanLimitWhereUniqueInput;
    data: Prisma.XOR<Prisma.PlanLimitUpdateWithoutPlanInput, Prisma.PlanLimitUncheckedUpdateWithoutPlanInput>;
};
export type PlanLimitUpdateManyWithWhereWithoutPlanInput = {
    where: Prisma.PlanLimitScalarWhereInput;
    data: Prisma.XOR<Prisma.PlanLimitUpdateManyMutationInput, Prisma.PlanLimitUncheckedUpdateManyWithoutPlanInput>;
};
export type PlanLimitScalarWhereInput = {
    AND?: Prisma.PlanLimitScalarWhereInput | Prisma.PlanLimitScalarWhereInput[];
    OR?: Prisma.PlanLimitScalarWhereInput[];
    NOT?: Prisma.PlanLimitScalarWhereInput | Prisma.PlanLimitScalarWhereInput[];
    id?: Prisma.StringFilter<"PlanLimit"> | string;
    planId?: Prisma.StringFilter<"PlanLimit"> | string;
    key?: Prisma.EnumLimitKeyFilter<"PlanLimit"> | $Enums.LimitKey;
    value?: Prisma.IntNullableFilter<"PlanLimit"> | number | null;
};
export type PlanLimitCreateManyPlanInput = {
    id?: string;
    key: $Enums.LimitKey;
    value?: number | null;
};
export type PlanLimitUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitUncheckedUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitUncheckedUpdateManyWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    key?: Prisma.EnumLimitKeyFieldUpdateOperationsInput | $Enums.LimitKey;
    value?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlanLimitSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    planId?: boolean;
    key?: boolean;
    value?: boolean;
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planLimit"]>;
export type PlanLimitSelectScalar = {
    id?: boolean;
    planId?: boolean;
    key?: boolean;
    value?: boolean;
};
export type PlanLimitOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "planId" | "key" | "value", ExtArgs["result"]["planLimit"]>;
export type PlanLimitInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
};
export type $PlanLimitPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PlanLimit";
    objects: {
        plan: Prisma.$SubscriptionPlanPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        planId: string;
        key: $Enums.LimitKey;
        value: number | null;
    }, ExtArgs["result"]["planLimit"]>;
    composites: {};
};
export type PlanLimitGetPayload<S extends boolean | null | undefined | PlanLimitDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload, S>;
export type PlanLimitCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PlanLimitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PlanLimitCountAggregateInputType | true;
};
export interface PlanLimitDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PlanLimit'];
        meta: {
            name: 'PlanLimit';
        };
    };
    /**
     * Find zero or one PlanLimit that matches the filter.
     * @param {PlanLimitFindUniqueArgs} args - Arguments to find a PlanLimit
     * @example
     * // Get one PlanLimit
     * const planLimit = await prisma.planLimit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanLimitFindUniqueArgs>(args: Prisma.SelectSubset<T, PlanLimitFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one PlanLimit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanLimitFindUniqueOrThrowArgs} args - Arguments to find a PlanLimit
     * @example
     * // Get one PlanLimit
     * const planLimit = await prisma.planLimit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanLimitFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PlanLimitFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanLimit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitFindFirstArgs} args - Arguments to find a PlanLimit
     * @example
     * // Get one PlanLimit
     * const planLimit = await prisma.planLimit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanLimitFindFirstArgs>(args?: Prisma.SelectSubset<T, PlanLimitFindFirstArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanLimit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitFindFirstOrThrowArgs} args - Arguments to find a PlanLimit
     * @example
     * // Get one PlanLimit
     * const planLimit = await prisma.planLimit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanLimitFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PlanLimitFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more PlanLimits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlanLimits
     * const planLimits = await prisma.planLimit.findMany()
     *
     * // Get first 10 PlanLimits
     * const planLimits = await prisma.planLimit.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const planLimitWithIdOnly = await prisma.planLimit.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PlanLimitFindManyArgs>(args?: Prisma.SelectSubset<T, PlanLimitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a PlanLimit.
     * @param {PlanLimitCreateArgs} args - Arguments to create a PlanLimit.
     * @example
     * // Create one PlanLimit
     * const PlanLimit = await prisma.planLimit.create({
     *   data: {
     *     // ... data to create a PlanLimit
     *   }
     * })
     *
     */
    create<T extends PlanLimitCreateArgs>(args: Prisma.SelectSubset<T, PlanLimitCreateArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many PlanLimits.
     * @param {PlanLimitCreateManyArgs} args - Arguments to create many PlanLimits.
     * @example
     * // Create many PlanLimits
     * const planLimit = await prisma.planLimit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PlanLimitCreateManyArgs>(args?: Prisma.SelectSubset<T, PlanLimitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a PlanLimit.
     * @param {PlanLimitDeleteArgs} args - Arguments to delete one PlanLimit.
     * @example
     * // Delete one PlanLimit
     * const PlanLimit = await prisma.planLimit.delete({
     *   where: {
     *     // ... filter to delete one PlanLimit
     *   }
     * })
     *
     */
    delete<T extends PlanLimitDeleteArgs>(args: Prisma.SelectSubset<T, PlanLimitDeleteArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one PlanLimit.
     * @param {PlanLimitUpdateArgs} args - Arguments to update one PlanLimit.
     * @example
     * // Update one PlanLimit
     * const planLimit = await prisma.planLimit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PlanLimitUpdateArgs>(args: Prisma.SelectSubset<T, PlanLimitUpdateArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more PlanLimits.
     * @param {PlanLimitDeleteManyArgs} args - Arguments to filter PlanLimits to delete.
     * @example
     * // Delete a few PlanLimits
     * const { count } = await prisma.planLimit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PlanLimitDeleteManyArgs>(args?: Prisma.SelectSubset<T, PlanLimitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more PlanLimits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlanLimits
     * const planLimit = await prisma.planLimit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PlanLimitUpdateManyArgs>(args: Prisma.SelectSubset<T, PlanLimitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one PlanLimit.
     * @param {PlanLimitUpsertArgs} args - Arguments to update or create a PlanLimit.
     * @example
     * // Update or create a PlanLimit
     * const planLimit = await prisma.planLimit.upsert({
     *   create: {
     *     // ... data to create a PlanLimit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlanLimit we want to update
     *   }
     * })
     */
    upsert<T extends PlanLimitUpsertArgs>(args: Prisma.SelectSubset<T, PlanLimitUpsertArgs<ExtArgs>>): Prisma.Prisma__PlanLimitClient<runtime.Types.Result.GetResult<Prisma.$PlanLimitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of PlanLimits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitCountArgs} args - Arguments to filter PlanLimits to count.
     * @example
     * // Count the number of PlanLimits
     * const count = await prisma.planLimit.count({
     *   where: {
     *     // ... the filter for the PlanLimits we want to count
     *   }
     * })
    **/
    count<T extends PlanLimitCountArgs>(args?: Prisma.Subset<T, PlanLimitCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PlanLimitCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a PlanLimit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlanLimitAggregateArgs>(args: Prisma.Subset<T, PlanLimitAggregateArgs>): Prisma.PrismaPromise<GetPlanLimitAggregateType<T>>;
    /**
     * Group by PlanLimit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanLimitGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PlanLimitGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PlanLimitGroupByArgs['orderBy'];
    } : {
        orderBy?: PlanLimitGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PlanLimitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanLimitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PlanLimit model
     */
    readonly fields: PlanLimitFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for PlanLimit.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PlanLimitClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    plan<T extends Prisma.SubscriptionPlanDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubscriptionPlanDefaultArgs<ExtArgs>>): Prisma.Prisma__SubscriptionPlanClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the PlanLimit model
 */
export interface PlanLimitFieldRefs {
    readonly id: Prisma.FieldRef<"PlanLimit", 'String'>;
    readonly planId: Prisma.FieldRef<"PlanLimit", 'String'>;
    readonly key: Prisma.FieldRef<"PlanLimit", 'LimitKey'>;
    readonly value: Prisma.FieldRef<"PlanLimit", 'Int'>;
}
/**
 * PlanLimit findUnique
 */
export type PlanLimitFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter, which PlanLimit to fetch.
     */
    where: Prisma.PlanLimitWhereUniqueInput;
};
/**
 * PlanLimit findUniqueOrThrow
 */
export type PlanLimitFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter, which PlanLimit to fetch.
     */
    where: Prisma.PlanLimitWhereUniqueInput;
};
/**
 * PlanLimit findFirst
 */
export type PlanLimitFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter, which PlanLimit to fetch.
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanLimits to fetch.
     */
    orderBy?: Prisma.PlanLimitOrderByWithRelationInput | Prisma.PlanLimitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanLimits.
     */
    cursor?: Prisma.PlanLimitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanLimits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanLimits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanLimits.
     */
    distinct?: Prisma.PlanLimitScalarFieldEnum | Prisma.PlanLimitScalarFieldEnum[];
};
/**
 * PlanLimit findFirstOrThrow
 */
export type PlanLimitFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter, which PlanLimit to fetch.
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanLimits to fetch.
     */
    orderBy?: Prisma.PlanLimitOrderByWithRelationInput | Prisma.PlanLimitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanLimits.
     */
    cursor?: Prisma.PlanLimitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanLimits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanLimits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanLimits.
     */
    distinct?: Prisma.PlanLimitScalarFieldEnum | Prisma.PlanLimitScalarFieldEnum[];
};
/**
 * PlanLimit findMany
 */
export type PlanLimitFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter, which PlanLimits to fetch.
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanLimits to fetch.
     */
    orderBy?: Prisma.PlanLimitOrderByWithRelationInput | Prisma.PlanLimitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PlanLimits.
     */
    cursor?: Prisma.PlanLimitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanLimits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanLimits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanLimits.
     */
    distinct?: Prisma.PlanLimitScalarFieldEnum | Prisma.PlanLimitScalarFieldEnum[];
};
/**
 * PlanLimit create
 */
export type PlanLimitCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * The data needed to create a PlanLimit.
     */
    data: Prisma.XOR<Prisma.PlanLimitCreateInput, Prisma.PlanLimitUncheckedCreateInput>;
};
/**
 * PlanLimit createMany
 */
export type PlanLimitCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlanLimits.
     */
    data: Prisma.PlanLimitCreateManyInput | Prisma.PlanLimitCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * PlanLimit update
 */
export type PlanLimitUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * The data needed to update a PlanLimit.
     */
    data: Prisma.XOR<Prisma.PlanLimitUpdateInput, Prisma.PlanLimitUncheckedUpdateInput>;
    /**
     * Choose, which PlanLimit to update.
     */
    where: Prisma.PlanLimitWhereUniqueInput;
};
/**
 * PlanLimit updateMany
 */
export type PlanLimitUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update PlanLimits.
     */
    data: Prisma.XOR<Prisma.PlanLimitUpdateManyMutationInput, Prisma.PlanLimitUncheckedUpdateManyInput>;
    /**
     * Filter which PlanLimits to update
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * Limit how many PlanLimits to update.
     */
    limit?: number;
};
/**
 * PlanLimit upsert
 */
export type PlanLimitUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * The filter to search for the PlanLimit to update in case it exists.
     */
    where: Prisma.PlanLimitWhereUniqueInput;
    /**
     * In case the PlanLimit found by the `where` argument doesn't exist, create a new PlanLimit with this data.
     */
    create: Prisma.XOR<Prisma.PlanLimitCreateInput, Prisma.PlanLimitUncheckedCreateInput>;
    /**
     * In case the PlanLimit was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PlanLimitUpdateInput, Prisma.PlanLimitUncheckedUpdateInput>;
};
/**
 * PlanLimit delete
 */
export type PlanLimitDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
    /**
     * Filter which PlanLimit to delete.
     */
    where: Prisma.PlanLimitWhereUniqueInput;
};
/**
 * PlanLimit deleteMany
 */
export type PlanLimitDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanLimits to delete
     */
    where?: Prisma.PlanLimitWhereInput;
    /**
     * Limit how many PlanLimits to delete.
     */
    limit?: number;
};
/**
 * PlanLimit without action
 */
export type PlanLimitDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanLimit
     */
    select?: Prisma.PlanLimitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanLimit
     */
    omit?: Prisma.PlanLimitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanLimitInclude<ExtArgs> | null;
};
//# sourceMappingURL=PlanLimit.d.ts.map