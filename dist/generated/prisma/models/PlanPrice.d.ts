import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model PlanPrice
 *
 */
export type PlanPriceModel = runtime.Types.Result.DefaultSelection<Prisma.$PlanPricePayload>;
export type AggregatePlanPrice = {
    _count: PlanPriceCountAggregateOutputType | null;
    _avg: PlanPriceAvgAggregateOutputType | null;
    _sum: PlanPriceSumAggregateOutputType | null;
    _min: PlanPriceMinAggregateOutputType | null;
    _max: PlanPriceMaxAggregateOutputType | null;
};
export type PlanPriceAvgAggregateOutputType = {
    amount: number | null;
};
export type PlanPriceSumAggregateOutputType = {
    amount: number | null;
};
export type PlanPriceMinAggregateOutputType = {
    id: string | null;
    planId: string | null;
    amount: number | null;
    currency: $Enums.Currency | null;
    interval: $Enums.BillingInterval | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PlanPriceMaxAggregateOutputType = {
    id: string | null;
    planId: string | null;
    amount: number | null;
    currency: $Enums.Currency | null;
    interval: $Enums.BillingInterval | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PlanPriceCountAggregateOutputType = {
    id: number;
    planId: number;
    amount: number;
    currency: number;
    interval: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PlanPriceAvgAggregateInputType = {
    amount?: true;
};
export type PlanPriceSumAggregateInputType = {
    amount?: true;
};
export type PlanPriceMinAggregateInputType = {
    id?: true;
    planId?: true;
    amount?: true;
    currency?: true;
    interval?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PlanPriceMaxAggregateInputType = {
    id?: true;
    planId?: true;
    amount?: true;
    currency?: true;
    interval?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PlanPriceCountAggregateInputType = {
    id?: true;
    planId?: true;
    amount?: true;
    currency?: true;
    interval?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PlanPriceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanPrice to aggregate.
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPrices to fetch.
     */
    orderBy?: Prisma.PlanPriceOrderByWithRelationInput | Prisma.PlanPriceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PlanPriceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPrices from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPrices.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PlanPrices
    **/
    _count?: true | PlanPriceCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PlanPriceAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PlanPriceSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PlanPriceMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PlanPriceMaxAggregateInputType;
};
export type GetPlanPriceAggregateType<T extends PlanPriceAggregateArgs> = {
    [P in keyof T & keyof AggregatePlanPrice]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlanPrice[P]> : Prisma.GetScalarType<T[P], AggregatePlanPrice[P]>;
};
export type PlanPriceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlanPriceWhereInput;
    orderBy?: Prisma.PlanPriceOrderByWithAggregationInput | Prisma.PlanPriceOrderByWithAggregationInput[];
    by: Prisma.PlanPriceScalarFieldEnum[] | Prisma.PlanPriceScalarFieldEnum;
    having?: Prisma.PlanPriceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PlanPriceCountAggregateInputType | true;
    _avg?: PlanPriceAvgAggregateInputType;
    _sum?: PlanPriceSumAggregateInputType;
    _min?: PlanPriceMinAggregateInputType;
    _max?: PlanPriceMaxAggregateInputType;
};
export type PlanPriceGroupByOutputType = {
    id: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: PlanPriceCountAggregateOutputType | null;
    _avg: PlanPriceAvgAggregateOutputType | null;
    _sum: PlanPriceSumAggregateOutputType | null;
    _min: PlanPriceMinAggregateOutputType | null;
    _max: PlanPriceMaxAggregateOutputType | null;
};
export type GetPlanPriceGroupByPayload<T extends PlanPriceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PlanPriceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PlanPriceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PlanPriceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PlanPriceGroupByOutputType[P]>;
}>>;
export type PlanPriceWhereInput = {
    AND?: Prisma.PlanPriceWhereInput | Prisma.PlanPriceWhereInput[];
    OR?: Prisma.PlanPriceWhereInput[];
    NOT?: Prisma.PlanPriceWhereInput | Prisma.PlanPriceWhereInput[];
    id?: Prisma.StringFilter<"PlanPrice"> | string;
    planId?: Prisma.StringFilter<"PlanPrice"> | string;
    amount?: Prisma.IntFilter<"PlanPrice"> | number;
    currency?: Prisma.EnumCurrencyFilter<"PlanPrice"> | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFilter<"PlanPrice"> | $Enums.BillingInterval;
    isActive?: Prisma.BoolFilter<"PlanPrice"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
    tenantSubscriptions?: Prisma.TenantSubscriptionListRelationFilter;
    eventsFrom?: Prisma.TenantSubscriptionEventListRelationFilter;
    eventsTo?: Prisma.TenantSubscriptionEventListRelationFilter;
    providerPrices?: Prisma.PlanPriceProviderListRelationFilter;
};
export type PlanPriceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    interval?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    plan?: Prisma.SubscriptionPlanOrderByWithRelationInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionOrderByRelationAggregateInput;
    eventsFrom?: Prisma.TenantSubscriptionEventOrderByRelationAggregateInput;
    eventsTo?: Prisma.TenantSubscriptionEventOrderByRelationAggregateInput;
    providerPrices?: Prisma.PlanPriceProviderOrderByRelationAggregateInput;
    _relevance?: Prisma.PlanPriceOrderByRelevanceInput;
};
export type PlanPriceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PlanPriceWhereInput | Prisma.PlanPriceWhereInput[];
    OR?: Prisma.PlanPriceWhereInput[];
    NOT?: Prisma.PlanPriceWhereInput | Prisma.PlanPriceWhereInput[];
    planId?: Prisma.StringFilter<"PlanPrice"> | string;
    amount?: Prisma.IntFilter<"PlanPrice"> | number;
    currency?: Prisma.EnumCurrencyFilter<"PlanPrice"> | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFilter<"PlanPrice"> | $Enums.BillingInterval;
    isActive?: Prisma.BoolFilter<"PlanPrice"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
    tenantSubscriptions?: Prisma.TenantSubscriptionListRelationFilter;
    eventsFrom?: Prisma.TenantSubscriptionEventListRelationFilter;
    eventsTo?: Prisma.TenantSubscriptionEventListRelationFilter;
    providerPrices?: Prisma.PlanPriceProviderListRelationFilter;
}, "id">;
export type PlanPriceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    interval?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PlanPriceCountOrderByAggregateInput;
    _avg?: Prisma.PlanPriceAvgOrderByAggregateInput;
    _max?: Prisma.PlanPriceMaxOrderByAggregateInput;
    _min?: Prisma.PlanPriceMinOrderByAggregateInput;
    _sum?: Prisma.PlanPriceSumOrderByAggregateInput;
};
export type PlanPriceScalarWhereWithAggregatesInput = {
    AND?: Prisma.PlanPriceScalarWhereWithAggregatesInput | Prisma.PlanPriceScalarWhereWithAggregatesInput[];
    OR?: Prisma.PlanPriceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PlanPriceScalarWhereWithAggregatesInput | Prisma.PlanPriceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PlanPrice"> | string;
    planId?: Prisma.StringWithAggregatesFilter<"PlanPrice"> | string;
    amount?: Prisma.IntWithAggregatesFilter<"PlanPrice"> | number;
    currency?: Prisma.EnumCurrencyWithAggregatesFilter<"PlanPrice"> | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalWithAggregatesFilter<"PlanPrice"> | $Enums.BillingInterval;
    isActive?: Prisma.BoolWithAggregatesFilter<"PlanPrice"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PlanPrice"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PlanPrice"> | Date | string;
};
export type PlanPriceCreateInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutPricesInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUncheckedCreateInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutPricesNestedInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceCreateManyInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceListRelationFilter = {
    every?: Prisma.PlanPriceWhereInput;
    some?: Prisma.PlanPriceWhereInput;
    none?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PlanPriceOrderByRelevanceInput = {
    fields: Prisma.PlanPriceOrderByRelevanceFieldEnum | Prisma.PlanPriceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PlanPriceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    interval?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PlanPriceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    interval?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    interval?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PlanPriceScalarRelationFilter = {
    is?: Prisma.PlanPriceWhereInput;
    isNot?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceNullableScalarRelationFilter = {
    is?: Prisma.PlanPriceWhereInput | null;
    isNot?: Prisma.PlanPriceWhereInput | null;
};
export type PlanPriceCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput> | Prisma.PlanPriceCreateWithoutPlanInput[] | Prisma.PlanPriceUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutPlanInput | Prisma.PlanPriceCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.PlanPriceCreateManyPlanInputEnvelope;
    connect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
};
export type PlanPriceUncheckedCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput> | Prisma.PlanPriceCreateWithoutPlanInput[] | Prisma.PlanPriceUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutPlanInput | Prisma.PlanPriceCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.PlanPriceCreateManyPlanInputEnvelope;
    connect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
};
export type PlanPriceUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput> | Prisma.PlanPriceCreateWithoutPlanInput[] | Prisma.PlanPriceUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutPlanInput | Prisma.PlanPriceCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.PlanPriceUpsertWithWhereUniqueWithoutPlanInput | Prisma.PlanPriceUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.PlanPriceCreateManyPlanInputEnvelope;
    set?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    disconnect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    delete?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    connect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    update?: Prisma.PlanPriceUpdateWithWhereUniqueWithoutPlanInput | Prisma.PlanPriceUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.PlanPriceUpdateManyWithWhereWithoutPlanInput | Prisma.PlanPriceUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.PlanPriceScalarWhereInput | Prisma.PlanPriceScalarWhereInput[];
};
export type PlanPriceUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput> | Prisma.PlanPriceCreateWithoutPlanInput[] | Prisma.PlanPriceUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutPlanInput | Prisma.PlanPriceCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.PlanPriceUpsertWithWhereUniqueWithoutPlanInput | Prisma.PlanPriceUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.PlanPriceCreateManyPlanInputEnvelope;
    set?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    disconnect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    delete?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    connect?: Prisma.PlanPriceWhereUniqueInput | Prisma.PlanPriceWhereUniqueInput[];
    update?: Prisma.PlanPriceUpdateWithWhereUniqueWithoutPlanInput | Prisma.PlanPriceUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.PlanPriceUpdateManyWithWhereWithoutPlanInput | Prisma.PlanPriceUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.PlanPriceScalarWhereInput | Prisma.PlanPriceScalarWhereInput[];
};
export type EnumBillingIntervalFieldUpdateOperationsInput = {
    set?: $Enums.BillingInterval;
};
export type PlanPriceCreateNestedOneWithoutProviderPricesInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedCreateWithoutProviderPricesInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutProviderPricesInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
};
export type PlanPriceUpdateOneRequiredWithoutProviderPricesNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedCreateWithoutProviderPricesInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutProviderPricesInput;
    upsert?: Prisma.PlanPriceUpsertWithoutProviderPricesInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlanPriceUpdateToOneWithWhereWithoutProviderPricesInput, Prisma.PlanPriceUpdateWithoutProviderPricesInput>, Prisma.PlanPriceUncheckedUpdateWithoutProviderPricesInput>;
};
export type PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedCreateWithoutTenantSubscriptionsInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutTenantSubscriptionsInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
};
export type PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedCreateWithoutTenantSubscriptionsInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutTenantSubscriptionsInput;
    upsert?: Prisma.PlanPriceUpsertWithoutTenantSubscriptionsInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlanPriceUpdateToOneWithWhereWithoutTenantSubscriptionsInput, Prisma.PlanPriceUpdateWithoutTenantSubscriptionsInput>, Prisma.PlanPriceUncheckedUpdateWithoutTenantSubscriptionsInput>;
};
export type PlanPriceCreateNestedOneWithoutEventsFromInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsFromInput, Prisma.PlanPriceUncheckedCreateWithoutEventsFromInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutEventsFromInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
};
export type PlanPriceCreateNestedOneWithoutEventsToInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsToInput, Prisma.PlanPriceUncheckedCreateWithoutEventsToInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutEventsToInput;
    connect?: Prisma.PlanPriceWhereUniqueInput;
};
export type PlanPriceUpdateOneWithoutEventsFromNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsFromInput, Prisma.PlanPriceUncheckedCreateWithoutEventsFromInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutEventsFromInput;
    upsert?: Prisma.PlanPriceUpsertWithoutEventsFromInput;
    disconnect?: Prisma.PlanPriceWhereInput | boolean;
    delete?: Prisma.PlanPriceWhereInput | boolean;
    connect?: Prisma.PlanPriceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlanPriceUpdateToOneWithWhereWithoutEventsFromInput, Prisma.PlanPriceUpdateWithoutEventsFromInput>, Prisma.PlanPriceUncheckedUpdateWithoutEventsFromInput>;
};
export type PlanPriceUpdateOneWithoutEventsToNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsToInput, Prisma.PlanPriceUncheckedCreateWithoutEventsToInput>;
    connectOrCreate?: Prisma.PlanPriceCreateOrConnectWithoutEventsToInput;
    upsert?: Prisma.PlanPriceUpsertWithoutEventsToInput;
    disconnect?: Prisma.PlanPriceWhereInput | boolean;
    delete?: Prisma.PlanPriceWhereInput | boolean;
    connect?: Prisma.PlanPriceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PlanPriceUpdateToOneWithWhereWithoutEventsToInput, Prisma.PlanPriceUpdateWithoutEventsToInput>, Prisma.PlanPriceUncheckedUpdateWithoutEventsToInput>;
};
export type PlanPriceCreateWithoutPlanInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUncheckedCreateWithoutPlanInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceCreateOrConnectWithoutPlanInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput>;
};
export type PlanPriceCreateManyPlanInputEnvelope = {
    data: Prisma.PlanPriceCreateManyPlanInput | Prisma.PlanPriceCreateManyPlanInput[];
    skipDuplicates?: boolean;
};
export type PlanPriceUpsertWithWhereUniqueWithoutPlanInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    update: Prisma.XOR<Prisma.PlanPriceUpdateWithoutPlanInput, Prisma.PlanPriceUncheckedUpdateWithoutPlanInput>;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutPlanInput, Prisma.PlanPriceUncheckedCreateWithoutPlanInput>;
};
export type PlanPriceUpdateWithWhereUniqueWithoutPlanInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateWithoutPlanInput, Prisma.PlanPriceUncheckedUpdateWithoutPlanInput>;
};
export type PlanPriceUpdateManyWithWhereWithoutPlanInput = {
    where: Prisma.PlanPriceScalarWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateManyMutationInput, Prisma.PlanPriceUncheckedUpdateManyWithoutPlanInput>;
};
export type PlanPriceScalarWhereInput = {
    AND?: Prisma.PlanPriceScalarWhereInput | Prisma.PlanPriceScalarWhereInput[];
    OR?: Prisma.PlanPriceScalarWhereInput[];
    NOT?: Prisma.PlanPriceScalarWhereInput | Prisma.PlanPriceScalarWhereInput[];
    id?: Prisma.StringFilter<"PlanPrice"> | string;
    planId?: Prisma.StringFilter<"PlanPrice"> | string;
    amount?: Prisma.IntFilter<"PlanPrice"> | number;
    currency?: Prisma.EnumCurrencyFilter<"PlanPrice"> | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFilter<"PlanPrice"> | $Enums.BillingInterval;
    isActive?: Prisma.BoolFilter<"PlanPrice"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPrice"> | Date | string;
};
export type PlanPriceCreateWithoutProviderPricesInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutPricesInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutToPlanPriceInput;
};
export type PlanPriceUncheckedCreateWithoutProviderPricesInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutToPlanPriceInput;
};
export type PlanPriceCreateOrConnectWithoutProviderPricesInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedCreateWithoutProviderPricesInput>;
};
export type PlanPriceUpsertWithoutProviderPricesInput = {
    update: Prisma.XOR<Prisma.PlanPriceUpdateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedUpdateWithoutProviderPricesInput>;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedCreateWithoutProviderPricesInput>;
    where?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceUpdateToOneWithWhereWithoutProviderPricesInput = {
    where?: Prisma.PlanPriceWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateWithoutProviderPricesInput, Prisma.PlanPriceUncheckedUpdateWithoutProviderPricesInput>;
};
export type PlanPriceUpdateWithoutProviderPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutPricesNestedInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUpdateManyWithoutToPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateWithoutProviderPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutToPlanPriceNestedInput;
};
export type PlanPriceCreateWithoutTenantSubscriptionsInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutPricesInput;
    eventsFrom?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUncheckedCreateWithoutTenantSubscriptionsInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutFromPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceCreateOrConnectWithoutTenantSubscriptionsInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedCreateWithoutTenantSubscriptionsInput>;
};
export type PlanPriceUpsertWithoutTenantSubscriptionsInput = {
    update: Prisma.XOR<Prisma.PlanPriceUpdateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedUpdateWithoutTenantSubscriptionsInput>;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedCreateWithoutTenantSubscriptionsInput>;
    where?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceUpdateToOneWithWhereWithoutTenantSubscriptionsInput = {
    where?: Prisma.PlanPriceWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateWithoutTenantSubscriptionsInput, Prisma.PlanPriceUncheckedUpdateWithoutTenantSubscriptionsInput>;
};
export type PlanPriceUpdateWithoutTenantSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutPricesNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateWithoutTenantSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceCreateWithoutEventsFromInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutPricesInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUncheckedCreateWithoutEventsFromInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutToPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceCreateOrConnectWithoutEventsFromInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsFromInput, Prisma.PlanPriceUncheckedCreateWithoutEventsFromInput>;
};
export type PlanPriceCreateWithoutEventsToInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutPricesInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutFromPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceUncheckedCreateWithoutEventsToInput = {
    id?: string;
    planId: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutFromPlanPriceInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput;
};
export type PlanPriceCreateOrConnectWithoutEventsToInput = {
    where: Prisma.PlanPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsToInput, Prisma.PlanPriceUncheckedCreateWithoutEventsToInput>;
};
export type PlanPriceUpsertWithoutEventsFromInput = {
    update: Prisma.XOR<Prisma.PlanPriceUpdateWithoutEventsFromInput, Prisma.PlanPriceUncheckedUpdateWithoutEventsFromInput>;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsFromInput, Prisma.PlanPriceUncheckedCreateWithoutEventsFromInput>;
    where?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceUpdateToOneWithWhereWithoutEventsFromInput = {
    where?: Prisma.PlanPriceWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateWithoutEventsFromInput, Prisma.PlanPriceUncheckedUpdateWithoutEventsFromInput>;
};
export type PlanPriceUpdateWithoutEventsFromInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutPricesNestedInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateWithoutEventsFromInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUpsertWithoutEventsToInput = {
    update: Prisma.XOR<Prisma.PlanPriceUpdateWithoutEventsToInput, Prisma.PlanPriceUncheckedUpdateWithoutEventsToInput>;
    create: Prisma.XOR<Prisma.PlanPriceCreateWithoutEventsToInput, Prisma.PlanPriceUncheckedCreateWithoutEventsToInput>;
    where?: Prisma.PlanPriceWhereInput;
};
export type PlanPriceUpdateToOneWithWhereWithoutEventsToInput = {
    where?: Prisma.PlanPriceWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceUpdateWithoutEventsToInput, Prisma.PlanPriceUncheckedUpdateWithoutEventsToInput>;
};
export type PlanPriceUpdateWithoutEventsToInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutPricesNestedInput;
    tenantSubscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUpdateManyWithoutFromPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateWithoutEventsToInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutFromPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceCreateManyPlanInput = {
    id?: string;
    amount: number;
    currency: $Enums.Currency;
    interval: $Enums.BillingInterval;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenantSubscriptions?: Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput;
    eventsFrom?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutFromPlanPriceNestedInput;
    eventsTo?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutToPlanPriceNestedInput;
    providerPrices?: Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput;
};
export type PlanPriceUncheckedUpdateManyWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    interval?: Prisma.EnumBillingIntervalFieldUpdateOperationsInput | $Enums.BillingInterval;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type PlanPriceCountOutputType
 */
export type PlanPriceCountOutputType = {
    tenantSubscriptions: number;
    eventsFrom: number;
    eventsTo: number;
    providerPrices: number;
};
export type PlanPriceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenantSubscriptions?: boolean | PlanPriceCountOutputTypeCountTenantSubscriptionsArgs;
    eventsFrom?: boolean | PlanPriceCountOutputTypeCountEventsFromArgs;
    eventsTo?: boolean | PlanPriceCountOutputTypeCountEventsToArgs;
    providerPrices?: boolean | PlanPriceCountOutputTypeCountProviderPricesArgs;
};
/**
 * PlanPriceCountOutputType without action
 */
