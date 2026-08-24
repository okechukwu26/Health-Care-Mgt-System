import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model TenantSubscription
 *
 */
export type TenantSubscriptionModel = runtime.Types.Result.DefaultSelection<Prisma.$TenantSubscriptionPayload>;
export type AggregateTenantSubscription = {
    _count: TenantSubscriptionCountAggregateOutputType | null;
    _avg: TenantSubscriptionAvgAggregateOutputType | null;
    _sum: TenantSubscriptionSumAggregateOutputType | null;
    _min: TenantSubscriptionMinAggregateOutputType | null;
    _max: TenantSubscriptionMaxAggregateOutputType | null;
};
export type TenantSubscriptionAvgAggregateOutputType = {
    renewalAttempts: number | null;
    failedPaymentCount: number | null;
};
export type TenantSubscriptionSumAggregateOutputType = {
    renewalAttempts: number | null;
    failedPaymentCount: number | null;
};
export type TenantSubscriptionMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    planId: string | null;
    planPriceId: string | null;
    status: $Enums.SubscriptionStatus | null;
    startedAt: Date | null;
    trialEndsAt: Date | null;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    cancelAtPeriodEnd: boolean | null;
    cancelAt: Date | null;
    gracePeriodEndsAt: Date | null;
    renewalAttempts: number | null;
    nextRenewalAttemptAt: Date | null;
    canceledAt: Date | null;
    deactivatedAt: Date | null;
    endedAt: Date | null;
    pendingPlanId: string | null;
    pendingPlanPriceId: string | null;
    pendingChangeType: $Enums.PendingChangeType | null;
    pendingEffectiveAt: Date | null;
    failedPaymentCount: number | null;
    paymentProvider: $Enums.PaymentProvider | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TenantSubscriptionMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    planId: string | null;
    planPriceId: string | null;
    status: $Enums.SubscriptionStatus | null;
    startedAt: Date | null;
    trialEndsAt: Date | null;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    cancelAtPeriodEnd: boolean | null;
    cancelAt: Date | null;
    gracePeriodEndsAt: Date | null;
    renewalAttempts: number | null;
    nextRenewalAttemptAt: Date | null;
    canceledAt: Date | null;
    deactivatedAt: Date | null;
    endedAt: Date | null;
    pendingPlanId: string | null;
    pendingPlanPriceId: string | null;
    pendingChangeType: $Enums.PendingChangeType | null;
    pendingEffectiveAt: Date | null;
    failedPaymentCount: number | null;
    paymentProvider: $Enums.PaymentProvider | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TenantSubscriptionCountAggregateOutputType = {
    id: number;
    tenantId: number;
    planId: number;
    planPriceId: number;
    status: number;
    startedAt: number;
    trialEndsAt: number;
    currentPeriodStart: number;
    currentPeriodEnd: number;
    cancelAtPeriodEnd: number;
    cancelAt: number;
    gracePeriodEndsAt: number;
    renewalAttempts: number;
    nextRenewalAttemptAt: number;
    canceledAt: number;
    deactivatedAt: number;
    endedAt: number;
    pendingPlanId: number;
    pendingPlanPriceId: number;
    pendingChangeType: number;
    pendingEffectiveAt: number;
    failedPaymentCount: number;
    paymentProvider: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type TenantSubscriptionAvgAggregateInputType = {
    renewalAttempts?: true;
    failedPaymentCount?: true;
};
export type TenantSubscriptionSumAggregateInputType = {
    renewalAttempts?: true;
    failedPaymentCount?: true;
};
export type TenantSubscriptionMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    planId?: true;
    planPriceId?: true;
    status?: true;
    startedAt?: true;
    trialEndsAt?: true;
    currentPeriodStart?: true;
    currentPeriodEnd?: true;
    cancelAtPeriodEnd?: true;
    cancelAt?: true;
    gracePeriodEndsAt?: true;
    renewalAttempts?: true;
    nextRenewalAttemptAt?: true;
    canceledAt?: true;
    deactivatedAt?: true;
    endedAt?: true;
    pendingPlanId?: true;
    pendingPlanPriceId?: true;
    pendingChangeType?: true;
    pendingEffectiveAt?: true;
    failedPaymentCount?: true;
    paymentProvider?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TenantSubscriptionMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    planId?: true;
    planPriceId?: true;
    status?: true;
    startedAt?: true;
    trialEndsAt?: true;
    currentPeriodStart?: true;
    currentPeriodEnd?: true;
    cancelAtPeriodEnd?: true;
    cancelAt?: true;
    gracePeriodEndsAt?: true;
    renewalAttempts?: true;
    nextRenewalAttemptAt?: true;
    canceledAt?: true;
    deactivatedAt?: true;
    endedAt?: true;
    pendingPlanId?: true;
    pendingPlanPriceId?: true;
    pendingChangeType?: true;
    pendingEffectiveAt?: true;
    failedPaymentCount?: true;
    paymentProvider?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TenantSubscriptionCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    planId?: true;
    planPriceId?: true;
    status?: true;
    startedAt?: true;
    trialEndsAt?: true;
    currentPeriodStart?: true;
    currentPeriodEnd?: true;
    cancelAtPeriodEnd?: true;
    cancelAt?: true;
    gracePeriodEndsAt?: true;
    renewalAttempts?: true;
    nextRenewalAttemptAt?: true;
    canceledAt?: true;
    deactivatedAt?: true;
    endedAt?: true;
    pendingPlanId?: true;
    pendingPlanPriceId?: true;
    pendingChangeType?: true;
    pendingEffectiveAt?: true;
    failedPaymentCount?: true;
    paymentProvider?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type TenantSubscriptionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TenantSubscription to aggregate.
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TenantSubscriptions to fetch.
     */
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TenantSubscriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TenantSubscriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TenantSubscriptions
    **/
    _count?: true | TenantSubscriptionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TenantSubscriptionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TenantSubscriptionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TenantSubscriptionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TenantSubscriptionMaxAggregateInputType;
};
export type GetTenantSubscriptionAggregateType<T extends TenantSubscriptionAggregateArgs> = {
    [P in keyof T & keyof AggregateTenantSubscription]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTenantSubscription[P]> : Prisma.GetScalarType<T[P], AggregateTenantSubscription[P]>;
};
export type TenantSubscriptionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionWhereInput;
    orderBy?: Prisma.TenantSubscriptionOrderByWithAggregationInput | Prisma.TenantSubscriptionOrderByWithAggregationInput[];
    by: Prisma.TenantSubscriptionScalarFieldEnum[] | Prisma.TenantSubscriptionScalarFieldEnum;
    having?: Prisma.TenantSubscriptionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TenantSubscriptionCountAggregateInputType | true;
    _avg?: TenantSubscriptionAvgAggregateInputType;
    _sum?: TenantSubscriptionSumAggregateInputType;
    _min?: TenantSubscriptionMinAggregateInputType;
    _max?: TenantSubscriptionMaxAggregateInputType;
};
export type TenantSubscriptionGroupByOutputType = {
    id: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status: $Enums.SubscriptionStatus;
    startedAt: Date | null;
    trialEndsAt: Date | null;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    cancelAtPeriodEnd: boolean;
    cancelAt: Date | null;
    gracePeriodEndsAt: Date | null;
    renewalAttempts: number;
    nextRenewalAttemptAt: Date | null;
    canceledAt: Date | null;
    deactivatedAt: Date | null;
    endedAt: Date | null;
    pendingPlanId: string | null;
    pendingPlanPriceId: string | null;
    pendingChangeType: $Enums.PendingChangeType;
    pendingEffectiveAt: Date | null;
    failedPaymentCount: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt: Date;
    updatedAt: Date;
    _count: TenantSubscriptionCountAggregateOutputType | null;
    _avg: TenantSubscriptionAvgAggregateOutputType | null;
    _sum: TenantSubscriptionSumAggregateOutputType | null;
    _min: TenantSubscriptionMinAggregateOutputType | null;
    _max: TenantSubscriptionMaxAggregateOutputType | null;
};
export type GetTenantSubscriptionGroupByPayload<T extends TenantSubscriptionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TenantSubscriptionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TenantSubscriptionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TenantSubscriptionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TenantSubscriptionGroupByOutputType[P]>;
}>>;
export type TenantSubscriptionWhereInput = {
    AND?: Prisma.TenantSubscriptionWhereInput | Prisma.TenantSubscriptionWhereInput[];
    OR?: Prisma.TenantSubscriptionWhereInput[];
    NOT?: Prisma.TenantSubscriptionWhereInput | Prisma.TenantSubscriptionWhereInput[];
    id?: Prisma.StringFilter<"TenantSubscription"> | string;
    tenantId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planPriceId?: Prisma.StringFilter<"TenantSubscription"> | string;
    status?: Prisma.EnumSubscriptionStatusFilter<"TenantSubscription"> | $Enums.SubscriptionStatus;
    startedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    trialEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodStart?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodEnd?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFilter<"TenantSubscription"> | boolean;
    cancelAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    gracePeriodEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    renewalAttempts?: Prisma.IntFilter<"TenantSubscription"> | number;
    nextRenewalAttemptAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    canceledAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    deactivatedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    endedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    pendingPlanId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingPlanPriceId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFilter<"TenantSubscription"> | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    failedPaymentCount?: Prisma.IntFilter<"TenantSubscription"> | number;
    paymentProvider?: Prisma.EnumPaymentProviderFilter<"TenantSubscription"> | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    currentForTenant?: Prisma.XOR<Prisma.TenantNullableScalarRelationFilter, Prisma.TenantWhereInput> | null;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
    planPrice?: Prisma.XOR<Prisma.PlanPriceScalarRelationFilter, Prisma.PlanPriceWhereInput>;
    invoice?: Prisma.InvoiceListRelationFilter;
    providerSubscription?: Prisma.XOR<Prisma.SubscriptionProviderNullableScalarRelationFilter, Prisma.SubscriptionProviderWhereInput> | null;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
};
export type TenantSubscriptionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    trialEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPeriodStart?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPeriodEnd?: Prisma.SortOrderInput | Prisma.SortOrder;
    cancelAtPeriodEnd?: Prisma.SortOrder;
    cancelAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    gracePeriodEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    renewalAttempts?: Prisma.SortOrder;
    nextRenewalAttemptAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    canceledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deactivatedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingPlanId?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingPlanPriceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingChangeType?: Prisma.SortOrder;
    pendingEffectiveAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
    paymentProvider?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    currentForTenant?: Prisma.TenantOrderByWithRelationInput;
    plan?: Prisma.SubscriptionPlanOrderByWithRelationInput;
    planPrice?: Prisma.PlanPriceOrderByWithRelationInput;
    invoice?: Prisma.InvoiceOrderByRelationAggregateInput;
    providerSubscription?: Prisma.SubscriptionProviderOrderByWithRelationInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventOrderByRelationAggregateInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    _relevance?: Prisma.TenantSubscriptionOrderByRelevanceInput;
};
export type TenantSubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TenantSubscriptionWhereInput | Prisma.TenantSubscriptionWhereInput[];
    OR?: Prisma.TenantSubscriptionWhereInput[];
    NOT?: Prisma.TenantSubscriptionWhereInput | Prisma.TenantSubscriptionWhereInput[];
    tenantId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planPriceId?: Prisma.StringFilter<"TenantSubscription"> | string;
    status?: Prisma.EnumSubscriptionStatusFilter<"TenantSubscription"> | $Enums.SubscriptionStatus;
    startedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    trialEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodStart?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodEnd?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFilter<"TenantSubscription"> | boolean;
    cancelAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    gracePeriodEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    renewalAttempts?: Prisma.IntFilter<"TenantSubscription"> | number;
    nextRenewalAttemptAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    canceledAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    deactivatedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    endedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    pendingPlanId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingPlanPriceId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFilter<"TenantSubscription"> | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    failedPaymentCount?: Prisma.IntFilter<"TenantSubscription"> | number;
    paymentProvider?: Prisma.EnumPaymentProviderFilter<"TenantSubscription"> | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    currentForTenant?: Prisma.XOR<Prisma.TenantNullableScalarRelationFilter, Prisma.TenantWhereInput> | null;
    plan?: Prisma.XOR<Prisma.SubscriptionPlanScalarRelationFilter, Prisma.SubscriptionPlanWhereInput>;
    planPrice?: Prisma.XOR<Prisma.PlanPriceScalarRelationFilter, Prisma.PlanPriceWhereInput>;
    invoice?: Prisma.InvoiceListRelationFilter;
    providerSubscription?: Prisma.XOR<Prisma.SubscriptionProviderNullableScalarRelationFilter, Prisma.SubscriptionProviderWhereInput> | null;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
}, "id">;
export type TenantSubscriptionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    trialEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPeriodStart?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPeriodEnd?: Prisma.SortOrderInput | Prisma.SortOrder;
    cancelAtPeriodEnd?: Prisma.SortOrder;
    cancelAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    gracePeriodEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    renewalAttempts?: Prisma.SortOrder;
    nextRenewalAttemptAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    canceledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deactivatedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingPlanId?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingPlanPriceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingChangeType?: Prisma.SortOrder;
    pendingEffectiveAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
    paymentProvider?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.TenantSubscriptionCountOrderByAggregateInput;
    _avg?: Prisma.TenantSubscriptionAvgOrderByAggregateInput;
    _max?: Prisma.TenantSubscriptionMaxOrderByAggregateInput;
    _min?: Prisma.TenantSubscriptionMinOrderByAggregateInput;
    _sum?: Prisma.TenantSubscriptionSumOrderByAggregateInput;
};
export type TenantSubscriptionScalarWhereWithAggregatesInput = {
    AND?: Prisma.TenantSubscriptionScalarWhereWithAggregatesInput | Prisma.TenantSubscriptionScalarWhereWithAggregatesInput[];
    OR?: Prisma.TenantSubscriptionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TenantSubscriptionScalarWhereWithAggregatesInput | Prisma.TenantSubscriptionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"TenantSubscription"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"TenantSubscription"> | string;
    planId?: Prisma.StringWithAggregatesFilter<"TenantSubscription"> | string;
    planPriceId?: Prisma.StringWithAggregatesFilter<"TenantSubscription"> | string;
    status?: Prisma.EnumSubscriptionStatusWithAggregatesFilter<"TenantSubscription"> | $Enums.SubscriptionStatus;
    startedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    trialEndsAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodStart?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodEnd?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolWithAggregatesFilter<"TenantSubscription"> | boolean;
    cancelAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    gracePeriodEndsAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    renewalAttempts?: Prisma.IntWithAggregatesFilter<"TenantSubscription"> | number;
    nextRenewalAttemptAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    canceledAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    deactivatedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    pendingPlanId?: Prisma.StringNullableWithAggregatesFilter<"TenantSubscription"> | string | null;
    pendingPlanPriceId?: Prisma.StringNullableWithAggregatesFilter<"TenantSubscription"> | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeWithAggregatesFilter<"TenantSubscription"> | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.DateTimeNullableWithAggregatesFilter<"TenantSubscription"> | Date | string | null;
    failedPaymentCount?: Prisma.IntWithAggregatesFilter<"TenantSubscription"> | number;
    paymentProvider?: Prisma.EnumPaymentProviderWithAggregatesFilter<"TenantSubscription"> | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"TenantSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"TenantSubscription"> | Date | string;
};
export type TenantSubscriptionCreateInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionCreateManyInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TenantSubscriptionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TenantSubscriptionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TenantSubscriptionNullableScalarRelationFilter = {
    is?: Prisma.TenantSubscriptionWhereInput | null;
    isNot?: Prisma.TenantSubscriptionWhereInput | null;
};
export type TenantSubscriptionListRelationFilter = {
    every?: Prisma.TenantSubscriptionWhereInput;
    some?: Prisma.TenantSubscriptionWhereInput;
    none?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TenantSubscriptionOrderByRelevanceInput = {
    fields: Prisma.TenantSubscriptionOrderByRelevanceFieldEnum | Prisma.TenantSubscriptionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type TenantSubscriptionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    trialEndsAt?: Prisma.SortOrder;
    currentPeriodStart?: Prisma.SortOrder;
    currentPeriodEnd?: Prisma.SortOrder;
    cancelAtPeriodEnd?: Prisma.SortOrder;
    cancelAt?: Prisma.SortOrder;
    gracePeriodEndsAt?: Prisma.SortOrder;
    renewalAttempts?: Prisma.SortOrder;
    nextRenewalAttemptAt?: Prisma.SortOrder;
    canceledAt?: Prisma.SortOrder;
    deactivatedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    pendingPlanId?: Prisma.SortOrder;
    pendingPlanPriceId?: Prisma.SortOrder;
    pendingChangeType?: Prisma.SortOrder;
    pendingEffectiveAt?: Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
    paymentProvider?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TenantSubscriptionAvgOrderByAggregateInput = {
    renewalAttempts?: Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
};
export type TenantSubscriptionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    trialEndsAt?: Prisma.SortOrder;
    currentPeriodStart?: Prisma.SortOrder;
    currentPeriodEnd?: Prisma.SortOrder;
    cancelAtPeriodEnd?: Prisma.SortOrder;
    cancelAt?: Prisma.SortOrder;
    gracePeriodEndsAt?: Prisma.SortOrder;
    renewalAttempts?: Prisma.SortOrder;
    nextRenewalAttemptAt?: Prisma.SortOrder;
    canceledAt?: Prisma.SortOrder;
    deactivatedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    pendingPlanId?: Prisma.SortOrder;
    pendingPlanPriceId?: Prisma.SortOrder;
    pendingChangeType?: Prisma.SortOrder;
    pendingEffectiveAt?: Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
    paymentProvider?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TenantSubscriptionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    planPriceId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    trialEndsAt?: Prisma.SortOrder;
    currentPeriodStart?: Prisma.SortOrder;
    currentPeriodEnd?: Prisma.SortOrder;
    cancelAtPeriodEnd?: Prisma.SortOrder;
    cancelAt?: Prisma.SortOrder;
    gracePeriodEndsAt?: Prisma.SortOrder;
    renewalAttempts?: Prisma.SortOrder;
    nextRenewalAttemptAt?: Prisma.SortOrder;
    canceledAt?: Prisma.SortOrder;
    deactivatedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    pendingPlanId?: Prisma.SortOrder;
    pendingPlanPriceId?: Prisma.SortOrder;
    pendingChangeType?: Prisma.SortOrder;
    pendingEffectiveAt?: Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
    paymentProvider?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TenantSubscriptionSumOrderByAggregateInput = {
    renewalAttempts?: Prisma.SortOrder;
    failedPaymentCount?: Prisma.SortOrder;
};
export type TenantSubscriptionScalarRelationFilter = {
    is?: Prisma.TenantSubscriptionWhereInput;
    isNot?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionCreateNestedOneWithoutInvoiceInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutInvoiceInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutInvoiceInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
};
export type TenantSubscriptionUpdateOneWithoutInvoiceNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutInvoiceInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutInvoiceInput;
    upsert?: Prisma.TenantSubscriptionUpsertWithoutInvoiceInput;
    disconnect?: Prisma.TenantSubscriptionWhereInput | boolean;
    delete?: Prisma.TenantSubscriptionWhereInput | boolean;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantSubscriptionUpdateToOneWithWhereWithoutInvoiceInput, Prisma.TenantSubscriptionUpdateWithoutInvoiceInput>, Prisma.TenantSubscriptionUncheckedUpdateWithoutInvoiceInput>;
};
export type TenantSubscriptionCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
};
export type TenantSubscriptionUpdateOneWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.TenantSubscriptionUpsertWithoutPaymentsInput;
    disconnect?: Prisma.TenantSubscriptionWhereInput | boolean;
    delete?: Prisma.TenantSubscriptionWhereInput | boolean;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantSubscriptionUpdateToOneWithWhereWithoutPaymentsInput, Prisma.TenantSubscriptionUpdateWithoutPaymentsInput>, Prisma.TenantSubscriptionUncheckedUpdateWithoutPaymentsInput>;
};
export type TenantSubscriptionCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.TenantSubscriptionCreateWithoutPlanInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUncheckedCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.TenantSubscriptionCreateWithoutPlanInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.TenantSubscriptionCreateWithoutPlanInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type TenantSubscriptionUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.TenantSubscriptionCreateWithoutPlanInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type TenantSubscriptionCreateNestedManyWithoutPlanPriceInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput> | Prisma.TenantSubscriptionCreateWithoutPlanPriceInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanPriceInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUncheckedCreateNestedManyWithoutPlanPriceInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput> | Prisma.TenantSubscriptionCreateWithoutPlanPriceInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanPriceInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUpdateManyWithoutPlanPriceNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput> | Prisma.TenantSubscriptionCreateWithoutPlanPriceInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanPriceInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanPriceInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanPriceInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanPriceInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanPriceInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanPriceInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanPriceInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput> | Prisma.TenantSubscriptionCreateWithoutPlanPriceInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput | Prisma.TenantSubscriptionCreateOrConnectWithoutPlanPriceInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanPriceInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutPlanPriceInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyPlanPriceInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanPriceInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutPlanPriceInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanPriceInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutPlanPriceInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus;
};
export type EnumPendingChangeTypeFieldUpdateOperationsInput = {
    set?: $Enums.PendingChangeType;
};
export type TenantSubscriptionCreateNestedOneWithoutProviderSubscriptionInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedCreateWithoutProviderSubscriptionInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutProviderSubscriptionInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
};
export type TenantSubscriptionUpdateOneRequiredWithoutProviderSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedCreateWithoutProviderSubscriptionInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutProviderSubscriptionInput;
    upsert?: Prisma.TenantSubscriptionUpsertWithoutProviderSubscriptionInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantSubscriptionUpdateToOneWithWhereWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUpdateWithoutProviderSubscriptionInput>, Prisma.TenantSubscriptionUncheckedUpdateWithoutProviderSubscriptionInput>;
};
export type TenantSubscriptionCreateNestedOneWithoutTenantSubscriptionEventInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantSubscriptionEventInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantSubscriptionEventInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
};
export type TenantSubscriptionUpdateOneRequiredWithoutTenantSubscriptionEventNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantSubscriptionEventInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantSubscriptionEventInput;
    upsert?: Prisma.TenantSubscriptionUpsertWithoutTenantSubscriptionEventInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantSubscriptionUpdateToOneWithWhereWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUpdateWithoutTenantSubscriptionEventInput>, Prisma.TenantSubscriptionUncheckedUpdateWithoutTenantSubscriptionEventInput>;
};
export type TenantSubscriptionCreateNestedOneWithoutCurrentForTenantInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutCurrentForTenantInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutCurrentForTenantInput;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
};
export type TenantSubscriptionCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput> | Prisma.TenantSubscriptionCreateWithoutTenantInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput | Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyTenantInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput> | Prisma.TenantSubscriptionCreateWithoutTenantInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput | Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyTenantInputEnvelope;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
};
export type TenantSubscriptionUpdateOneWithoutCurrentForTenantNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutCurrentForTenantInput>;
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutCurrentForTenantInput;
    upsert?: Prisma.TenantSubscriptionUpsertWithoutCurrentForTenantInput;
    disconnect?: Prisma.TenantSubscriptionWhereInput | boolean;
    delete?: Prisma.TenantSubscriptionWhereInput | boolean;
    connect?: Prisma.TenantSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TenantSubscriptionUpdateToOneWithWhereWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUpdateWithoutCurrentForTenantInput>, Prisma.TenantSubscriptionUncheckedUpdateWithoutCurrentForTenantInput>;
};
export type TenantSubscriptionUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput> | Prisma.TenantSubscriptionCreateWithoutTenantInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput | Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutTenantInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyTenantInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutTenantInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutTenantInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type TenantSubscriptionUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput> | Prisma.TenantSubscriptionCreateWithoutTenantInput[] | Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput | Prisma.TenantSubscriptionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutTenantInput | Prisma.TenantSubscriptionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.TenantSubscriptionCreateManyTenantInputEnvelope;
    set?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    delete?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    connect?: Prisma.TenantSubscriptionWhereUniqueInput | Prisma.TenantSubscriptionWhereUniqueInput[];
    update?: Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutTenantInput | Prisma.TenantSubscriptionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.TenantSubscriptionUpdateManyWithWhereWithoutTenantInput | Prisma.TenantSubscriptionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
};
export type TenantSubscriptionCreateWithoutInvoiceInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutInvoiceInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutInvoiceInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutInvoiceInput>;
};
export type TenantSubscriptionUpsertWithoutInvoiceInput = {
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutInvoiceInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutInvoiceInput>;
    where?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionUpdateToOneWithWhereWithoutInvoiceInput = {
    where?: Prisma.TenantSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutInvoiceInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutInvoiceInput>;
};
export type TenantSubscriptionUpdateWithoutInvoiceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutInvoiceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionCreateWithoutPaymentsInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPaymentsInput>;
};
export type TenantSubscriptionUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.TenantSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPaymentsInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPaymentsInput>;
};
export type TenantSubscriptionUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionCreateWithoutPlanInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutPlanInput = {
    id?: string;
    tenantId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutPlanInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput>;
};
export type TenantSubscriptionCreateManyPlanInputEnvelope = {
    data: Prisma.TenantSubscriptionCreateManyPlanInput | Prisma.TenantSubscriptionCreateManyPlanInput[];
    skipDuplicates?: boolean;
};
export type TenantSubscriptionUpsertWithWhereUniqueWithoutPlanInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPlanInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanInput>;
};
export type TenantSubscriptionUpdateWithWhereUniqueWithoutPlanInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPlanInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPlanInput>;
};
export type TenantSubscriptionUpdateManyWithWhereWithoutPlanInput = {
    where: Prisma.TenantSubscriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateManyMutationInput, Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanInput>;
};
export type TenantSubscriptionScalarWhereInput = {
    AND?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
    OR?: Prisma.TenantSubscriptionScalarWhereInput[];
    NOT?: Prisma.TenantSubscriptionScalarWhereInput | Prisma.TenantSubscriptionScalarWhereInput[];
    id?: Prisma.StringFilter<"TenantSubscription"> | string;
    tenantId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planId?: Prisma.StringFilter<"TenantSubscription"> | string;
    planPriceId?: Prisma.StringFilter<"TenantSubscription"> | string;
    status?: Prisma.EnumSubscriptionStatusFilter<"TenantSubscription"> | $Enums.SubscriptionStatus;
    startedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    trialEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodStart?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    currentPeriodEnd?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFilter<"TenantSubscription"> | boolean;
    cancelAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    gracePeriodEndsAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    renewalAttempts?: Prisma.IntFilter<"TenantSubscription"> | number;
    nextRenewalAttemptAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    canceledAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    deactivatedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    endedAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    pendingPlanId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingPlanPriceId?: Prisma.StringNullableFilter<"TenantSubscription"> | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFilter<"TenantSubscription"> | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.DateTimeNullableFilter<"TenantSubscription"> | Date | string | null;
    failedPaymentCount?: Prisma.IntFilter<"TenantSubscription"> | number;
    paymentProvider?: Prisma.EnumPaymentProviderFilter<"TenantSubscription"> | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TenantSubscription"> | Date | string;
};
export type TenantSubscriptionCreateWithoutPlanPriceInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutPlanPriceInput = {
    id?: string;
    tenantId: string;
    planId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutPlanPriceInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput>;
};
export type TenantSubscriptionCreateManyPlanPriceInputEnvelope = {
    data: Prisma.TenantSubscriptionCreateManyPlanPriceInput | Prisma.TenantSubscriptionCreateManyPlanPriceInput[];
    skipDuplicates?: boolean;
};
export type TenantSubscriptionUpsertWithWhereUniqueWithoutPlanPriceInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPlanPriceInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedCreateWithoutPlanPriceInput>;
};
export type TenantSubscriptionUpdateWithWhereUniqueWithoutPlanPriceInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutPlanPriceInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutPlanPriceInput>;
};
export type TenantSubscriptionUpdateManyWithWhereWithoutPlanPriceInput = {
    where: Prisma.TenantSubscriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateManyMutationInput, Prisma.TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceInput>;
};
export type TenantSubscriptionCreateWithoutProviderSubscriptionInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutProviderSubscriptionInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutProviderSubscriptionInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedCreateWithoutProviderSubscriptionInput>;
};
export type TenantSubscriptionUpsertWithoutProviderSubscriptionInput = {
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutProviderSubscriptionInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedCreateWithoutProviderSubscriptionInput>;
    where?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionUpdateToOneWithWhereWithoutProviderSubscriptionInput = {
    where?: Prisma.TenantSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutProviderSubscriptionInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutProviderSubscriptionInput>;
};
export type TenantSubscriptionUpdateWithoutProviderSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutProviderSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionCreateWithoutTenantSubscriptionEventInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutTenantSubscriptionEventInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutTenantSubscriptionEventInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantSubscriptionEventInput>;
};
export type TenantSubscriptionUpsertWithoutTenantSubscriptionEventInput = {
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutTenantSubscriptionEventInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantSubscriptionEventInput>;
    where?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionUpdateToOneWithWhereWithoutTenantSubscriptionEventInput = {
    where?: Prisma.TenantSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutTenantSubscriptionEventInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutTenantSubscriptionEventInput>;
};
export type TenantSubscriptionUpdateWithoutTenantSubscriptionEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutTenantSubscriptionEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionCreateWithoutCurrentForTenantInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tenant: Prisma.TenantCreateNestedOneWithoutSubscriptionsInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutCurrentForTenantInput = {
    id?: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutCurrentForTenantInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutCurrentForTenantInput>;
};
export type TenantSubscriptionCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantCreateNestedOneWithoutCurrentSubscriptionInput;
    plan: Prisma.SubscriptionPlanCreateNestedOneWithoutSubscriptionsInput;
    planPrice: Prisma.PlanPriceCreateNestedOneWithoutTenantSubscriptionsInput;
    invoice?: Prisma.InvoiceCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionUncheckedCreateWithoutTenantInput = {
    id?: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    currentForTenant?: Prisma.TenantUncheckedCreateNestedOneWithoutCurrentSubscriptionInput;
    invoice?: Prisma.InvoiceUncheckedCreateNestedManyWithoutSubscriptionInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedCreateNestedOneWithoutSubscriptionInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedCreateNestedManyWithoutSubscriptionInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type TenantSubscriptionCreateOrConnectWithoutTenantInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput>;
};
export type TenantSubscriptionCreateManyTenantInputEnvelope = {
    data: Prisma.TenantSubscriptionCreateManyTenantInput | Prisma.TenantSubscriptionCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type TenantSubscriptionUpsertWithoutCurrentForTenantInput = {
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutCurrentForTenantInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutCurrentForTenantInput>;
    where?: Prisma.TenantSubscriptionWhereInput;
};
export type TenantSubscriptionUpdateToOneWithWhereWithoutCurrentForTenantInput = {
    where?: Prisma.TenantSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutCurrentForTenantInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutCurrentForTenantInput>;
};
export type TenantSubscriptionUpdateWithoutCurrentForTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutCurrentForTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedCreateWithoutTenantInput>;
};
export type TenantSubscriptionUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateWithoutTenantInput, Prisma.TenantSubscriptionUncheckedUpdateWithoutTenantInput>;
};
export type TenantSubscriptionUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.TenantSubscriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateManyMutationInput, Prisma.TenantSubscriptionUncheckedUpdateManyWithoutTenantInput>;
};
export type TenantSubscriptionCreateManyPlanInput = {
    id?: string;
    tenantId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TenantSubscriptionUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateManyWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TenantSubscriptionCreateManyPlanPriceInput = {
    id?: string;
    tenantId: string;
    planId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TenantSubscriptionUpdateWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutSubscriptionsNestedInput;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateManyWithoutPlanPriceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TenantSubscriptionCreateManyTenantInput = {
    id?: string;
    planId: string;
    planPriceId: string;
    status?: $Enums.SubscriptionStatus;
    startedAt?: Date | string | null;
    trialEndsAt?: Date | string | null;
    currentPeriodStart?: Date | string | null;
    currentPeriodEnd?: Date | string | null;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: Date | string | null;
    gracePeriodEndsAt?: Date | string | null;
    renewalAttempts?: number;
    nextRenewalAttemptAt?: Date | string | null;
    canceledAt?: Date | string | null;
    deactivatedAt?: Date | string | null;
    endedAt?: Date | string | null;
    pendingPlanId?: string | null;
    pendingPlanPriceId?: string | null;
    pendingChangeType?: $Enums.PendingChangeType;
    pendingEffectiveAt?: Date | string | null;
    failedPaymentCount?: number;
    paymentProvider: $Enums.PaymentProvider;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TenantSubscriptionUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUpdateOneWithoutCurrentSubscriptionNestedInput;
    plan?: Prisma.SubscriptionPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    planPrice?: Prisma.PlanPriceUpdateOneRequiredWithoutTenantSubscriptionsNestedInput;
    invoice?: Prisma.InvoiceUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    currentForTenant?: Prisma.TenantUncheckedUpdateOneWithoutCurrentSubscriptionNestedInput;
    invoice?: Prisma.InvoiceUncheckedUpdateManyWithoutSubscriptionNestedInput;
    providerSubscription?: Prisma.SubscriptionProviderUncheckedUpdateOneWithoutSubscriptionNestedInput;
    tenantSubscriptionEvent?: Prisma.TenantSubscriptionEventUncheckedUpdateManyWithoutSubscriptionNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type TenantSubscriptionUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    planPriceId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    trialEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodStart?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPeriodEnd?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelAtPeriodEnd?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    cancelAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    gracePeriodEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    renewalAttempts?: Prisma.IntFieldUpdateOperationsInput | number;
    nextRenewalAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    canceledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deactivatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pendingPlanId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingPlanPriceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingChangeType?: Prisma.EnumPendingChangeTypeFieldUpdateOperationsInput | $Enums.PendingChangeType;
    pendingEffectiveAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedPaymentCount?: Prisma.IntFieldUpdateOperationsInput | number;
    paymentProvider?: Prisma.EnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type TenantSubscriptionCountOutputType
 */
export type TenantSubscriptionCountOutputType = {
    invoice: number;
    tenantSubscriptionEvent: number;
    payments: number;
};
export type TenantSubscriptionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    invoice?: boolean | TenantSubscriptionCountOutputTypeCountInvoiceArgs;
    tenantSubscriptionEvent?: boolean | TenantSubscriptionCountOutputTypeCountTenantSubscriptionEventArgs;
    payments?: boolean | TenantSubscriptionCountOutputTypeCountPaymentsArgs;
};
/**
 * TenantSubscriptionCountOutputType without action
 */
export type TenantSubscriptionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TenantSubscriptionCountOutputType
     */
    select?: Prisma.TenantSubscriptionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TenantSubscriptionCountOutputType without action
 */
export type TenantSubscriptionCountOutputTypeCountInvoiceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceWhereInput;
};
/**
 * TenantSubscriptionCountOutputType without action
 */
export type TenantSubscriptionCountOutputTypeCountTenantSubscriptionEventArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TenantSubscriptionEventWhereInput;
};
/**
 * TenantSubscriptionCountOutputType without action
 */
