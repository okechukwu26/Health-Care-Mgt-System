import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model PlanPriceProvider
 *
 */
export type PlanPriceProviderModel = runtime.Types.Result.DefaultSelection<Prisma.$PlanPriceProviderPayload>;
export type AggregatePlanPriceProvider = {
    _count: PlanPriceProviderCountAggregateOutputType | null;
    _min: PlanPriceProviderMinAggregateOutputType | null;
    _max: PlanPriceProviderMaxAggregateOutputType | null;
};
export type PlanPriceProviderMinAggregateOutputType = {
    id: string | null;
    planPriceId: string | null;
    provider: $Enums.PaymentProvider | null;
    providerPriceId: string | null;
    status: $Enums.PaymentProviderStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PlanPriceProviderMaxAggregateOutputType = {
    id: string | null;
    planPriceId: string | null;
    provider: $Enums.PaymentProvider | null;
    providerPriceId: string | null;
    status: $Enums.PaymentProviderStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PlanPriceProviderCountAggregateOutputType = {
    id: number;
    planPriceId: number;
    provider: number;
    providerPriceId: number;
    status: number;
    metadata: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PlanPriceProviderMinAggregateInputType = {
    id?: true;
    planPriceId?: true;
    provider?: true;
    providerPriceId?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PlanPriceProviderMaxAggregateInputType = {
    id?: true;
    planPriceId?: true;
    provider?: true;
    providerPriceId?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PlanPriceProviderCountAggregateInputType = {
    id?: true;
    planPriceId?: true;
    provider?: true;
    providerPriceId?: true;
    status?: true;
    metadata?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PlanPriceProviderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanPriceProvider to aggregate.
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPriceProviders to fetch.
     */
    orderBy?: Prisma.PlanPriceProviderOrderByWithRelationInput | Prisma.PlanPriceProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PlanPriceProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPriceProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPriceProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PlanPriceProviders
    **/
    _count?: true | PlanPriceProviderCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PlanPriceProviderMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PlanPriceProviderMaxAggregateInputType;
};
export type GetPlanPriceProviderAggregateType<T extends PlanPriceProviderAggregateArgs> = {
    [P in keyof T & keyof AggregatePlanPriceProvider]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlanPriceProvider[P]> : Prisma.GetScalarType<T[P], AggregatePlanPriceProvider[P]>;
};
export type PlanPriceProviderGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlanPriceProviderWhereInput;
    orderBy?: Prisma.PlanPriceProviderOrderByWithAggregationInput | Prisma.PlanPriceProviderOrderByWithAggregationInput[];
    by: Prisma.PlanPriceProviderScalarFieldEnum[] | Prisma.PlanPriceProviderScalarFieldEnum;
    having?: Prisma.PlanPriceProviderScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PlanPriceProviderCountAggregateInputType | true;
    _min?: PlanPriceProviderMinAggregateInputType;
    _max?: PlanPriceProviderMaxAggregateInputType;
};
export type PlanPriceProviderGroupByOutputType = {
    id: string;
    planPriceId: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status: $Enums.PaymentProviderStatus;
    metadata: runtime.JsonValue | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PlanPriceProviderCountAggregateOutputType | null;
    _min: PlanPriceProviderMinAggregateOutputType | null;
    _max: PlanPriceProviderMaxAggregateOutputType | null;
};
export type GetPlanPriceProviderGroupByPayload<T extends PlanPriceProviderGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PlanPriceProviderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PlanPriceProviderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PlanPriceProviderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PlanPriceProviderGroupByOutputType[P]>;
}>>;
export type PlanPriceProviderWhereInput = {
    AND?: Prisma.PlanPriceProviderWhereInput | Prisma.PlanPriceProviderWhereInput[];
    OR?: Prisma.PlanPriceProviderWhereInput[];
    NOT?: Prisma.PlanPriceProviderWhereInput | Prisma.PlanPriceProviderWhereInput[];
    id?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    planPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    provider?: Prisma.EnumPaymentProviderFilter<"PlanPriceProvider"> | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusFilter<"PlanPriceProvider"> | $Enums.PaymentProviderStatus;
    metadata?: Prisma.JsonNullableFilter<"PlanPriceProvider">;
    createdAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
    planPrice?: Prisma.XOR<Prisma.PlanPriceScalarRelationFilter, Prisma.PlanPriceWhereInput>;
};
export type PlanPriceProviderOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    planPrice?: Prisma.PlanPriceOrderByWithRelationInput;
    _relevance?: Prisma.PlanPriceProviderOrderByRelevanceInput;
};
export type PlanPriceProviderWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    provider_providerPriceId?: Prisma.PlanPriceProviderProviderProviderPriceIdCompoundUniqueInput;
    planPriceId_provider?: Prisma.PlanPriceProviderPlanPriceIdProviderCompoundUniqueInput;
    AND?: Prisma.PlanPriceProviderWhereInput | Prisma.PlanPriceProviderWhereInput[];
    OR?: Prisma.PlanPriceProviderWhereInput[];
    NOT?: Prisma.PlanPriceProviderWhereInput | Prisma.PlanPriceProviderWhereInput[];
    planPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    provider?: Prisma.EnumPaymentProviderFilter<"PlanPriceProvider"> | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusFilter<"PlanPriceProvider"> | $Enums.PaymentProviderStatus;
    metadata?: Prisma.JsonNullableFilter<"PlanPriceProvider">;
    createdAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
    planPrice?: Prisma.XOR<Prisma.PlanPriceScalarRelationFilter, Prisma.PlanPriceWhereInput>;
}, "id" | "provider_providerPriceId" | "planPriceId_provider">;
export type PlanPriceProviderOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PlanPriceProviderCountOrderByAggregateInput;
    _max?: Prisma.PlanPriceProviderMaxOrderByAggregateInput;
    _min?: Prisma.PlanPriceProviderMinOrderByAggregateInput;
};
export type PlanPriceProviderScalarWhereWithAggregatesInput = {
    AND?: Prisma.PlanPriceProviderScalarWhereWithAggregatesInput | Prisma.PlanPriceProviderScalarWhereWithAggregatesInput[];
    OR?: Prisma.PlanPriceProviderScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PlanPriceProviderScalarWhereWithAggregatesInput | Prisma.PlanPriceProviderScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PlanPriceProvider"> | string;
    planPriceId?: Prisma.StringWithAggregatesFilter<"PlanPriceProvider"> | string;
    provider?: Prisma.EnumPaymentProviderWithAggregatesFilter<"PlanPriceProvider"> | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringWithAggregatesFilter<"PlanPriceProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusWithAggregatesFilter<"PlanPriceProvider"> | $Enums.PaymentProviderStatus;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"PlanPriceProvider">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PlanPriceProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PlanPriceProvider"> | Date | string;
};
export type PlanPriceProviderCreateInput = {
    id?: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutProviderPricesInput;
};
export type PlanPriceProviderUncheckedCreateInput = {
    id?: string;
    planPriceId: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceProviderUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutProviderPricesNestedInput;
};
export type PlanPriceProviderUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderCreateManyInput = {
    id?: string;
    planPriceId: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceProviderUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderListRelationFilter = {
    every?: Prisma.PlanPriceProviderWhereInput;
    some?: Prisma.PlanPriceProviderWhereInput;
    none?: Prisma.PlanPriceProviderWhereInput;
};
export type PlanPriceProviderOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PlanPriceProviderOrderByRelevanceInput = {
    fields: Prisma.PlanPriceProviderOrderByRelevanceFieldEnum | Prisma.PlanPriceProviderOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PlanPriceProviderProviderProviderPriceIdCompoundUniqueInput = {
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
};
export type PlanPriceProviderPlanPriceIdProviderCompoundUniqueInput = {
    planPriceId: string;
    provider: $Enums.PaymentProvider;
};
export type PlanPriceProviderCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceProviderMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceProviderMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PlanPriceProviderCreateNestedManyWithoutPlanPriceInput = {
    create?: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput> | Prisma.PlanPriceProviderCreateWithoutPlanPriceInput[] | Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput | Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput[];
    createMany?: Prisma.PlanPriceProviderCreateManyPlanPriceInputEnvelope;
    connect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
};
export type PlanPriceProviderUncheckedCreateNestedManyWithoutPlanPriceInput = {
    create?: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput> | Prisma.PlanPriceProviderCreateWithoutPlanPriceInput[] | Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput | Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput[];
    createMany?: Prisma.PlanPriceProviderCreateManyPlanPriceInputEnvelope;
    connect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
};
export type PlanPriceProviderUpdateManyWithoutPlanPriceNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput> | Prisma.PlanPriceProviderCreateWithoutPlanPriceInput[] | Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput | Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput[];
    upsert?: Prisma.PlanPriceProviderUpsertWithWhereUniqueWithoutPlanPriceInput | Prisma.PlanPriceProviderUpsertWithWhereUniqueWithoutPlanPriceInput[];
    createMany?: Prisma.PlanPriceProviderCreateManyPlanPriceInputEnvelope;
    set?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    disconnect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    delete?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    connect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    update?: Prisma.PlanPriceProviderUpdateWithWhereUniqueWithoutPlanPriceInput | Prisma.PlanPriceProviderUpdateWithWhereUniqueWithoutPlanPriceInput[];
    updateMany?: Prisma.PlanPriceProviderUpdateManyWithWhereWithoutPlanPriceInput | Prisma.PlanPriceProviderUpdateManyWithWhereWithoutPlanPriceInput[];
    deleteMany?: Prisma.PlanPriceProviderScalarWhereInput | Prisma.PlanPriceProviderScalarWhereInput[];
};
export type PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceNestedInput = {
    create?: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput> | Prisma.PlanPriceProviderCreateWithoutPlanPriceInput[] | Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput | Prisma.PlanPriceProviderCreateOrConnectWithoutPlanPriceInput[];
    upsert?: Prisma.PlanPriceProviderUpsertWithWhereUniqueWithoutPlanPriceInput | Prisma.PlanPriceProviderUpsertWithWhereUniqueWithoutPlanPriceInput[];
    createMany?: Prisma.PlanPriceProviderCreateManyPlanPriceInputEnvelope;
    set?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    disconnect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    delete?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    connect?: Prisma.PlanPriceProviderWhereUniqueInput | Prisma.PlanPriceProviderWhereUniqueInput[];
    update?: Prisma.PlanPriceProviderUpdateWithWhereUniqueWithoutPlanPriceInput | Prisma.PlanPriceProviderUpdateWithWhereUniqueWithoutPlanPriceInput[];
    updateMany?: Prisma.PlanPriceProviderUpdateManyWithWhereWithoutPlanPriceInput | Prisma.PlanPriceProviderUpdateManyWithWhereWithoutPlanPriceInput[];
    deleteMany?: Prisma.PlanPriceProviderScalarWhereInput | Prisma.PlanPriceProviderScalarWhereInput[];
};
export type EnumPaymentProviderFieldUpdateOperationsInput = {
    set?: $Enums.PaymentProvider;
};
export type EnumPaymentProviderStatusFieldUpdateOperationsInput = {
    set?: $Enums.PaymentProviderStatus;
};
export type PlanPriceProviderCreateWithoutPlanPriceInput = {
    id?: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceProviderUncheckedCreateWithoutPlanPriceInput = {
    id?: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceProviderCreateOrConnectWithoutPlanPriceInput = {
    where: Prisma.PlanPriceProviderWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput>;
};
export type PlanPriceProviderCreateManyPlanPriceInputEnvelope = {
    data: Prisma.PlanPriceProviderCreateManyPlanPriceInput | Prisma.PlanPriceProviderCreateManyPlanPriceInput[];
    skipDuplicates?: boolean;
};
export type PlanPriceProviderUpsertWithWhereUniqueWithoutPlanPriceInput = {
    where: Prisma.PlanPriceProviderWhereUniqueInput;
    update: Prisma.XOR<Prisma.PlanPriceProviderUpdateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedUpdateWithoutPlanPriceInput>;
    create: Prisma.XOR<Prisma.PlanPriceProviderCreateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedCreateWithoutPlanPriceInput>;
};
export type PlanPriceProviderUpdateWithWhereUniqueWithoutPlanPriceInput = {
    where: Prisma.PlanPriceProviderWhereUniqueInput;
    data: Prisma.XOR<Prisma.PlanPriceProviderUpdateWithoutPlanPriceInput, Prisma.PlanPriceProviderUncheckedUpdateWithoutPlanPriceInput>;
};
export type PlanPriceProviderUpdateManyWithWhereWithoutPlanPriceInput = {
    where: Prisma.PlanPriceProviderScalarWhereInput;
    data: Prisma.XOR<Prisma.PlanPriceProviderUpdateManyMutationInput, Prisma.PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceInput>;
};
export type PlanPriceProviderScalarWhereInput = {
    AND?: Prisma.PlanPriceProviderScalarWhereInput | Prisma.PlanPriceProviderScalarWhereInput[];
    OR?: Prisma.PlanPriceProviderScalarWhereInput[];
    NOT?: Prisma.PlanPriceProviderScalarWhereInput | Prisma.PlanPriceProviderScalarWhereInput[];
    id?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    planPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    provider?: Prisma.EnumPaymentProviderFilter<"PlanPriceProvider"> | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFilter<"PlanPriceProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusFilter<"PlanPriceProvider"> | $Enums.PaymentProviderStatus;
    metadata?: Prisma.JsonNullableFilter<"PlanPriceProvider">;
    createdAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PlanPriceProvider"> | Date | string;
};
export type PlanPriceProviderCreateManyPlanPriceInput = {
    id?: string;
    provider: $Enums.PaymentProvider;
    providerPriceId: string;
    status?: $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PlanPriceProviderUpdateWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderUncheckedUpdateWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderUncheckedUpdateManyWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PlanPriceProviderSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    planPriceId?: boolean;
    provider?: boolean;
    providerPriceId?: boolean;
    status?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    planPrice?: boolean | Prisma.PlanPriceDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["planPriceProvider"]>;
export type PlanPriceProviderSelectScalar = {
    id?: boolean;
    planPriceId?: boolean;
    provider?: boolean;
    providerPriceId?: boolean;
    status?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PlanPriceProviderOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "planPriceId" | "provider" | "providerPriceId" | "status" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["planPriceProvider"]>;
export type PlanPriceProviderInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    planPrice?: boolean | Prisma.PlanPriceDefaultArgs<ExtArgs>;
};
export type $PlanPriceProviderPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PlanPriceProvider";
    objects: {
        planPrice: Prisma.$PlanPricePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        planPriceId: string;
        provider: $Enums.PaymentProvider;
        providerPriceId: string;
        status: $Enums.PaymentProviderStatus;
        metadata: runtime.JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["planPriceProvider"]>;
    composites: {};
};
export type PlanPriceProviderGetPayload<S extends boolean | null | undefined | PlanPriceProviderDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload, S>;
export type PlanPriceProviderCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PlanPriceProviderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PlanPriceProviderCountAggregateInputType | true;
};
export interface PlanPriceProviderDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PlanPriceProvider'];
        meta: {
            name: 'PlanPriceProvider';
        };
    };
    /**
     * Find zero or one PlanPriceProvider that matches the filter.
     * @param {PlanPriceProviderFindUniqueArgs} args - Arguments to find a PlanPriceProvider
     * @example
     * // Get one PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanPriceProviderFindUniqueArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one PlanPriceProvider that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanPriceProviderFindUniqueOrThrowArgs} args - Arguments to find a PlanPriceProvider
     * @example
     * // Get one PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanPriceProviderFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanPriceProvider that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderFindFirstArgs} args - Arguments to find a PlanPriceProvider
     * @example
     * // Get one PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanPriceProviderFindFirstArgs>(args?: Prisma.SelectSubset<T, PlanPriceProviderFindFirstArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PlanPriceProvider that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderFindFirstOrThrowArgs} args - Arguments to find a PlanPriceProvider
     * @example
     * // Get one PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanPriceProviderFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PlanPriceProviderFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more PlanPriceProviders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlanPriceProviders
     * const planPriceProviders = await prisma.planPriceProvider.findMany()
     *
     * // Get first 10 PlanPriceProviders
     * const planPriceProviders = await prisma.planPriceProvider.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const planPriceProviderWithIdOnly = await prisma.planPriceProvider.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PlanPriceProviderFindManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceProviderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a PlanPriceProvider.
     * @param {PlanPriceProviderCreateArgs} args - Arguments to create a PlanPriceProvider.
     * @example
     * // Create one PlanPriceProvider
     * const PlanPriceProvider = await prisma.planPriceProvider.create({
     *   data: {
     *     // ... data to create a PlanPriceProvider
     *   }
     * })
     *
     */
    create<T extends PlanPriceProviderCreateArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderCreateArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many PlanPriceProviders.
     * @param {PlanPriceProviderCreateManyArgs} args - Arguments to create many PlanPriceProviders.
     * @example
     * // Create many PlanPriceProviders
     * const planPriceProvider = await prisma.planPriceProvider.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PlanPriceProviderCreateManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceProviderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a PlanPriceProvider.
     * @param {PlanPriceProviderDeleteArgs} args - Arguments to delete one PlanPriceProvider.
     * @example
     * // Delete one PlanPriceProvider
     * const PlanPriceProvider = await prisma.planPriceProvider.delete({
     *   where: {
     *     // ... filter to delete one PlanPriceProvider
     *   }
     * })
     *
     */
    delete<T extends PlanPriceProviderDeleteArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderDeleteArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one PlanPriceProvider.
     * @param {PlanPriceProviderUpdateArgs} args - Arguments to update one PlanPriceProvider.
     * @example
     * // Update one PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PlanPriceProviderUpdateArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderUpdateArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more PlanPriceProviders.
     * @param {PlanPriceProviderDeleteManyArgs} args - Arguments to filter PlanPriceProviders to delete.
     * @example
     * // Delete a few PlanPriceProviders
     * const { count } = await prisma.planPriceProvider.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PlanPriceProviderDeleteManyArgs>(args?: Prisma.SelectSubset<T, PlanPriceProviderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more PlanPriceProviders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlanPriceProviders
     * const planPriceProvider = await prisma.planPriceProvider.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PlanPriceProviderUpdateManyArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one PlanPriceProvider.
     * @param {PlanPriceProviderUpsertArgs} args - Arguments to update or create a PlanPriceProvider.
     * @example
     * // Update or create a PlanPriceProvider
     * const planPriceProvider = await prisma.planPriceProvider.upsert({
     *   create: {
     *     // ... data to create a PlanPriceProvider
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlanPriceProvider we want to update
     *   }
     * })
     */
    upsert<T extends PlanPriceProviderUpsertArgs>(args: Prisma.SelectSubset<T, PlanPriceProviderUpsertArgs<ExtArgs>>): Prisma.Prisma__PlanPriceProviderClient<runtime.Types.Result.GetResult<Prisma.$PlanPriceProviderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of PlanPriceProviders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderCountArgs} args - Arguments to filter PlanPriceProviders to count.
     * @example
     * // Count the number of PlanPriceProviders
     * const count = await prisma.planPriceProvider.count({
     *   where: {
     *     // ... the filter for the PlanPriceProviders we want to count
     *   }
     * })
    **/
    count<T extends PlanPriceProviderCountArgs>(args?: Prisma.Subset<T, PlanPriceProviderCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PlanPriceProviderCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a PlanPriceProvider.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlanPriceProviderAggregateArgs>(args: Prisma.Subset<T, PlanPriceProviderAggregateArgs>): Prisma.PrismaPromise<GetPlanPriceProviderAggregateType<T>>;
    /**
     * Group by PlanPriceProvider.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanPriceProviderGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PlanPriceProviderGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PlanPriceProviderGroupByArgs['orderBy'];
    } : {
        orderBy?: PlanPriceProviderGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PlanPriceProviderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanPriceProviderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PlanPriceProvider model
     */
    readonly fields: PlanPriceProviderFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for PlanPriceProvider.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PlanPriceProviderClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    planPrice<T extends Prisma.PlanPriceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPriceDefaultArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the PlanPriceProvider model
 */
export interface PlanPriceProviderFieldRefs {
    readonly id: Prisma.FieldRef<"PlanPriceProvider", 'String'>;
    readonly planPriceId: Prisma.FieldRef<"PlanPriceProvider", 'String'>;
    readonly provider: Prisma.FieldRef<"PlanPriceProvider", 'PaymentProvider'>;
    readonly providerPriceId: Prisma.FieldRef<"PlanPriceProvider", 'String'>;
    readonly status: Prisma.FieldRef<"PlanPriceProvider", 'PaymentProviderStatus'>;
    readonly metadata: Prisma.FieldRef<"PlanPriceProvider", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"PlanPriceProvider", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PlanPriceProvider", 'DateTime'>;
}
/**
 * PlanPriceProvider findUnique
 */
export type PlanPriceProviderFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which PlanPriceProvider to fetch.
     */
    where: Prisma.PlanPriceProviderWhereUniqueInput;
};
/**
 * PlanPriceProvider findUniqueOrThrow
 */
export type PlanPriceProviderFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which PlanPriceProvider to fetch.
     */
    where: Prisma.PlanPriceProviderWhereUniqueInput;
};
/**
 * PlanPriceProvider findFirst
 */
export type PlanPriceProviderFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which PlanPriceProvider to fetch.
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPriceProviders to fetch.
     */
    orderBy?: Prisma.PlanPriceProviderOrderByWithRelationInput | Prisma.PlanPriceProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanPriceProviders.
     */
    cursor?: Prisma.PlanPriceProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPriceProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPriceProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPriceProviders.
     */
    distinct?: Prisma.PlanPriceProviderScalarFieldEnum | Prisma.PlanPriceProviderScalarFieldEnum[];
};
/**
 * PlanPriceProvider findFirstOrThrow
 */