export type PlanPriceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPriceCountOutputType
     */
    select?: Prisma.PlanPriceCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PlanPriceCountOutputType without action
 */
export type PlanPriceCountOutputTypeCountTenantSubscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionWhereInput;
};
/**
 * PlanPriceCountOutputType without action
 */
export type PlanPriceCountOutputTypeCountEventsFromArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionEventWhereInput;
};
/**
 * PlanPriceCountOutputType without action
 */
export type PlanPriceCountOutputTypeCountEventsToArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionEventWhereInput;
};
/**
 * PlanPriceCountOutputType without action
 */
export type PlanPriceCountOutputTypeCountProviderPricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlanPriceProviderWhereInput;
};
export type PlanPriceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    planId?: boolean;
    amount?: boolean;
    currency?: boolean;
    interval?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
    tenantSubscriptions?: boolean | Prisma.PlanPrice$tenantSubscriptionsArgs<ExtArgs>;
    eventsFrom?: boolean | Prisma.PlanPrice$eventsFromArgs<ExtArgs>;
    eventsTo?: boolean | Prisma.PlanPrice$eventsToArgs<ExtArgs>;
    providerPrices?: boolean | Prisma.PlanPrice$providerPricesArgs<ExtArgs>;
    _count?: boolean | Prisma.PlanPriceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planPrice"]>;