export type TenantSubscriptionCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
export type TenantSubscriptionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    planId?: boolean;
    planPriceId?: boolean;
    status?: boolean;
    startedAt?: boolean;
    trialEndsAt?: boolean;
    currentPeriodStart?: boolean;
    currentPeriodEnd?: boolean;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: boolean;
    gracePeriodEndsAt?: boolean;
    renewalAttempts?: boolean;
    nextRenewalAttemptAt?: boolean;
    canceledAt?: boolean;
    deactivatedAt?: boolean;
    endedAt?: boolean;
    pendingPlanId?: boolean;
    pendingPlanPriceId?: boolean;
    pendingChangeType?: boolean;
    pendingEffectiveAt?: boolean;
    failedPaymentCount?: boolean;
    paymentProvider?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    currentForTenant?: boolean | Prisma.TenantSubscription$currentForTenantArgs<ExtArgs>;
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
    planPrice?: boolean | Prisma.PlanPriceDefaultArgs<ExtArgs>;
    invoice?: boolean | Prisma.TenantSubscription$invoiceArgs<ExtArgs>;
    providerSubscription?: boolean | Prisma.TenantSubscription$providerSubscriptionArgs<ExtArgs>;
    tenantSubscriptionEvent?: boolean | Prisma.TenantSubscription$tenantSubscriptionEventArgs<ExtArgs>;
    payments?: boolean | Prisma.TenantSubscription$paymentsArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantSubscriptionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tenantSubscription"]>;