export type PlanPriceProviderFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which PlanPriceProvider to fetch.
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPriceProviders to fetch.
     */
    orderBy?: Prisma.PlanPriceProviderOrderByWithRelationInput | Prisma.PlanPriceProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PlanPriceProviders.
     */
    cursor?: Prisma.PlanPriceProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPriceProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPriceProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPriceProviders.
     */
    distinct?: Prisma.PlanPriceProviderScalarFieldEnum | Prisma.PlanPriceProviderScalarFieldEnum[];
};
/**
 * PlanPriceProvider findMany
 */
export type PlanPriceProviderFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which PlanPriceProviders to fetch.
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PlanPriceProviders to fetch.
     */
    orderBy?: Prisma.PlanPriceProviderOrderByWithRelationInput | Prisma.PlanPriceProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PlanPriceProviders.
     */
    cursor?: Prisma.PlanPriceProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PlanPriceProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PlanPriceProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PlanPriceProviders.
     */
    distinct?: Prisma.PlanPriceProviderScalarFieldEnum | Prisma.PlanPriceProviderScalarFieldEnum[];
};
/**
 * PlanPriceProvider create
 */
export type PlanPriceProviderCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a PlanPriceProvider.
     */
    data: Prisma.XOR<Prisma.PlanPriceProviderCreateInput, Prisma.PlanPriceProviderUncheckedCreateInput>;
};
/**
 * PlanPriceProvider createMany
 */