export type PlanPriceSelectScalar = {
    id?: boolean;
    planId?: boolean;
    amount?: boolean;
    currency?: boolean;
    interval?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PlanPriceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "planId" | "amount" | "currency" | "interval" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["planPrice"]>;
export type PlanPriceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
    tenantSubscriptions?: boolean | Prisma.PlanPrice$tenantSubscriptionsArgs<ExtArgs>;
    eventsFrom?: boolean | Prisma.PlanPrice$eventsFromArgs<ExtArgs>;
    eventsTo?: boolean | Prisma.PlanPrice$eventsToArgs<ExtArgs>;
    providerPrices?: boolean | Prisma.PlanPrice$providerPricesArgs<ExtArgs>;
    _count?: boolean | Prisma.PlanPriceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $PlanPricePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PlanPrice";
    objects: {
        plan: Prisma.$SubscriptionPlanPayload<ExtArgs>;
        tenantSubscriptions: Prisma.$TenantSubscriptionPayload<ExtArgs>[];
        eventsFrom: Prisma.$TenantSubscriptionEventPayload<ExtArgs>[];
        eventsTo: Prisma.$TenantSubscriptionEventPayload<ExtArgs>[];
        providerPrices: Prisma.$PlanPriceProviderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        planId: string;
        amount: number;
        currency: $Enums.Currency;
        interval: $Enums.BillingInterval;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["planPrice"]>;
    composites: {};
};
export type PlanPriceGetPayload<S extends boolean | null | undefined | PlanPriceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PlanPricePayload, S>;
export type PlanPriceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PlanPriceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PlanPriceCountAggregateInputType | true;
};
export interface PlanPriceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PlanPrice'];
        meta: {
            name: 'PlanPrice';
        };
    };
    /**
     * Find zero or one PlanPrice that matches the filter.
     * @param {PlanPriceFindUniqueArgs} args - Arguments to find a PlanPrice
     * @example
     * // Get one PlanPrice
     * const planPrice = await prisma.planPrice.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanPriceFindUniqueArgs>(args: Prisma.SelectSubset<T, PlanPriceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one PlanPrice that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanPriceFindUniqueOrThrowArgs} args - Arguments to find a PlanPrice
     * @example
     * // Get one PlanPrice
     * const planPrice = await prisma.planPrice.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanPriceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PlanPriceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanPrice that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceFindFirstArgs} args - Arguments to find a PlanPrice
     * @example
     * // Get one PlanPrice
     * const planPrice = await prisma.planPrice.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanPriceFindFirstArgs>(args?: Prisma.SelectSubset<T, PlanPriceFindFirstArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanPrice that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceFindFirstOrThrowArgs} args - Arguments to find a PlanPrice
     * @example
     * // Get one PlanPrice
     * const planPrice = await prisma.planPrice.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanPriceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PlanPriceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more PlanPrices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlanPrices
     * const planPrices = await prisma.planPrice.findMany()
     *
     * // Get first 10 PlanPrices
     * const planPrices = await prisma.planPrice.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const planPriceWithIdOnly = await prisma.planPrice.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PlanPriceFindManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a PlanPrice.
     * @param {PlanPriceCreateArgs} args - Arguments to create a PlanPrice.
     * @example
     * // Create one PlanPrice
     * const PlanPrice = await prisma.planPrice.create({
     *   data: {
     *     // ... data to create a PlanPrice
     *   }
     * })
     *
     */
    create<T extends PlanPriceCreateArgs>(args: Prisma.SelectSubset<T, PlanPriceCreateArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many PlanPrices.
     * @param {PlanPriceCreateManyArgs} args - Arguments to create many PlanPrices.
     * @example
     * // Create many PlanPrices
     * const planPrice = await prisma.planPrice.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PlanPriceCreateManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a PlanPrice.
     * @param {PlanPriceDeleteArgs} args - Arguments to delete one PlanPrice.
     * @example
     * // Delete one PlanPrice
     * const PlanPrice = await prisma.planPrice.delete({
     *   where: {
     *     // ... filter to delete one PlanPrice
     *   }
     * })
     *
     */
    delete<T extends PlanPriceDeleteArgs>(args: Prisma.SelectSubset<T, PlanPriceDeleteArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one PlanPrice.
     * @param {PlanPriceUpdateArgs} args - Arguments to update one PlanPrice.
     * @example
     * // Update one PlanPrice
     * const planPrice = await prisma.planPrice.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PlanPriceUpdateArgs>(args: Prisma.SelectSubset<T, PlanPriceUpdateArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more PlanPrices.
     * @param {PlanPriceDeleteManyArgs} args - Arguments to filter PlanPrices to delete.
     * @example
     * // Delete a few PlanPrices
     * const { count } = await prisma.planPrice.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PlanPriceDeleteManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more PlanPrices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlanPrices
     * const planPrice = await prisma.planPrice.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PlanPriceUpdateManyArgs>(args: Prisma.SelectSubset<T, PlanPriceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one PlanPrice.
     * @param {PlanPriceUpsertArgs} args - Arguments to update or create a PlanPrice.
     * @example
     * // Update or create a PlanPrice
     * const planPrice = await prisma.planPrice.upsert({
     *   create: {
     *     // ... data to create a PlanPrice
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlanPrice we want to update
     *   }
     * })
     */
    upsert<T extends PlanPriceUpsertArgs>(args: Prisma.SelectSubset<T, PlanPriceUpsertArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of PlanPrices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceCountArgs} args - Arguments to filter PlanPrices to count.
     * @example
     * // Count the number of PlanPrices
     * const count = await prisma.planPrice.count({
     *   where: {
     *     // ... the filter for the PlanPrices we want to count
     *   }
     * })
    **/
    count<T extends PlanPriceCountArgs>(args?: Prisma.Subset<T, PlanPriceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PlanPriceCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a PlanPrice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlanPriceAggregateArgs>(args: Prisma.Subset<T, PlanPriceAggregateArgs>): Prisma.PrismaPromise<GetPlanPriceAggregateType<T>>;
    /**
     * Group by PlanPrice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PlanPriceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PlanPriceGroupByArgs['orderBy'];
    } : {
        orderBy?: PlanPriceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PlanPriceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanPriceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PlanPrice model
     */
    readonly fields: PlanPriceFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for PlanPrice.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PlanPriceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    plan<T extends Prisma.SubscriptionPlanDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubscriptionPlanDefaultArgs<ExtArgs>>): Prisma.Prisma__SubscriptionPlanClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    tenantSubscriptions<T extends Prisma.PlanPrice$tenantSubscriptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPrice$tenantSubscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    eventsFrom<T extends Prisma.PlanPrice$eventsFromArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPrice$eventsFromArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    eventsTo<T extends Prisma.PlanPrice$eventsToArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPrice$eventsToArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    providerPrices<T extends Prisma.PlanPrice$providerPricesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPrice$providerPricesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the PlanPrice model
 */
export interface PlanPriceFieldRefs {
    readonly id: Prisma.FieldRef<"PlanPrice", 'String'>;
    readonly planId: Prisma.FieldRef<"PlanPrice", 'String'>;
    readonly amount: Prisma.FieldRef<"PlanPrice", 'Int'>;
    readonly currency: Prisma.FieldRef<"PlanPrice", 'Currency'>;
    readonly interval: Prisma.FieldRef<"PlanPrice", 'BillingInterval'>;
    readonly isActive: Prisma.FieldRef<"PlanPrice", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"PlanPrice", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PlanPrice", 'DateTime'>;
}
/**
 * PlanPrice findUnique
 */
export type PlanPriceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter, which PlanPrice to fetch.
     */
    where: Prisma.PlanPriceWhereUniqueInput;
};
/**
 * PlanPrice findUniqueOrThrow
 */
export type PlanPriceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter, which PlanPrice to fetch.
     */
    where: Prisma.PlanPriceWhereUniqueInput;
};
/**
 * PlanPrice findFirst
 */
export type PlanPriceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter, which PlanPrice to fetch.
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPrices to fetch.
     */
    orderBy?: Prisma.PlanPriceOrderByWithRelationInput | Prisma.PlanPriceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanPrices.
     */
    cursor?: Prisma.PlanPriceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPrices from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPrices.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPrices.
     */
    distinct?: Prisma.PlanPriceScalarFieldEnum | Prisma.PlanPriceScalarFieldEnum[];
};
/**
 * PlanPrice findFirstOrThrow
 */
export type PlanPriceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter, which PlanPrice to fetch.
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPrices to fetch.
     */
    orderBy?: Prisma.PlanPriceOrderByWithRelationInput | Prisma.PlanPriceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanPrices.
     */
    cursor?: Prisma.PlanPriceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPrices from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPrices.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPrices.
     */
    distinct?: Prisma.PlanPriceScalarFieldEnum | Prisma.PlanPriceScalarFieldEnum[];
};
/**
 * PlanPrice findMany
 */