export type TenantSubscriptionSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    planId?: boolean;
    planPriceId?: boolean;
    status?: boolean;
    startedAt?: boolean;
    trialEndsAt?: boolean;
    currentPeriodStart?: boolean;
    currentPeriodEnd?: boolean;
    cancelAtPeriodEnd?: boolean;
    cancelAt?: boolean;
    gracePeriodEndsAt?: boolean;
    renewalAttempts?: boolean;
    nextRenewalAttemptAt?: boolean;
    canceledAt?: boolean;
    deactivatedAt?: boolean;
    endedAt?: boolean;
    pendingPlanId?: boolean;
    pendingPlanPriceId?: boolean;
    pendingChangeType?: boolean;
    pendingEffectiveAt?: boolean;
    failedPaymentCount?: boolean;
    paymentProvider?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type TenantSubscriptionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "planId" | "planPriceId" | "status" | "startedAt" | "trialEndsAt" | "currentPeriodStart" | "currentPeriodEnd" | "cancelAtPeriodEnd" | "cancelAt" | "gracePeriodEndsAt" | "renewalAttempts" | "nextRenewalAttemptAt" | "canceledAt" | "deactivatedAt" | "endedAt" | "pendingPlanId" | "pendingPlanPriceId" | "pendingChangeType" | "pendingEffectiveAt" | "failedPaymentCount" | "paymentProvider" | "createdAt" | "updatedAt", ExtArgs["result"]["tenantSubscription"]>;
