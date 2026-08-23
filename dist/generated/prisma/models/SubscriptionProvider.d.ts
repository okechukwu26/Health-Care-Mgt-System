import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model SubscriptionProvider
 *
 */
export type SubscriptionProviderModel = runtime.Types.Result.DefaultSelection<Prisma.$SubscriptionProviderPayload>;
export type AggregateSubscriptionProvider = {
    _count: SubscriptionProviderCountAggregateOutputType | null;
    _min: SubscriptionProviderMinAggregateOutputType | null;
    _max: SubscriptionProviderMaxAggregateOutputType | null;
};
export type SubscriptionProviderMinAggregateOutputType = {
    id: string | null;
    subscriptionId: string | null;
    authorizationCode: string | null;
    provider: $Enums.PaymentProvider | null;
    providerSubscriptionId: string | null;
    status: $Enums.PaymentProviderStatus | null;
    providerCustomerId: string | null;
    providerPriceId: string | null;
    paymentMethodId: string | null;
    cardBrand: string | null;
    cardLast4: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SubscriptionProviderMaxAggregateOutputType = {
    id: string | null;
    subscriptionId: string | null;
    authorizationCode: string | null;
    provider: $Enums.PaymentProvider | null;
    providerSubscriptionId: string | null;
    status: $Enums.PaymentProviderStatus | null;
    providerCustomerId: string | null;
    providerPriceId: string | null;
    paymentMethodId: string | null;
    cardBrand: string | null;
    cardLast4: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SubscriptionProviderCountAggregateOutputType = {
    id: number;
    subscriptionId: number;
    authorizationCode: number;
    provider: number;
    providerSubscriptionId: number;
    status: number;
    providerCustomerId: number;
    providerPriceId: number;
    paymentMethodId: number;
    cardBrand: number;
    cardLast4: number;
    metadata: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SubscriptionProviderMinAggregateInputType = {
    id?: true;
    subscriptionId?: true;
    authorizationCode?: true;
    provider?: true;
    providerSubscriptionId?: true;
    status?: true;
    providerCustomerId?: true;
    providerPriceId?: true;
    paymentMethodId?: true;
    cardBrand?: true;
    cardLast4?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SubscriptionProviderMaxAggregateInputType = {
    id?: true;
    subscriptionId?: true;
    authorizationCode?: true;
    provider?: true;
    providerSubscriptionId?: true;
    status?: true;
    providerCustomerId?: true;
    providerPriceId?: true;
    paymentMethodId?: true;
    cardBrand?: true;
    cardLast4?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SubscriptionProviderCountAggregateInputType = {
    id?: true;
    subscriptionId?: true;
    authorizationCode?: true;
    provider?: true;
    providerSubscriptionId?: true;
    status?: true;
    providerCustomerId?: true;
    providerPriceId?: true;
    paymentMethodId?: true;
    cardBrand?: true;
    cardLast4?: true;
    metadata?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SubscriptionProviderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SubscriptionProvider to aggregate.
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubscriptionProviders to fetch.
     */
    orderBy?: Prisma.SubscriptionProviderOrderByWithRelationInput | Prisma.SubscriptionProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SubscriptionProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubscriptionProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubscriptionProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SubscriptionProviders
    **/
    _count?: true | SubscriptionProviderCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SubscriptionProviderMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SubscriptionProviderMaxAggregateInputType;
};
export type GetSubscriptionProviderAggregateType<T extends SubscriptionProviderAggregateArgs> = {
    [P in keyof T & keyof AggregateSubscriptionProvider]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSubscriptionProvider[P]> : Prisma.GetScalarType<T[P], AggregateSubscriptionProvider[P]>;
};
export type SubscriptionProviderGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubscriptionProviderWhereInput;
    orderBy?: Prisma.SubscriptionProviderOrderByWithAggregationInput | Prisma.SubscriptionProviderOrderByWithAggregationInput[];
    by: Prisma.SubscriptionProviderScalarFieldEnum[] | Prisma.SubscriptionProviderScalarFieldEnum;
    having?: Prisma.SubscriptionProviderScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SubscriptionProviderCountAggregateInputType | true;
    _min?: SubscriptionProviderMinAggregateInputType;
    _max?: SubscriptionProviderMaxAggregateInputType;
};
export type SubscriptionProviderGroupByOutputType = {
    id: string;
    subscriptionId: string;
    authorizationCode: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status: $Enums.PaymentProviderStatus;
    providerCustomerId: string | null;
    providerPriceId: string | null;
    paymentMethodId: string | null;
    cardBrand: string | null;
    cardLast4: string | null;
    metadata: runtime.JsonValue | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SubscriptionProviderCountAggregateOutputType | null;
    _min: SubscriptionProviderMinAggregateOutputType | null;
    _max: SubscriptionProviderMaxAggregateOutputType | null;
};
export type GetSubscriptionProviderGroupByPayload<T extends SubscriptionProviderGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SubscriptionProviderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SubscriptionProviderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SubscriptionProviderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SubscriptionProviderGroupByOutputType[P]>;
}>>;
export type SubscriptionProviderWhereInput = {
    AND?: Prisma.SubscriptionProviderWhereInput | Prisma.SubscriptionProviderWhereInput[];
    OR?: Prisma.SubscriptionProviderWhereInput[];
    NOT?: Prisma.SubscriptionProviderWhereInput | Prisma.SubscriptionProviderWhereInput[];
    id?: Prisma.StringFilter<"SubscriptionProvider"> | string;
    subscriptionId?: Prisma.StringFilter<"SubscriptionProvider"> | string;
    authorizationCode?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    provider?: Prisma.EnumPaymentProviderFilter<"SubscriptionProvider"> | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFilter<"SubscriptionProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusFilter<"SubscriptionProvider"> | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    providerPriceId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    paymentMethodId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    cardBrand?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    cardLast4?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"SubscriptionProvider">;
    createdAt?: Prisma.DateTimeFilter<"SubscriptionProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SubscriptionProvider"> | Date | string;
    subscription?: Prisma.XOR<Prisma.TenantSubscriptionScalarRelationFilter, Prisma.TenantSubscriptionWhereInput>;
};
export type SubscriptionProviderOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    authorizationCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerSubscriptionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerCustomerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    paymentMethodId?: Prisma.SortOrderInput | Prisma.SortOrder;
    cardBrand?: Prisma.SortOrderInput | Prisma.SortOrder;
    cardLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    subscription?: Prisma.TenantSubscriptionOrderByWithRelationInput;
    _relevance?: Prisma.SubscriptionProviderOrderByRelevanceInput;
};
export type SubscriptionProviderWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    subscriptionId?: string;
    provider_providerSubscriptionId?: Prisma.SubscriptionProviderProviderProviderSubscriptionIdCompoundUniqueInput;
    AND?: Prisma.SubscriptionProviderWhereInput | Prisma.SubscriptionProviderWhereInput[];
    OR?: Prisma.SubscriptionProviderWhereInput[];
    NOT?: Prisma.SubscriptionProviderWhereInput | Prisma.SubscriptionProviderWhereInput[];
    authorizationCode?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    provider?: Prisma.EnumPaymentProviderFilter<"SubscriptionProvider"> | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFilter<"SubscriptionProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusFilter<"SubscriptionProvider"> | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    providerPriceId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    paymentMethodId?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    cardBrand?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    cardLast4?: Prisma.StringNullableFilter<"SubscriptionProvider"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"SubscriptionProvider">;
    createdAt?: Prisma.DateTimeFilter<"SubscriptionProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SubscriptionProvider"> | Date | string;
    subscription?: Prisma.XOR<Prisma.TenantSubscriptionScalarRelationFilter, Prisma.TenantSubscriptionWhereInput>;
}, "id" | "subscriptionId" | "provider_providerSubscriptionId">;
export type SubscriptionProviderOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    authorizationCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerSubscriptionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerCustomerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    paymentMethodId?: Prisma.SortOrderInput | Prisma.SortOrder;
    cardBrand?: Prisma.SortOrderInput | Prisma.SortOrder;
    cardLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SubscriptionProviderCountOrderByAggregateInput;
    _max?: Prisma.SubscriptionProviderMaxOrderByAggregateInput;
    _min?: Prisma.SubscriptionProviderMinOrderByAggregateInput;
};
export type SubscriptionProviderScalarWhereWithAggregatesInput = {
    AND?: Prisma.SubscriptionProviderScalarWhereWithAggregatesInput | Prisma.SubscriptionProviderScalarWhereWithAggregatesInput[];
    OR?: Prisma.SubscriptionProviderScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SubscriptionProviderScalarWhereWithAggregatesInput | Prisma.SubscriptionProviderScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SubscriptionProvider"> | string;
    subscriptionId?: Prisma.StringWithAggregatesFilter<"SubscriptionProvider"> | string;
    authorizationCode?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    provider?: Prisma.EnumPaymentProviderWithAggregatesFilter<"SubscriptionProvider"> | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringWithAggregatesFilter<"SubscriptionProvider"> | string;
    status?: Prisma.EnumPaymentProviderStatusWithAggregatesFilter<"SubscriptionProvider"> | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    providerPriceId?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    paymentMethodId?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    cardBrand?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    cardLast4?: Prisma.StringNullableWithAggregatesFilter<"SubscriptionProvider"> | string | null;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"SubscriptionProvider">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SubscriptionProvider"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SubscriptionProvider"> | Date | string;
};
export type SubscriptionProviderCreateInput = {
    id?: string;
    authorizationCode?: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status?: $Enums.PaymentProviderStatus;
    providerCustomerId?: string | null;
    providerPriceId?: string | null;
    paymentMethodId?: string | null;
    cardBrand?: string | null;
    cardLast4?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subscription: Prisma.TenantSubscriptionCreateNestedOneWithoutProviderSubscriptionInput;
};
export type SubscriptionProviderUncheckedCreateInput = {
    id?: string;
    subscriptionId: string;
    authorizationCode?: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status?: $Enums.PaymentProviderStatus;
    providerCustomerId?: string | null;
    providerPriceId?: string | null;
    paymentMethodId?: string | null;
    cardBrand?: string | null;
    cardLast4?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubscriptionProviderUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscription?: Prisma.TenantSubscriptionUpdateOneRequiredWithoutProviderSubscriptionNestedInput;
};
export type SubscriptionProviderUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriptionProviderCreateManyInput = {
    id?: string;
    subscriptionId: string;
    authorizationCode?: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status?: $Enums.PaymentProviderStatus;
    providerCustomerId?: string | null;
    providerPriceId?: string | null;
    paymentMethodId?: string | null;
    cardBrand?: string | null;
    cardLast4?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubscriptionProviderUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriptionProviderUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriptionProviderNullableScalarRelationFilter = {
    is?: Prisma.SubscriptionProviderWhereInput | null;
    isNot?: Prisma.SubscriptionProviderWhereInput | null;
};
export type SubscriptionProviderOrderByRelevanceInput = {
    fields: Prisma.SubscriptionProviderOrderByRelevanceFieldEnum | Prisma.SubscriptionProviderOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type SubscriptionProviderProviderProviderSubscriptionIdCompoundUniqueInput = {
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
};
export type SubscriptionProviderCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    authorizationCode?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerSubscriptionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerCustomerId?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    paymentMethodId?: Prisma.SortOrder;
    cardBrand?: Prisma.SortOrder;
    cardLast4?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubscriptionProviderMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    authorizationCode?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerSubscriptionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerCustomerId?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    paymentMethodId?: Prisma.SortOrder;
    cardBrand?: Prisma.SortOrder;
    cardLast4?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubscriptionProviderMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    authorizationCode?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerSubscriptionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerCustomerId?: Prisma.SortOrder;
    providerPriceId?: Prisma.SortOrder;
    paymentMethodId?: Prisma.SortOrder;
    cardBrand?: Prisma.SortOrder;
    cardLast4?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubscriptionProviderCreateNestedOneWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
    connectOrCreate?: Prisma.SubscriptionProviderCreateOrConnectWithoutSubscriptionInput;
    connect?: Prisma.SubscriptionProviderWhereUniqueInput;
};
export type SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
    connectOrCreate?: Prisma.SubscriptionProviderCreateOrConnectWithoutSubscriptionInput;
    connect?: Prisma.SubscriptionProviderWhereUniqueInput;
};
export type SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
    connectOrCreate?: Prisma.SubscriptionProviderCreateOrConnectWithoutSubscriptionInput;
    upsert?: Prisma.SubscriptionProviderUpsertWithoutSubscriptionInput;
    disconnect?: Prisma.SubscriptionProviderWhereInput | boolean;
    delete?: Prisma.SubscriptionProviderWhereInput | boolean;
    connect?: Prisma.SubscriptionProviderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubscriptionProviderUpdateToOneWithWhereWithoutSubscriptionInput, Prisma.SubscriptionProviderUpdateWithoutSubscriptionInput>, Prisma.SubscriptionProviderUncheckedUpdateWithoutSubscriptionInput>;
};
export type SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
    connectOrCreate?: Prisma.SubscriptionProviderCreateOrConnectWithoutSubscriptionInput;
    upsert?: Prisma.SubscriptionProviderUpsertWithoutSubscriptionInput;
    disconnect?: Prisma.SubscriptionProviderWhereInput | boolean;
    delete?: Prisma.SubscriptionProviderWhereInput | boolean;
    connect?: Prisma.SubscriptionProviderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubscriptionProviderUpdateToOneWithWhereWithoutSubscriptionInput, Prisma.SubscriptionProviderUpdateWithoutSubscriptionInput>, Prisma.SubscriptionProviderUncheckedUpdateWithoutSubscriptionInput>;
};
export type SubscriptionProviderCreateWithoutSubscriptionInput = {
    id?: string;
    authorizationCode?: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status?: $Enums.PaymentProviderStatus;
    providerCustomerId?: string | null;
    providerPriceId?: string | null;
    paymentMethodId?: string | null;
    cardBrand?: string | null;
    cardLast4?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubscriptionProviderUncheckedCreateWithoutSubscriptionInput = {
    id?: string;
    authorizationCode?: string | null;
    provider: $Enums.PaymentProvider;
    providerSubscriptionId: string;
    status?: $Enums.PaymentProviderStatus;
    providerCustomerId?: string | null;
    providerPriceId?: string | null;
    paymentMethodId?: string | null;
    cardBrand?: string | null;
    cardLast4?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubscriptionProviderCreateOrConnectWithoutSubscriptionInput = {
    where: Prisma.SubscriptionProviderWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
};
export type SubscriptionProviderUpsertWithoutSubscriptionInput = {
    update: Prisma.XOR<Prisma.SubscriptionProviderUpdateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedUpdateWithoutSubscriptionInput>;
    create: Prisma.XOR<Prisma.SubscriptionProviderCreateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedCreateWithoutSubscriptionInput>;
    where?: Prisma.SubscriptionProviderWhereInput;
};
export type SubscriptionProviderUpdateToOneWithWhereWithoutSubscriptionInput = {
    where?: Prisma.SubscriptionProviderWhereInput;
    data: Prisma.XOR<Prisma.SubscriptionProviderUpdateWithoutSubscriptionInput, Prisma.SubscriptionProviderUncheckedUpdateWithoutSubscriptionInput>;
};
export type SubscriptionProviderUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriptionProviderUncheckedUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorizationCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    providerSubscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPaymentProviderStatusFieldUpdateOperationsInput | $Enums.PaymentProviderStatus;
    providerCustomerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentMethodId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardBrand?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cardLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubscriptionProviderSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subscriptionId?: boolean;
    authorizationCode?: boolean;
    provider?: boolean;
    providerSubscriptionId?: boolean;
    status?: boolean;
    providerCustomerId?: boolean;
    providerPriceId?: boolean;
    paymentMethodId?: boolean;
    cardBrand?: boolean;
    cardLast4?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    subscription?: boolean | Prisma.TenantSubscriptionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["subscriptionProvider"]>;
export type SubscriptionProviderSelectScalar = {
    id?: boolean;
    subscriptionId?: boolean;
    authorizationCode?: boolean;
    provider?: boolean;
    providerSubscriptionId?: boolean;
    status?: boolean;
    providerCustomerId?: boolean;
    providerPriceId?: boolean;
    paymentMethodId?: boolean;
    cardBrand?: boolean;
    cardLast4?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SubscriptionProviderOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "subscriptionId" | "authorizationCode" | "provider" | "providerSubscriptionId" | "status" | "providerCustomerId" | "providerPriceId" | "paymentMethodId" | "cardBrand" | "cardLast4" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["subscriptionProvider"]>;
export type SubscriptionProviderInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subscription?: boolean | Prisma.TenantSubscriptionDefaultArgs<ExtArgs>;
};
export type $SubscriptionProviderPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SubscriptionProvider";
    objects: {
        subscription: Prisma.$TenantSubscriptionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        subscriptionId: string;
        authorizationCode: string | null;
        provider: $Enums.PaymentProvider;
        /**
         * *
         *    * Provider's subscription ID.
         *    * Stripe:
         *    * sub_xxx
         *    * Paystack:
         *    * subscription_code
         *    * Flutterwave:
         *    * subscription ID
         */
        providerSubscriptionId: string;
        status: $Enums.PaymentProviderStatus;
        /**
         * *
         *    * Provider customer identifier.
         *    * Stripe:
         *    * cus_xxx
         *    * Paystack:
         *    * customer_code
         *    * Flutterwave:
         *    * customer identifier
         */
        providerCustomerId: string | null;
        providerPriceId: string | null;
        /**
         * *
         *    * Payment method display information only.
         */
        paymentMethodId: string | null;
        cardBrand: string | null;
        cardLast4: string | null;
        metadata: runtime.JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["subscriptionProvider"]>;
    composites: {};
};
export type SubscriptionProviderGetPayload<S extends boolean | null | undefined | SubscriptionProviderDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload, S>;
export type SubscriptionProviderCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SubscriptionProviderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SubscriptionProviderCountAggregateInputType | true;
};
export interface SubscriptionProviderDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SubscriptionProvider'];
        meta: {
            name: 'SubscriptionProvider';
        };
    };
    /**
     * Find zero or one SubscriptionProvider that matches the filter.
     * @param {SubscriptionProviderFindUniqueArgs} args - Arguments to find a SubscriptionProvider
     * @example
     * // Get one SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubscriptionProviderFindUniqueArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SubscriptionProvider that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubscriptionProviderFindUniqueOrThrowArgs} args - Arguments to find a SubscriptionProvider
     * @example
     * // Get one SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubscriptionProviderFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SubscriptionProvider that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderFindFirstArgs} args - Arguments to find a SubscriptionProvider
     * @example
     * // Get one SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubscriptionProviderFindFirstArgs>(args?: Prisma.SelectSubset<T, SubscriptionProviderFindFirstArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SubscriptionProvider that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderFindFirstOrThrowArgs} args - Arguments to find a SubscriptionProvider
     * @example
     * // Get one SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubscriptionProviderFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SubscriptionProviderFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SubscriptionProviders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SubscriptionProviders
     * const subscriptionProviders = await prisma.subscriptionProvider.findMany()
     *
     * // Get first 10 SubscriptionProviders
     * const subscriptionProviders = await prisma.subscriptionProvider.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const subscriptionProviderWithIdOnly = await prisma.subscriptionProvider.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SubscriptionProviderFindManyArgs>(args?: Prisma.SelectSubset<T, SubscriptionProviderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SubscriptionProvider.
     * @param {SubscriptionProviderCreateArgs} args - Arguments to create a SubscriptionProvider.
     * @example
     * // Create one SubscriptionProvider
     * const SubscriptionProvider = await prisma.subscriptionProvider.create({
     *   data: {
     *     // ... data to create a SubscriptionProvider
     *   }
     * })
     *
     */
    create<T extends SubscriptionProviderCreateArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderCreateArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SubscriptionProviders.
     * @param {SubscriptionProviderCreateManyArgs} args - Arguments to create many SubscriptionProviders.
     * @example
     * // Create many SubscriptionProviders
     * const subscriptionProvider = await prisma.subscriptionProvider.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SubscriptionProviderCreateManyArgs>(args?: Prisma.SelectSubset<T, SubscriptionProviderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a SubscriptionProvider.
     * @param {SubscriptionProviderDeleteArgs} args - Arguments to delete one SubscriptionProvider.
     * @example
     * // Delete one SubscriptionProvider
     * const SubscriptionProvider = await prisma.subscriptionProvider.delete({
     *   where: {
     *     // ... filter to delete one SubscriptionProvider
     *   }
     * })
     *
     */
    delete<T extends SubscriptionProviderDeleteArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderDeleteArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SubscriptionProvider.
     * @param {SubscriptionProviderUpdateArgs} args - Arguments to update one SubscriptionProvider.
     * @example
     * // Update one SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SubscriptionProviderUpdateArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderUpdateArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SubscriptionProviders.
     * @param {SubscriptionProviderDeleteManyArgs} args - Arguments to filter SubscriptionProviders to delete.
     * @example
     * // Delete a few SubscriptionProviders
     * const { count } = await prisma.subscriptionProvider.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SubscriptionProviderDeleteManyArgs>(args?: Prisma.SelectSubset<T, SubscriptionProviderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SubscriptionProviders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SubscriptionProviders
     * const subscriptionProvider = await prisma.subscriptionProvider.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SubscriptionProviderUpdateManyArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one SubscriptionProvider.
     * @param {SubscriptionProviderUpsertArgs} args - Arguments to update or create a SubscriptionProvider.
     * @example
     * // Update or create a SubscriptionProvider
     * const subscriptionProvider = await prisma.subscriptionProvider.upsert({
     *   create: {
     *     // ... data to create a SubscriptionProvider
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SubscriptionProvider we want to update
     *   }
     * })
     */
    upsert<T extends SubscriptionProviderUpsertArgs>(args: Prisma.SelectSubset<T, SubscriptionProviderUpsertArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SubscriptionProviders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderCountArgs} args - Arguments to filter SubscriptionProviders to count.
     * @example
     * // Count the number of SubscriptionProviders
     * const count = await prisma.subscriptionProvider.count({
     *   where: {
     *     // ... the filter for the SubscriptionProviders we want to count
     *   }
     * })
    **/
    count<T extends SubscriptionProviderCountArgs>(args?: Prisma.Subset<T, SubscriptionProviderCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SubscriptionProviderCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SubscriptionProvider.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SubscriptionProviderAggregateArgs>(args: Prisma.Subset<T, SubscriptionProviderAggregateArgs>): Prisma.PrismaPromise<GetSubscriptionProviderAggregateType<T>>;
    /**
     * Group by SubscriptionProvider.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionProviderGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SubscriptionProviderGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SubscriptionProviderGroupByArgs['orderBy'];
    } : {
        orderBy?: SubscriptionProviderGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SubscriptionProviderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubscriptionProviderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SubscriptionProvider model
     */
    readonly fields: SubscriptionProviderFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SubscriptionProvider.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SubscriptionProviderClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subscription<T extends Prisma.TenantSubscriptionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscriptionDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the SubscriptionProvider model
 */
export interface SubscriptionProviderFieldRefs {
    readonly id: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly subscriptionId: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly authorizationCode: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly provider: Prisma.FieldRef<"SubscriptionProvider", 'PaymentProvider'>;
    readonly providerSubscriptionId: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly status: Prisma.FieldRef<"SubscriptionProvider", 'PaymentProviderStatus'>;
    readonly providerCustomerId: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly providerPriceId: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly paymentMethodId: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly cardBrand: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly cardLast4: Prisma.FieldRef<"SubscriptionProvider", 'String'>;
    readonly metadata: Prisma.FieldRef<"SubscriptionProvider", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"SubscriptionProvider", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SubscriptionProvider", 'DateTime'>;
}
/**
 * SubscriptionProvider findUnique
 */
export type SubscriptionProviderFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter, which SubscriptionProvider to fetch.
     */
    where: Prisma.SubscriptionProviderWhereUniqueInput;
};
/**
 * SubscriptionProvider findUniqueOrThrow
 */
export type SubscriptionProviderFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter, which SubscriptionProvider to fetch.
     */
    where: Prisma.SubscriptionProviderWhereUniqueInput;
};
/**
 * SubscriptionProvider findFirst
 */
export type SubscriptionProviderFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter, which SubscriptionProvider to fetch.
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubscriptionProviders to fetch.
     */
    orderBy?: Prisma.SubscriptionProviderOrderByWithRelationInput | Prisma.SubscriptionProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SubscriptionProviders.
     */
    cursor?: Prisma.SubscriptionProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubscriptionProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubscriptionProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SubscriptionProviders.
     */
    distinct?: Prisma.SubscriptionProviderScalarFieldEnum | Prisma.SubscriptionProviderScalarFieldEnum[];
};
/**
 * SubscriptionProvider findFirstOrThrow
 */