export type PlanPriceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter, which PlanPrices to fetch.
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPrices to fetch.
     */
    orderBy?: Prisma.PlanPriceOrderByWithRelationInput | Prisma.PlanPriceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PlanPrices.
     */
    cursor?: Prisma.PlanPriceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPrices from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPrices.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPrices.
     */
    distinct?: Prisma.PlanPriceScalarFieldEnum | Prisma.PlanPriceScalarFieldEnum[];
};
/**
 * PlanPrice create
 */
export type PlanPriceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * The data needed to create a PlanPrice.
     */
    data: Prisma.XOR<Prisma.PlanPriceCreateInput, Prisma.PlanPriceUncheckedCreateInput>;
};
/**
 * PlanPrice createMany
 */
export type PlanPriceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlanPrices.
     */
    data: Prisma.PlanPriceCreateManyInput | Prisma.PlanPriceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * PlanPrice update
 */
export type PlanPriceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * The data needed to update a PlanPrice.
     */
    data: Prisma.XOR<Prisma.PlanPriceUpdateInput, Prisma.PlanPriceUncheckedUpdateInput>;
    /**
     * Choose, which PlanPrice to update.
     */
    where: Prisma.PlanPriceWhereUniqueInput;
};
/**
 * PlanPrice updateMany
 */