export type TenantSubscriptionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    currentForTenant?: boolean | Prisma.TenantSubscription$currentForTenantArgs<ExtArgs>;
    plan?: boolean | Prisma.SubscriptionPlanDefaultArgs<ExtArgs>;
    planPrice?: boolean | Prisma.PlanPriceDefaultArgs<ExtArgs>;
    invoice?: boolean | Prisma.TenantSubscription$invoiceArgs<ExtArgs>;
    providerSubscription?: boolean | Prisma.TenantSubscription$providerSubscriptionArgs<ExtArgs>;
    tenantSubscriptionEvent?: boolean | Prisma.TenantSubscription$tenantSubscriptionEventArgs<ExtArgs>;
    payments?: boolean | Prisma.TenantSubscription$paymentsArgs<ExtArgs>;
    _count?: boolean | Prisma.TenantSubscriptionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $TenantSubscriptionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TenantSubscription";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        currentForTenant: Prisma.$TenantPayload<ExtArgs> | null;
        plan: Prisma.$SubscriptionPlanPayload<ExtArgs>;
        planPrice: Prisma.$PlanPricePayload<ExtArgs>;
        invoice: Prisma.$InvoicePayload<ExtArgs>[];
        providerSubscription: Prisma.$SubscriptionProviderPayload<ExtArgs> | null;
        tenantSubscriptionEvent: Prisma.$TenantSubscriptionEventPayload<ExtArgs>[];
        payments: Prisma.$PaymentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        planId: string;
        /**
         * *
         *    * The actual price selected by the tenant.
         */
        planPriceId: string;
        status: $Enums.SubscriptionStatus;
        startedAt: Date | null;
        trialEndsAt: Date | null;
        currentPeriodStart: Date | null;
        currentPeriodEnd: Date | null;
        cancelAtPeriodEnd: boolean;
        cancelAt: Date | null;
        gracePeriodEndsAt: Date | null;
        renewalAttempts: number;
        nextRenewalAttemptAt: Date | null;
        canceledAt: Date | null;
        deactivatedAt: Date | null;
        endedAt: Date | null;
        pendingPlanId: string | null;
        pendingPlanPriceId: string | null;
        pendingChangeType: $Enums.PendingChangeType;
        pendingEffectiveAt: Date | null;
        failedPaymentCount: number;
        /**
         * *
         *    * The provider currently responsible for
         *    * recurring billing for this subscription.
         */
        paymentProvider: $Enums.PaymentProvider;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["tenantSubscription"]>;
    composites: {};
};
export type TenantSubscriptionGetPayload<S extends boolean | null | undefined | TenantSubscriptionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload, S>;
export type TenantSubscriptionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TenantSubscriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TenantSubscriptionCountAggregateInputType | true;
};
export interface TenantSubscriptionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TenantSubscription'];
        meta: {
            name: 'TenantSubscription';
        };
    };
    /**
     * Find zero or one TenantSubscription that matches the filter.
     * @param {TenantSubscriptionFindUniqueArgs} args - Arguments to find a TenantSubscription
     * @example
     * // Get one TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TenantSubscriptionFindUniqueArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TenantSubscription that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TenantSubscriptionFindUniqueOrThrowArgs} args - Arguments to find a TenantSubscription
     * @example
     * // Get one TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TenantSubscriptionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TenantSubscription that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionFindFirstArgs} args - Arguments to find a TenantSubscription
     * @example
     * // Get one TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TenantSubscriptionFindFirstArgs>(args?: Prisma.SelectSubset<T, TenantSubscriptionFindFirstArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TenantSubscription that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionFindFirstOrThrowArgs} args - Arguments to find a TenantSubscription
     * @example
     * // Get one TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TenantSubscriptionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TenantSubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TenantSubscriptions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TenantSubscriptions
     * const tenantSubscriptions = await prisma.tenantSubscription.findMany()
     *
     * // Get first 10 TenantSubscriptions
     * const tenantSubscriptions = await prisma.tenantSubscription.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const tenantSubscriptionWithIdOnly = await prisma.tenantSubscription.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TenantSubscriptionFindManyArgs>(args?: Prisma.SelectSubset<T, TenantSubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TenantSubscription.
     * @param {TenantSubscriptionCreateArgs} args - Arguments to create a TenantSubscription.
     * @example
     * // Create one TenantSubscription
     * const TenantSubscription = await prisma.tenantSubscription.create({
     *   data: {
     *     // ... data to create a TenantSubscription
     *   }
     * })
     *
     */
    create<T extends TenantSubscriptionCreateArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionCreateArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TenantSubscriptions.
     * @param {TenantSubscriptionCreateManyArgs} args - Arguments to create many TenantSubscriptions.
     * @example
     * // Create many TenantSubscriptions
     * const tenantSubscription = await prisma.tenantSubscription.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TenantSubscriptionCreateManyArgs>(args?: Prisma.SelectSubset<T, TenantSubscriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a TenantSubscription.
     * @param {TenantSubscriptionDeleteArgs} args - Arguments to delete one TenantSubscription.
     * @example
     * // Delete one TenantSubscription
     * const TenantSubscription = await prisma.tenantSubscription.delete({
     *   where: {
     *     // ... filter to delete one TenantSubscription
     *   }
     * })
     *
     */
    delete<T extends TenantSubscriptionDeleteArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionDeleteArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TenantSubscription.
     * @param {TenantSubscriptionUpdateArgs} args - Arguments to update one TenantSubscription.
     * @example
     * // Update one TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TenantSubscriptionUpdateArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionUpdateArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TenantSubscriptions.
     * @param {TenantSubscriptionDeleteManyArgs} args - Arguments to filter TenantSubscriptions to delete.
     * @example
     * // Delete a few TenantSubscriptions
     * const { count } = await prisma.tenantSubscription.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TenantSubscriptionDeleteManyArgs>(args?: Prisma.SelectSubset<T, TenantSubscriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TenantSubscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TenantSubscriptions
     * const tenantSubscription = await prisma.tenantSubscription.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TenantSubscriptionUpdateManyArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one TenantSubscription.
     * @param {TenantSubscriptionUpsertArgs} args - Arguments to update or create a TenantSubscription.
     * @example
     * // Update or create a TenantSubscription
     * const tenantSubscription = await prisma.tenantSubscription.upsert({
     *   create: {
     *     // ... data to create a TenantSubscription
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TenantSubscription we want to update
     *   }
     * })
     */
    upsert<T extends TenantSubscriptionUpsertArgs>(args: Prisma.SelectSubset<T, TenantSubscriptionUpsertArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TenantSubscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionCountArgs} args - Arguments to filter TenantSubscriptions to count.
     * @example
     * // Count the number of TenantSubscriptions
     * const count = await prisma.tenantSubscription.count({
     *   where: {
     *     // ... the filter for the TenantSubscriptions we want to count
     *   }
     * })
    **/
    count<T extends TenantSubscriptionCountArgs>(args?: Prisma.Subset<T, TenantSubscriptionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TenantSubscriptionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TenantSubscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TenantSubscriptionAggregateArgs>(args: Prisma.Subset<T, TenantSubscriptionAggregateArgs>): Prisma.PrismaPromise<GetTenantSubscriptionAggregateType<T>>;
    /**
     * Group by TenantSubscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TenantSubscriptionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TenantSubscriptionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TenantSubscriptionGroupByArgs['orderBy'];
    } : {
        orderBy?: TenantSubscriptionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TenantSubscriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTenantSubscriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TenantSubscription model
     */
    readonly fields: TenantSubscriptionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TenantSubscription.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TenantSubscriptionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    currentForTenant<T extends Prisma.TenantSubscription$currentForTenantArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscription$currentForTenantArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    plan<T extends Prisma.SubscriptionPlanDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubscriptionPlanDefaultArgs<ExtArgs>>): Prisma.Prisma__SubscriptionPlanClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    planPrice<T extends Prisma.PlanPriceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlanPriceDefaultArgs<ExtArgs>>): Prisma.Prisma__PlanPriceClient<runtime.Types.Result.GetResult<Prisma.$PlanPricePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    invoice<T extends Prisma.TenantSubscription$invoiceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscription$invoiceArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    providerSubscription<T extends Prisma.TenantSubscription$providerSubscriptionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscription$providerSubscriptionArgs<ExtArgs>>): Prisma.Prisma__SubscriptionProviderClient<runtime.Types.Result.GetResult<Prisma.$SubscriptionProviderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    tenantSubscriptionEvent<T extends Prisma.TenantSubscription$tenantSubscriptionEventArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscription$tenantSubscriptionEventArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payments<T extends Prisma.TenantSubscription$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantSubscription$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the TenantSubscription model
 */