export type SubscriptionProviderFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter, which SubscriptionProvider to fetch.
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubscriptionProviders to fetch.
     */
    orderBy?: Prisma.SubscriptionProviderOrderByWithRelationInput | Prisma.SubscriptionProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SubscriptionProviders.
     */
    cursor?: Prisma.SubscriptionProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubscriptionProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubscriptionProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SubscriptionProviders.
     */
    distinct?: Prisma.SubscriptionProviderScalarFieldEnum | Prisma.SubscriptionProviderScalarFieldEnum[];
};
/**
 * SubscriptionProvider findMany
 */
export type SubscriptionProviderFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter, which SubscriptionProviders to fetch.
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubscriptionProviders to fetch.
     */
    orderBy?: Prisma.SubscriptionProviderOrderByWithRelationInput | Prisma.SubscriptionProviderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SubscriptionProviders.
     */
    cursor?: Prisma.SubscriptionProviderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubscriptionProviders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubscriptionProviders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SubscriptionProviders.
     */
    distinct?: Prisma.SubscriptionProviderScalarFieldEnum | Prisma.SubscriptionProviderScalarFieldEnum[];
};
/**
 * SubscriptionProvider create
 */
export type SubscriptionProviderCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * The data needed to create a SubscriptionProvider.
     */
    data: Prisma.XOR<Prisma.SubscriptionProviderCreateInput, Prisma.SubscriptionProviderUncheckedCreateInput>;
};
/**
 * SubscriptionProvider createMany
 */