export type PlanPriceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update PlanPrices.
     */
    data: Prisma.XOR<Prisma.PlanPriceUpdateManyMutationInput, Prisma.PlanPriceUncheckedUpdateManyInput>;
    /**
     * Filter which PlanPrices to update
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * Limit how many PlanPrices to update.
     */
    limit?: number;
};
/**
 * PlanPrice upsert
 */
export type PlanPriceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * The filter to search for the PlanPrice to update in case it exists.
     */
    where: Prisma.PlanPriceWhereUniqueInput;
    /**
     * In case the PlanPrice found by the `where` argument doesn't exist, create a new PlanPrice with this data.
     */
    create: Prisma.XOR<Prisma.PlanPriceCreateInput, Prisma.PlanPriceUncheckedCreateInput>;
    /**
     * In case the PlanPrice was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PlanPriceUpdateInput, Prisma.PlanPriceUncheckedUpdateInput>;
};
/**
 * PlanPrice delete
 */
export type PlanPriceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
    /**
     * Filter which PlanPrice to delete.
     */
    where: Prisma.PlanPriceWhereUniqueInput;
};
/**
 * PlanPrice deleteMany
 */
export type PlanPriceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanPrices to delete
     */
    where?: Prisma.PlanPriceWhereInput;
    /**
     * Limit how many PlanPrices to delete.
     */
    limit?: number;
};
/**
 * PlanPrice.tenantSubscriptions
 */