export interface TenantSubscriptionFieldRefs {
    readonly id: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly tenantId: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly planId: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly planPriceId: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly status: Prisma.FieldRef<"TenantSubscription", 'SubscriptionStatus'>;
    readonly startedAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly trialEndsAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly currentPeriodStart: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly currentPeriodEnd: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly cancelAtPeriodEnd: Prisma.FieldRef<"TenantSubscription", 'Boolean'>;
    readonly cancelAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly gracePeriodEndsAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly renewalAttempts: Prisma.FieldRef<"TenantSubscription", 'Int'>;
    readonly nextRenewalAttemptAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly canceledAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly deactivatedAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly pendingPlanId: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly pendingPlanPriceId: Prisma.FieldRef<"TenantSubscription", 'String'>;
    readonly pendingChangeType: Prisma.FieldRef<"TenantSubscription", 'PendingChangeType'>;
    readonly pendingEffectiveAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly failedPaymentCount: Prisma.FieldRef<"TenantSubscription", 'Int'>;
    readonly paymentProvider: Prisma.FieldRef<"TenantSubscription", 'PaymentProvider'>;
    readonly createdAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"TenantSubscription", 'DateTime'>;
}
/**
 * TenantSubscription findUnique
 */
export type TenantSubscriptionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TenantSubscription to fetch.
     */
    where: Prisma.TenantSubscriptionWhereUniqueInput;
};
/**
 * TenantSubscription findUniqueOrThrow
 */