export type PlanPriceProviderCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlanPriceProviders.
     */
    data: Prisma.PlanPriceProviderCreateManyInput | Prisma.PlanPriceProviderCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * PlanPriceProvider update
 */
export type PlanPriceProviderUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a PlanPriceProvider.
     */
    data: Prisma.XOR<Prisma.PlanPriceProviderUpdateInput, Prisma.PlanPriceProviderUncheckedUpdateInput>;
    /**
     * Choose, which PlanPriceProvider to update.
     */
    where: Prisma.PlanPriceProviderWhereUniqueInput;
};
/**
 * PlanPriceProvider updateMany
 */
export type PlanPriceProviderUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update PlanPriceProviders.
     */
    data: Prisma.XOR<Prisma.PlanPriceProviderUpdateManyMutationInput, Prisma.PlanPriceProviderUncheckedUpdateManyInput>;
    /**
     * Filter which PlanPriceProviders to update
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * Limit how many PlanPriceProviders to update.
     */
    limit?: number;
};
/**
 * PlanPriceProvider upsert
 */
export type PlanPriceProviderUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the PlanPriceProvider to update in case it exists.
     */
    where: Prisma.PlanPriceProviderWhereUniqueInput;
    /**
     * In case the PlanPriceProvider found by the `where` argument doesn't exist, create a new PlanPriceProvider with this data.
     */
    create: Prisma.XOR<Prisma.PlanPriceProviderCreateInput, Prisma.PlanPriceProviderUncheckedCreateInput>;
    /**
     * In case the PlanPriceProvider was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PlanPriceProviderUpdateInput, Prisma.PlanPriceProviderUncheckedUpdateInput>;
};
/**
 * PlanPriceProvider delete
 */
export type PlanPriceProviderDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which PlanPriceProvider to delete.
     */
    where: Prisma.PlanPriceProviderWhereUniqueInput;
};
/**
 * PlanPriceProvider deleteMany
 */
export type PlanPriceProviderDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PlanPriceProviders to delete
     */
    where?: Prisma.PlanPriceProviderWhereInput;
    /**
     * Limit how many PlanPriceProviders to delete.
     */
    limit?: number;
};
/**
 * PlanPriceProvider without action
 */
export type PlanPriceProviderDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=PlanPriceProvider.d.ts.map