export type PlanPrice$tenantSubscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscription
     */
    select?: Prisma.TenantSubscriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscription
     */
    omit?: Prisma.TenantSubscriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionWhereInput;
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSubscriptionScalarFieldEnum | Prisma.TenantSubscriptionScalarFieldEnum[];
};
/**
 * PlanPrice.eventsFrom
 */
export type PlanPrice$eventsFromArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscriptionEvent
     */
    select?: Prisma.TenantSubscriptionEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscriptionEvent
     */
    omit?: Prisma.TenantSubscriptionEventOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionEventInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionEventWhereInput;
    orderBy?: Prisma.TenantSubscriptionEventOrderByWithRelationInput | Prisma.TenantSubscriptionEventOrderByWithRelationInput[];
    cursor?: Prisma.TenantSubscriptionEventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSubscriptionEventScalarFieldEnum | Prisma.TenantSubscriptionEventScalarFieldEnum[];
};
/**
 * PlanPrice.eventsTo
 */
export type PlanPrice$eventsToArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscriptionEvent
     */
    select?: Prisma.TenantSubscriptionEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TenantSubscriptionEvent
     */
    omit?: Prisma.TenantSubscriptionEventOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantSubscriptionEventInclude<ExtArgs> | null;
    where?: Prisma.TenantSubscriptionEventWhereInput;
    orderBy?: Prisma.TenantSubscriptionEventOrderByWithRelationInput | Prisma.TenantSubscriptionEventOrderByWithRelationInput[];
    cursor?: Prisma.TenantSubscriptionEventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TenantSubscriptionEventScalarFieldEnum | Prisma.TenantSubscriptionEventScalarFieldEnum[];
};
/**
 * PlanPrice.providerPrices
 */
export type PlanPrice$providerPricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPriceProvider
     */
    select?: Prisma.PlanPriceProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPriceProvider
     */
    omit?: Prisma.PlanPriceProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceProviderInclude<ExtArgs> | null;
    where?: Prisma.PlanPriceProviderWhereInput;
    orderBy?: Prisma.PlanPriceProviderOrderByWithRelationInput | Prisma.PlanPriceProviderOrderByWithRelationInput[];
    cursor?: Prisma.PlanPriceProviderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlanPriceProviderScalarFieldEnum | Prisma.PlanPriceProviderScalarFieldEnum[];
};
/**
 * PlanPrice without action
 */
export type PlanPriceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanPrice
     */
    select?: Prisma.PlanPriceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PlanPrice
     */
    omit?: Prisma.PlanPriceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PlanPriceInclude<ExtArgs> | null;
};
//# sourceMappingURL=PlanPrice.d.ts.map