export type TenantSubscriptionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TenantSubscription to fetch.
     */
    where: Prisma.TenantSubscriptionWhereUniqueInput;
};
/**
 * TenantSubscription findFirst
 */
export type TenantSubscriptionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TenantSubscription to fetch.
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TenantSubscriptions to fetch.
     */
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TenantSubscriptions.
     */
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TenantSubscriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TenantSubscriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TenantSubscriptions.
     */
    distinct?: Prisma.TenantSubscriptionScalarFieldEnum | Prisma.TenantSubscriptionScalarFieldEnum[];
};
/**
 * TenantSubscription findFirstOrThrow
 */
export type TenantSubscriptionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TenantSubscription to fetch.
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TenantSubscriptions to fetch.
     */
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TenantSubscriptions.
     */
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TenantSubscriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TenantSubscriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TenantSubscriptions.
     */
    distinct?: Prisma.TenantSubscriptionScalarFieldEnum | Prisma.TenantSubscriptionScalarFieldEnum[];
};
/**
 * TenantSubscription findMany
 */
export type TenantSubscriptionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TenantSubscriptions to fetch.
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TenantSubscriptions to fetch.
     */
    orderBy?: Prisma.TenantSubscriptionOrderByWithRelationInput | Prisma.TenantSubscriptionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TenantSubscriptions.
     */
    cursor?: Prisma.TenantSubscriptionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TenantSubscriptions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TenantSubscriptions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TenantSubscriptions.
     */
    distinct?: Prisma.TenantSubscriptionScalarFieldEnum | Prisma.TenantSubscriptionScalarFieldEnum[];
};
/**
 * TenantSubscription create
 */