export type SubscriptionProviderCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SubscriptionProviders.
     */
    data: Prisma.SubscriptionProviderCreateManyInput | Prisma.SubscriptionProviderCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SubscriptionProvider update
 */
export type SubscriptionProviderUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * The data needed to update a SubscriptionProvider.
     */
    data: Prisma.XOR<Prisma.SubscriptionProviderUpdateInput, Prisma.SubscriptionProviderUncheckedUpdateInput>;
    /**
     * Choose, which SubscriptionProvider to update.
     */
    where: Prisma.SubscriptionProviderWhereUniqueInput;
};
/**
 * SubscriptionProvider updateMany
 */
export type SubscriptionProviderUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SubscriptionProviders.
     */
    data: Prisma.XOR<Prisma.SubscriptionProviderUpdateManyMutationInput, Prisma.SubscriptionProviderUncheckedUpdateManyInput>;
    /**
     * Filter which SubscriptionProviders to update
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * Limit how many SubscriptionProviders to update.
     */
    limit?: number;
};
/**
 * SubscriptionProvider upsert
 */
export type SubscriptionProviderUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * The filter to search for the SubscriptionProvider to update in case it exists.
     */
    where: Prisma.SubscriptionProviderWhereUniqueInput;
    /**
     * In case the SubscriptionProvider found by the `where` argument doesn't exist, create a new SubscriptionProvider with this data.
     */
    create: Prisma.XOR<Prisma.SubscriptionProviderCreateInput, Prisma.SubscriptionProviderUncheckedCreateInput>;
    /**
     * In case the SubscriptionProvider was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SubscriptionProviderUpdateInput, Prisma.SubscriptionProviderUncheckedUpdateInput>;
};
/**
 * SubscriptionProvider delete
 */
export type SubscriptionProviderDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
    /**
     * Filter which SubscriptionProvider to delete.
     */
    where: Prisma.SubscriptionProviderWhereUniqueInput;
};
/**
 * SubscriptionProvider deleteMany
 */
export type SubscriptionProviderDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SubscriptionProviders to delete
     */
    where?: Prisma.SubscriptionProviderWhereInput;
    /**
     * Limit how many SubscriptionProviders to delete.
     */
    limit?: number;
};
/**
 * SubscriptionProvider without action
 */
export type SubscriptionProviderDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionProvider
     */
    select?: Prisma.SubscriptionProviderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubscriptionProvider
     */
    omit?: Prisma.SubscriptionProviderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubscriptionProviderInclude<ExtArgs> | null;
};
//# sourceMappingURL=SubscriptionProvider.d.ts.map