export type TenantSubscriptionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a TenantSubscription.
     */
    data: Prisma.XOR<Prisma.TenantSubscriptionCreateInput, Prisma.TenantSubscriptionUncheckedCreateInput>;
};
/**
 * TenantSubscription createMany
 */
export type TenantSubscriptionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TenantSubscriptions.
     */
    data: Prisma.TenantSubscriptionCreateManyInput | Prisma.TenantSubscriptionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TenantSubscription update
 */
export type TenantSubscriptionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a TenantSubscription.
     */
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateInput, Prisma.TenantSubscriptionUncheckedUpdateInput>;
    /**
     * Choose, which TenantSubscription to update.
     */
    where: Prisma.TenantSubscriptionWhereUniqueInput;
};
/**
 * TenantSubscription updateMany
 */
export type TenantSubscriptionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TenantSubscriptions.
     */
    data: Prisma.XOR<Prisma.TenantSubscriptionUpdateManyMutationInput, Prisma.TenantSubscriptionUncheckedUpdateManyInput>;
    /**
     * Filter which TenantSubscriptions to update
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * Limit how many TenantSubscriptions to update.
     */
    limit?: number;
};
/**
 * TenantSubscription upsert
 */
export type TenantSubscriptionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the TenantSubscription to update in case it exists.
     */
    where: Prisma.TenantSubscriptionWhereUniqueInput;
    /**
     * In case the TenantSubscription found by the `where` argument doesn't exist, create a new TenantSubscription with this data.
     */
    create: Prisma.XOR<Prisma.TenantSubscriptionCreateInput, Prisma.TenantSubscriptionUncheckedCreateInput>;
    /**
     * In case the TenantSubscription was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TenantSubscriptionUpdateInput, Prisma.TenantSubscriptionUncheckedUpdateInput>;
};
/**
 * TenantSubscription delete
 */
export type TenantSubscriptionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which TenantSubscription to delete.
     */
    where: Prisma.TenantSubscriptionWhereUniqueInput;
};
/**
 * TenantSubscription deleteMany
 */
export type TenantSubscriptionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TenantSubscriptions to delete
     */
    where?: Prisma.TenantSubscriptionWhereInput;
    /**
     * Limit how many TenantSubscriptions to delete.
     */
    limit?: number;
};
/**
 * TenantSubscription.currentForTenant
 */
export type TenantSubscription$currentForTenantArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tenant
     */
    select?: Prisma.TenantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Tenant
     */
    omit?: Prisma.TenantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TenantInclude<ExtArgs> | null;
    where?: Prisma.TenantWhereInput;
};
/**
 * TenantSubscription.invoice
 */
export type TenantSubscription$invoiceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invoice
     */
    select?: Prisma.InvoiceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Invoice
     */
    omit?: Prisma.InvoiceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InvoiceInclude<ExtArgs> | null;
    where?: Prisma.InvoiceWhereInput;
    orderBy?: Prisma.InvoiceOrderByWithRelationInput | Prisma.InvoiceOrderByWithRelationInput[];
    cursor?: Prisma.InvoiceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InvoiceScalarFieldEnum | Prisma.InvoiceScalarFieldEnum[];
};
/**
 * TenantSubscription.providerSubscription
 */
export type TenantSubscription$providerSubscriptionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.SubscriptionProviderWhereInput;
};
/**
 * TenantSubscription.tenantSubscriptionEvent
 */
export type TenantSubscription$tenantSubscriptionEventArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * TenantSubscription.payments
 */
export type TenantSubscription$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: Prisma.PaymentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Payment
     */
    omit?: Prisma.PaymentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PaymentInclude<ExtArgs> | null;
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    cursor?: Prisma.PaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * TenantSubscription without action
 */
export type TenantSubscriptionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=TenantSubscription.d.ts.map