import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Payment
 *
 */
export type PaymentModel = runtime.Types.Result.DefaultSelection<Prisma.$PaymentPayload>;
export type AggregatePayment = {
    _count: PaymentCountAggregateOutputType | null;
    _avg: PaymentAvgAggregateOutputType | null;
    _sum: PaymentSumAggregateOutputType | null;
    _min: PaymentMinAggregateOutputType | null;
    _max: PaymentMaxAggregateOutputType | null;
};
export type PaymentAvgAggregateOutputType = {
    amount: number | null;
    refundedAmount: number | null;
};
export type PaymentSumAggregateOutputType = {
    amount: number | null;
    refundedAmount: number | null;
};
export type PaymentMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    invoiceId: string | null;
    locationId: string | null;
    patientId: string | null;
    subscriptionId: string | null;
    internalRef: string | null;
    providerTransactionRef: string | null;
    provider: $Enums.PaymentProvider | null;
    amount: number | null;
    currency: $Enums.Currency | null;
    status: $Enums.PaymentStatus | null;
    method: $Enums.PaymentMethod | null;
    renewalKey: string | null;
    paidAt: Date | null;
    refundedAmount: number | null;
    refundReason: string | null;
    refundedAt: Date | null;
    webhookEventId: string | null;
    createdById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PaymentMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    invoiceId: string | null;
    locationId: string | null;
    patientId: string | null;
    subscriptionId: string | null;
    internalRef: string | null;
    providerTransactionRef: string | null;
    provider: $Enums.PaymentProvider | null;
    amount: number | null;
    currency: $Enums.Currency | null;
    status: $Enums.PaymentStatus | null;
    method: $Enums.PaymentMethod | null;
    renewalKey: string | null;
    paidAt: Date | null;
    refundedAmount: number | null;
    refundReason: string | null;
    refundedAt: Date | null;
    webhookEventId: string | null;
    createdById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PaymentCountAggregateOutputType = {
    id: number;
    tenantId: number;
    invoiceId: number;
    locationId: number;
    patientId: number;
    subscriptionId: number;
    internalRef: number;
    providerTransactionRef: number;
    provider: number;
    amount: number;
    currency: number;
    status: number;
    method: number;
    renewalKey: number;
    paidAt: number;
    metadata: number;
    refundedAmount: number;
    refundReason: number;
    refundedAt: number;
    webhookEventId: number;
    createdById: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type PaymentAvgAggregateInputType = {
    amount?: true;
    refundedAmount?: true;
};
export type PaymentSumAggregateInputType = {
    amount?: true;
    refundedAmount?: true;
};
export type PaymentMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    invoiceId?: true;
    locationId?: true;
    patientId?: true;
    subscriptionId?: true;
    internalRef?: true;
    providerTransactionRef?: true;
    provider?: true;
    amount?: true;
    currency?: true;
    status?: true;
    method?: true;
    renewalKey?: true;
    paidAt?: true;
    refundedAmount?: true;
    refundReason?: true;
    refundedAt?: true;
    webhookEventId?: true;
    createdById?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PaymentMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    invoiceId?: true;
    locationId?: true;
    patientId?: true;
    subscriptionId?: true;
    internalRef?: true;
    providerTransactionRef?: true;
    provider?: true;
    amount?: true;
    currency?: true;
    status?: true;
    method?: true;
    renewalKey?: true;
    paidAt?: true;
    refundedAmount?: true;
    refundReason?: true;
    refundedAt?: true;
    webhookEventId?: true;
    createdById?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PaymentCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    invoiceId?: true;
    locationId?: true;
    patientId?: true;
    subscriptionId?: true;
    internalRef?: true;
    providerTransactionRef?: true;
    provider?: true;
    amount?: true;
    currency?: true;
    status?: true;
    method?: true;
    renewalKey?: true;
    paidAt?: true;
    metadata?: true;
    refundedAmount?: true;
    refundReason?: true;
    refundedAt?: true;
    webhookEventId?: true;
    createdById?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type PaymentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Payment to aggregate.
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Payments to fetch.
     */
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PaymentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Payments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Payments
    **/
    _count?: true | PaymentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PaymentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PaymentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PaymentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PaymentMaxAggregateInputType;
};
export type GetPaymentAggregateType<T extends PaymentAggregateArgs> = {
    [P in keyof T & keyof AggregatePayment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayment[P]> : Prisma.GetScalarType<T[P], AggregatePayment[P]>;
};
export type PaymentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithAggregationInput | Prisma.PaymentOrderByWithAggregationInput[];
    by: Prisma.PaymentScalarFieldEnum[] | Prisma.PaymentScalarFieldEnum;
    having?: Prisma.PaymentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PaymentCountAggregateInputType | true;
    _avg?: PaymentAvgAggregateInputType;
    _sum?: PaymentSumAggregateInputType;
    _min?: PaymentMinAggregateInputType;
    _max?: PaymentMaxAggregateInputType;
};
export type PaymentGroupByOutputType = {
    id: string;
    tenantId: string;
    invoiceId: string | null;
    locationId: string | null;
    patientId: string | null;
    subscriptionId: string | null;
    internalRef: string;
    providerTransactionRef: string | null;
    provider: $Enums.PaymentProvider | null;
    amount: number;
    currency: $Enums.Currency;
    status: $Enums.PaymentStatus;
    method: $Enums.PaymentMethod | null;
    renewalKey: string | null;
    paidAt: Date | null;
    metadata: runtime.JsonValue | null;
    refundedAmount: number | null;
    refundReason: string | null;
    refundedAt: Date | null;
    webhookEventId: string | null;
    createdById: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: PaymentCountAggregateOutputType | null;
    _avg: PaymentAvgAggregateOutputType | null;
    _sum: PaymentSumAggregateOutputType | null;
    _min: PaymentMinAggregateOutputType | null;
    _max: PaymentMaxAggregateOutputType | null;
};
export type GetPaymentGroupByPayload<T extends PaymentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PaymentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PaymentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PaymentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PaymentGroupByOutputType[P]>;
}>>;
export type PaymentWhereInput = {
    AND?: Prisma.PaymentWhereInput | Prisma.PaymentWhereInput[];
    OR?: Prisma.PaymentWhereInput[];
    NOT?: Prisma.PaymentWhereInput | Prisma.PaymentWhereInput[];
    id?: Prisma.StringFilter<"Payment"> | string;
    tenantId?: Prisma.StringFilter<"Payment"> | string;
    invoiceId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    locationId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    patientId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    subscriptionId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    internalRef?: Prisma.StringFilter<"Payment"> | string;
    providerTransactionRef?: Prisma.StringNullableFilter<"Payment"> | string | null;
    provider?: Prisma.EnumPaymentProviderNullableFilter<"Payment"> | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFilter<"Payment"> | number;
    currency?: Prisma.EnumCurrencyFilter<"Payment"> | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus;
    method?: Prisma.EnumPaymentMethodNullableFilter<"Payment"> | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.StringNullableFilter<"Payment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"Payment">;
    refundedAmount?: Prisma.IntNullableFilter<"Payment"> | number | null;
    refundReason?: Prisma.StringNullableFilter<"Payment"> | string | null;
    refundedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    webhookEventId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    createdById?: Prisma.StringNullableFilter<"Payment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    invoice?: Prisma.XOR<Prisma.InvoiceNullableScalarRelationFilter, Prisma.InvoiceWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    patient?: Prisma.XOR<Prisma.PatientNullableScalarRelationFilter, Prisma.PatientWhereInput> | null;
    subscription?: Prisma.XOR<Prisma.TenantSubscriptionNullableScalarRelationFilter, Prisma.TenantSubscriptionWhereInput> | null;
    webhookEvent?: Prisma.XOR<Prisma.PaymentWebhookEventNullableScalarRelationFilter, Prisma.PaymentWebhookEventWhereInput> | null;
    createdBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type PaymentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    invoiceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    patientId?: Prisma.SortOrderInput | Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    internalRef?: Prisma.SortOrder;
    providerTransactionRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    provider?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    method?: Prisma.SortOrderInput | Prisma.SortOrder;
    renewalKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    webhookEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    invoice?: Prisma.InvoiceOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    subscription?: Prisma.TenantSubscriptionOrderByWithRelationInput;
    webhookEvent?: Prisma.PaymentWebhookEventOrderByWithRelationInput;
    createdBy?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.PaymentOrderByRelevanceInput;
};
export type PaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    webhookEventId?: string;
    tenantId_internalRef?: Prisma.PaymentTenantIdInternalRefCompoundUniqueInput;
    provider_providerTransactionRef?: Prisma.PaymentProviderProviderTransactionRefCompoundUniqueInput;
    subscriptionId_renewalKey?: Prisma.PaymentSubscriptionIdRenewalKeyCompoundUniqueInput;
    AND?: Prisma.PaymentWhereInput | Prisma.PaymentWhereInput[];
    OR?: Prisma.PaymentWhereInput[];
    NOT?: Prisma.PaymentWhereInput | Prisma.PaymentWhereInput[];
    tenantId?: Prisma.StringFilter<"Payment"> | string;
    invoiceId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    locationId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    patientId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    subscriptionId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    internalRef?: Prisma.StringFilter<"Payment"> | string;
    providerTransactionRef?: Prisma.StringNullableFilter<"Payment"> | string | null;
    provider?: Prisma.EnumPaymentProviderNullableFilter<"Payment"> | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFilter<"Payment"> | number;
    currency?: Prisma.EnumCurrencyFilter<"Payment"> | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus;
    method?: Prisma.EnumPaymentMethodNullableFilter<"Payment"> | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.StringNullableFilter<"Payment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"Payment">;
    refundedAmount?: Prisma.IntNullableFilter<"Payment"> | number | null;
    refundReason?: Prisma.StringNullableFilter<"Payment"> | string | null;
    refundedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    createdById?: Prisma.StringNullableFilter<"Payment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    invoice?: Prisma.XOR<Prisma.InvoiceNullableScalarRelationFilter, Prisma.InvoiceWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    patient?: Prisma.XOR<Prisma.PatientNullableScalarRelationFilter, Prisma.PatientWhereInput> | null;
    subscription?: Prisma.XOR<Prisma.TenantSubscriptionNullableScalarRelationFilter, Prisma.TenantSubscriptionWhereInput> | null;
    webhookEvent?: Prisma.XOR<Prisma.PaymentWebhookEventNullableScalarRelationFilter, Prisma.PaymentWebhookEventWhereInput> | null;
    createdBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "webhookEventId" | "tenantId_internalRef" | "provider_providerTransactionRef" | "subscriptionId_renewalKey">;
export type PaymentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    invoiceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    patientId?: Prisma.SortOrderInput | Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    internalRef?: Prisma.SortOrder;
    providerTransactionRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    provider?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    method?: Prisma.SortOrderInput | Prisma.SortOrder;
    renewalKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    webhookEventId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PaymentCountOrderByAggregateInput;
    _avg?: Prisma.PaymentAvgOrderByAggregateInput;
    _max?: Prisma.PaymentMaxOrderByAggregateInput;
    _min?: Prisma.PaymentMinOrderByAggregateInput;
    _sum?: Prisma.PaymentSumOrderByAggregateInput;
};
export type PaymentScalarWhereWithAggregatesInput = {
    AND?: Prisma.PaymentScalarWhereWithAggregatesInput | Prisma.PaymentScalarWhereWithAggregatesInput[];
    OR?: Prisma.PaymentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PaymentScalarWhereWithAggregatesInput | Prisma.PaymentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Payment"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Payment"> | string;
    invoiceId?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    patientId?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    subscriptionId?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    internalRef?: Prisma.StringWithAggregatesFilter<"Payment"> | string;
    providerTransactionRef?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    provider?: Prisma.EnumPaymentProviderNullableWithAggregatesFilter<"Payment"> | $Enums.PaymentProvider | null;
    amount?: Prisma.IntWithAggregatesFilter<"Payment"> | number;
    currency?: Prisma.EnumCurrencyWithAggregatesFilter<"Payment"> | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusWithAggregatesFilter<"Payment"> | $Enums.PaymentStatus;
    method?: Prisma.EnumPaymentMethodNullableWithAggregatesFilter<"Payment"> | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    paidAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"Payment">;
    refundedAmount?: Prisma.IntNullableWithAggregatesFilter<"Payment"> | number | null;
    refundReason?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    refundedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null;
    webhookEventId?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    createdById?: Prisma.StringNullableWithAggregatesFilter<"Payment"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Payment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Payment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null;
};
export type PaymentCreateInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManyInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentListRelationFilter = {
    every?: Prisma.PaymentWhereInput;
    some?: Prisma.PaymentWhereInput;
    none?: Prisma.PaymentWhereInput;
};
export type PaymentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PaymentOrderByRelevanceInput = {
    fields: Prisma.PaymentOrderByRelevanceFieldEnum | Prisma.PaymentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PaymentTenantIdInternalRefCompoundUniqueInput = {
    tenantId: string;
    internalRef: string;
};
export type PaymentProviderProviderTransactionRefCompoundUniqueInput = {
    provider: $Enums.PaymentProvider;
    providerTransactionRef: string;
};
export type PaymentSubscriptionIdRenewalKeyCompoundUniqueInput = {
    subscriptionId: string;
    renewalKey: string;
};
export type PaymentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    invoiceId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    internalRef?: Prisma.SortOrder;
    providerTransactionRef?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    renewalKey?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    refundReason?: Prisma.SortOrder;
    refundedAt?: Prisma.SortOrder;
    webhookEventId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PaymentAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
};
export type PaymentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    invoiceId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    internalRef?: Prisma.SortOrder;
    providerTransactionRef?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    renewalKey?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    refundReason?: Prisma.SortOrder;
    refundedAt?: Prisma.SortOrder;
    webhookEventId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PaymentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    invoiceId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    internalRef?: Prisma.SortOrder;
    providerTransactionRef?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    renewalKey?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    refundReason?: Prisma.SortOrder;
    refundedAt?: Prisma.SortOrder;
    webhookEventId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PaymentSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
};
export type PaymentNullableScalarRelationFilter = {
    is?: Prisma.PaymentWhereInput | null;
    isNot?: Prisma.PaymentWhereInput | null;
};
export type PaymentCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput> | Prisma.PaymentCreateWithoutCreatedByInput[] | Prisma.PaymentUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutCreatedByInput | Prisma.PaymentCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.PaymentCreateManyCreatedByInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput> | Prisma.PaymentCreateWithoutCreatedByInput[] | Prisma.PaymentUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutCreatedByInput | Prisma.PaymentCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.PaymentCreateManyCreatedByInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput> | Prisma.PaymentCreateWithoutCreatedByInput[] | Prisma.PaymentUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutCreatedByInput | Prisma.PaymentCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.PaymentUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.PaymentCreateManyCreatedByInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.PaymentUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutCreatedByInput | Prisma.PaymentUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput> | Prisma.PaymentCreateWithoutCreatedByInput[] | Prisma.PaymentUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutCreatedByInput | Prisma.PaymentCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.PaymentUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.PaymentCreateManyCreatedByInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.PaymentUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutCreatedByInput | Prisma.PaymentUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentCreateNestedManyWithoutInvoiceInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput> | Prisma.PaymentCreateWithoutInvoiceInput[] | Prisma.PaymentUncheckedCreateWithoutInvoiceInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutInvoiceInput | Prisma.PaymentCreateOrConnectWithoutInvoiceInput[];
    createMany?: Prisma.PaymentCreateManyInvoiceInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput> | Prisma.PaymentCreateWithoutInvoiceInput[] | Prisma.PaymentUncheckedCreateWithoutInvoiceInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutInvoiceInput | Prisma.PaymentCreateOrConnectWithoutInvoiceInput[];
    createMany?: Prisma.PaymentCreateManyInvoiceInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutInvoiceNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput> | Prisma.PaymentCreateWithoutInvoiceInput[] | Prisma.PaymentUncheckedCreateWithoutInvoiceInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutInvoiceInput | Prisma.PaymentCreateOrConnectWithoutInvoiceInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutInvoiceInput | Prisma.PaymentUpsertWithWhereUniqueWithoutInvoiceInput[];
    createMany?: Prisma.PaymentCreateManyInvoiceInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutInvoiceInput | Prisma.PaymentUpdateWithWhereUniqueWithoutInvoiceInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutInvoiceInput | Prisma.PaymentUpdateManyWithWhereWithoutInvoiceInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput> | Prisma.PaymentCreateWithoutInvoiceInput[] | Prisma.PaymentUncheckedCreateWithoutInvoiceInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutInvoiceInput | Prisma.PaymentCreateOrConnectWithoutInvoiceInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutInvoiceInput | Prisma.PaymentUpsertWithWhereUniqueWithoutInvoiceInput[];
    createMany?: Prisma.PaymentCreateManyInvoiceInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutInvoiceInput | Prisma.PaymentUpdateWithWhereUniqueWithoutInvoiceInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutInvoiceInput | Prisma.PaymentUpdateManyWithWhereWithoutInvoiceInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type NullableEnumPaymentProviderFieldUpdateOperationsInput = {
    set?: $Enums.PaymentProvider | null;
};
export type EnumPaymentStatusFieldUpdateOperationsInput = {
    set?: $Enums.PaymentStatus;
};
export type NullableEnumPaymentMethodFieldUpdateOperationsInput = {
    set?: $Enums.PaymentMethod | null;
};
export type PaymentCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput> | Prisma.PaymentCreateWithoutLocationInput[] | Prisma.PaymentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutLocationInput | Prisma.PaymentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.PaymentCreateManyLocationInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput> | Prisma.PaymentCreateWithoutLocationInput[] | Prisma.PaymentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutLocationInput | Prisma.PaymentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.PaymentCreateManyLocationInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput> | Prisma.PaymentCreateWithoutLocationInput[] | Prisma.PaymentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutLocationInput | Prisma.PaymentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutLocationInput | Prisma.PaymentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.PaymentCreateManyLocationInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutLocationInput | Prisma.PaymentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutLocationInput | Prisma.PaymentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput> | Prisma.PaymentCreateWithoutLocationInput[] | Prisma.PaymentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutLocationInput | Prisma.PaymentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutLocationInput | Prisma.PaymentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.PaymentCreateManyLocationInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutLocationInput | Prisma.PaymentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutLocationInput | Prisma.PaymentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput> | Prisma.PaymentCreateWithoutPatientInput[] | Prisma.PaymentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutPatientInput | Prisma.PaymentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.PaymentCreateManyPatientInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput> | Prisma.PaymentCreateWithoutPatientInput[] | Prisma.PaymentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutPatientInput | Prisma.PaymentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.PaymentCreateManyPatientInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput> | Prisma.PaymentCreateWithoutPatientInput[] | Prisma.PaymentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutPatientInput | Prisma.PaymentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutPatientInput | Prisma.PaymentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.PaymentCreateManyPatientInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutPatientInput | Prisma.PaymentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutPatientInput | Prisma.PaymentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput> | Prisma.PaymentCreateWithoutPatientInput[] | Prisma.PaymentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutPatientInput | Prisma.PaymentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutPatientInput | Prisma.PaymentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.PaymentCreateManyPatientInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutPatientInput | Prisma.PaymentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutPatientInput | Prisma.PaymentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentCreateNestedManyWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput> | Prisma.PaymentCreateWithoutSubscriptionInput[] | Prisma.PaymentUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutSubscriptionInput | Prisma.PaymentCreateOrConnectWithoutSubscriptionInput[];
    createMany?: Prisma.PaymentCreateManySubscriptionInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput> | Prisma.PaymentCreateWithoutSubscriptionInput[] | Prisma.PaymentUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutSubscriptionInput | Prisma.PaymentCreateOrConnectWithoutSubscriptionInput[];
    createMany?: Prisma.PaymentCreateManySubscriptionInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput> | Prisma.PaymentCreateWithoutSubscriptionInput[] | Prisma.PaymentUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutSubscriptionInput | Prisma.PaymentCreateOrConnectWithoutSubscriptionInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutSubscriptionInput | Prisma.PaymentUpsertWithWhereUniqueWithoutSubscriptionInput[];
    createMany?: Prisma.PaymentCreateManySubscriptionInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutSubscriptionInput | Prisma.PaymentUpdateWithWhereUniqueWithoutSubscriptionInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutSubscriptionInput | Prisma.PaymentUpdateManyWithWhereWithoutSubscriptionInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput> | Prisma.PaymentCreateWithoutSubscriptionInput[] | Prisma.PaymentUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutSubscriptionInput | Prisma.PaymentCreateOrConnectWithoutSubscriptionInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutSubscriptionInput | Prisma.PaymentUpsertWithWhereUniqueWithoutSubscriptionInput[];
    createMany?: Prisma.PaymentCreateManySubscriptionInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutSubscriptionInput | Prisma.PaymentUpdateWithWhereUniqueWithoutSubscriptionInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutSubscriptionInput | Prisma.PaymentUpdateManyWithWhereWithoutSubscriptionInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentCreateNestedOneWithoutWebhookEventInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutWebhookEventInput;
    connect?: Prisma.PaymentWhereUniqueInput;
};
export type PaymentUncheckedCreateNestedOneWithoutWebhookEventInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutWebhookEventInput;
    connect?: Prisma.PaymentWhereUniqueInput;
};
export type PaymentUpdateOneWithoutWebhookEventNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutWebhookEventInput;
    upsert?: Prisma.PaymentUpsertWithoutWebhookEventInput;
    disconnect?: Prisma.PaymentWhereInput | boolean;
    delete?: Prisma.PaymentWhereInput | boolean;
    connect?: Prisma.PaymentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PaymentUpdateToOneWithWhereWithoutWebhookEventInput, Prisma.PaymentUpdateWithoutWebhookEventInput>, Prisma.PaymentUncheckedUpdateWithoutWebhookEventInput>;
};
export type PaymentUncheckedUpdateOneWithoutWebhookEventNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutWebhookEventInput;
    upsert?: Prisma.PaymentUpsertWithoutWebhookEventInput;
    disconnect?: Prisma.PaymentWhereInput | boolean;
    delete?: Prisma.PaymentWhereInput | boolean;
    connect?: Prisma.PaymentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PaymentUpdateToOneWithWhereWithoutWebhookEventInput, Prisma.PaymentUpdateWithoutWebhookEventInput>, Prisma.PaymentUncheckedUpdateWithoutWebhookEventInput>;
};
export type PaymentCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput> | Prisma.PaymentCreateWithoutTenantInput[] | Prisma.PaymentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutTenantInput | Prisma.PaymentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PaymentCreateManyTenantInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput> | Prisma.PaymentCreateWithoutTenantInput[] | Prisma.PaymentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutTenantInput | Prisma.PaymentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PaymentCreateManyTenantInputEnvelope;
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
};
export type PaymentUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput> | Prisma.PaymentCreateWithoutTenantInput[] | Prisma.PaymentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutTenantInput | Prisma.PaymentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutTenantInput | Prisma.PaymentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PaymentCreateManyTenantInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutTenantInput | Prisma.PaymentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutTenantInput | Prisma.PaymentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput> | Prisma.PaymentCreateWithoutTenantInput[] | Prisma.PaymentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PaymentCreateOrConnectWithoutTenantInput | Prisma.PaymentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PaymentUpsertWithWhereUniqueWithoutTenantInput | Prisma.PaymentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PaymentCreateManyTenantInputEnvelope;
    set?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    disconnect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    delete?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    connect?: Prisma.PaymentWhereUniqueInput | Prisma.PaymentWhereUniqueInput[];
    update?: Prisma.PaymentUpdateWithWhereUniqueWithoutTenantInput | Prisma.PaymentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PaymentUpdateManyWithWhereWithoutTenantInput | Prisma.PaymentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
};
export type PaymentCreateWithoutCreatedByInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
};
export type PaymentUncheckedCreateWithoutCreatedByInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutCreatedByInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput>;
};
export type PaymentCreateManyCreatedByInputEnvelope = {
    data: Prisma.PaymentCreateManyCreatedByInput | Prisma.PaymentCreateManyCreatedByInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutCreatedByInput, Prisma.PaymentUncheckedUpdateWithoutCreatedByInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutCreatedByInput, Prisma.PaymentUncheckedCreateWithoutCreatedByInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutCreatedByInput, Prisma.PaymentUncheckedUpdateWithoutCreatedByInput>;
};
export type PaymentUpdateManyWithWhereWithoutCreatedByInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutCreatedByInput>;
};
export type PaymentScalarWhereInput = {
    AND?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
    OR?: Prisma.PaymentScalarWhereInput[];
    NOT?: Prisma.PaymentScalarWhereInput | Prisma.PaymentScalarWhereInput[];
    id?: Prisma.StringFilter<"Payment"> | string;
    tenantId?: Prisma.StringFilter<"Payment"> | string;
    invoiceId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    locationId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    patientId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    subscriptionId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    internalRef?: Prisma.StringFilter<"Payment"> | string;
    providerTransactionRef?: Prisma.StringNullableFilter<"Payment"> | string | null;
    provider?: Prisma.EnumPaymentProviderNullableFilter<"Payment"> | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFilter<"Payment"> | number;
    currency?: Prisma.EnumCurrencyFilter<"Payment"> | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus;
    method?: Prisma.EnumPaymentMethodNullableFilter<"Payment"> | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.StringNullableFilter<"Payment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"Payment">;
    refundedAmount?: Prisma.IntNullableFilter<"Payment"> | number | null;
    refundReason?: Prisma.StringNullableFilter<"Payment"> | string | null;
    refundedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
    webhookEventId?: Prisma.StringNullableFilter<"Payment"> | string | null;
    createdById?: Prisma.StringNullableFilter<"Payment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Payment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Payment"> | Date | string | null;
};
export type PaymentCreateWithoutInvoiceInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutInvoiceInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutInvoiceInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput>;
};
export type PaymentCreateManyInvoiceInputEnvelope = {
    data: Prisma.PaymentCreateManyInvoiceInput | Prisma.PaymentCreateManyInvoiceInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutInvoiceInput, Prisma.PaymentUncheckedUpdateWithoutInvoiceInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutInvoiceInput, Prisma.PaymentUncheckedCreateWithoutInvoiceInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutInvoiceInput, Prisma.PaymentUncheckedUpdateWithoutInvoiceInput>;
};
export type PaymentUpdateManyWithWhereWithoutInvoiceInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutInvoiceInput>;
};
export type PaymentCreateWithoutLocationInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutLocationInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput>;
};
export type PaymentCreateManyLocationInputEnvelope = {
    data: Prisma.PaymentCreateManyLocationInput | Prisma.PaymentCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutLocationInput, Prisma.PaymentUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutLocationInput, Prisma.PaymentUncheckedCreateWithoutLocationInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutLocationInput, Prisma.PaymentUncheckedUpdateWithoutLocationInput>;
};
export type PaymentUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutLocationInput>;
};
export type PaymentCreateWithoutPatientInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutPatientInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput>;
};
export type PaymentCreateManyPatientInputEnvelope = {
    data: Prisma.PaymentCreateManyPatientInput | Prisma.PaymentCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutPatientInput, Prisma.PaymentUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutPatientInput, Prisma.PaymentUncheckedCreateWithoutPatientInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutPatientInput, Prisma.PaymentUncheckedUpdateWithoutPatientInput>;
};
export type PaymentUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutPatientInput>;
};
export type PaymentCreateWithoutSubscriptionInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutSubscriptionInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutSubscriptionInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput>;
};
export type PaymentCreateManySubscriptionInputEnvelope = {
    data: Prisma.PaymentCreateManySubscriptionInput | Prisma.PaymentCreateManySubscriptionInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutSubscriptionInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutSubscriptionInput, Prisma.PaymentUncheckedUpdateWithoutSubscriptionInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutSubscriptionInput, Prisma.PaymentUncheckedCreateWithoutSubscriptionInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutSubscriptionInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutSubscriptionInput, Prisma.PaymentUncheckedUpdateWithoutSubscriptionInput>;
};
export type PaymentUpdateManyWithWhereWithoutSubscriptionInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionInput>;
};
export type PaymentCreateWithoutWebhookEventInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPaymentsInput;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutWebhookEventInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutWebhookEventInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
};
export type PaymentUpsertWithoutWebhookEventInput = {
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutWebhookEventInput, Prisma.PaymentUncheckedUpdateWithoutWebhookEventInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutWebhookEventInput, Prisma.PaymentUncheckedCreateWithoutWebhookEventInput>;
    where?: Prisma.PaymentWhereInput;
};
export type PaymentUpdateToOneWithWhereWithoutWebhookEventInput = {
    where?: Prisma.PaymentWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutWebhookEventInput, Prisma.PaymentUncheckedUpdateWithoutWebhookEventInput>;
};
export type PaymentUpdateWithoutWebhookEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutWebhookEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateWithoutTenantInput = {
    id?: string;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    invoice?: Prisma.InvoiceCreateNestedOneWithoutPaymentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutPaymentsInput;
    patient?: Prisma.PatientCreateNestedOneWithoutPaymentsInput;
    subscription?: Prisma.TenantSubscriptionCreateNestedOneWithoutPaymentsInput;
    webhookEvent?: Prisma.PaymentWebhookEventCreateNestedOneWithoutPaymentInput;
    createdBy?: Prisma.UserCreateNestedOneWithoutCreatedPaymentsInput;
};
export type PaymentUncheckedCreateWithoutTenantInput = {
    id?: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentCreateOrConnectWithoutTenantInput = {
    where: Prisma.PaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput>;
};
export type PaymentCreateManyTenantInputEnvelope = {
    data: Prisma.PaymentCreateManyTenantInput | Prisma.PaymentCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type PaymentUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaymentUpdateWithoutTenantInput, Prisma.PaymentUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.PaymentCreateWithoutTenantInput, Prisma.PaymentUncheckedCreateWithoutTenantInput>;
};
export type PaymentUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaymentUpdateWithoutTenantInput, Prisma.PaymentUncheckedUpdateWithoutTenantInput>;
};
export type PaymentUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.PaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyWithoutTenantInput>;
};
export type PaymentCreateManyCreatedByInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
};
export type PaymentUncheckedUpdateWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManyInvoiceInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutInvoiceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutInvoiceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutInvoiceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManySubscriptionInput = {
    id?: string;
    tenantId: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPaymentsNestedInput;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentCreateManyTenantInput = {
    id?: string;
    invoiceId?: string | null;
    locationId?: string | null;
    patientId?: string | null;
    subscriptionId?: string | null;
    internalRef: string;
    providerTransactionRef?: string | null;
    provider?: $Enums.PaymentProvider | null;
    amount: number;
    currency?: $Enums.Currency;
    status?: $Enums.PaymentStatus;
    method?: $Enums.PaymentMethod | null;
    renewalKey?: string | null;
    paidAt?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: number | null;
    refundReason?: string | null;
    refundedAt?: Date | string | null;
    webhookEventId?: string | null;
    createdById?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PaymentUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    invoice?: Prisma.InvoiceUpdateOneWithoutPaymentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutPaymentsNestedInput;
    patient?: Prisma.PatientUpdateOneWithoutPaymentsNestedInput;
    subscription?: Prisma.TenantSubscriptionUpdateOneWithoutPaymentsNestedInput;
    webhookEvent?: Prisma.PaymentWebhookEventUpdateOneWithoutPaymentNestedInput;
    createdBy?: Prisma.UserUpdateOneWithoutCreatedPaymentsNestedInput;
};
export type PaymentUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    invoiceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    patientId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subscriptionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    internalRef?: Prisma.StringFieldUpdateOperationsInput | string;
    providerTransactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    provider?: Prisma.NullableEnumPaymentProviderFieldUpdateOperationsInput | $Enums.PaymentProvider | null;
    amount?: Prisma.IntFieldUpdateOperationsInput | number;
    currency?: Prisma.EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency;
    status?: Prisma.EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus;
    method?: Prisma.NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null;
    renewalKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    refundedAmount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    refundReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    webhookEventId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    invoiceId?: boolean;
    locationId?: boolean;
    patientId?: boolean;
    subscriptionId?: boolean;
    internalRef?: boolean;
    providerTransactionRef?: boolean;
    provider?: boolean;
    amount?: boolean;
    currency?: boolean;
    status?: boolean;
    method?: boolean;
    renewalKey?: boolean;
    paidAt?: boolean;
    metadata?: boolean;
    refundedAmount?: boolean;
    refundReason?: boolean;
    refundedAt?: boolean;
    webhookEventId?: boolean;
    createdById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    invoice?: boolean | Prisma.Payment$invoiceArgs<ExtArgs>;
    location?: boolean | Prisma.Payment$locationArgs<ExtArgs>;
    patient?: boolean | Prisma.Payment$patientArgs<ExtArgs>;
    subscription?: boolean | Prisma.Payment$subscriptionArgs<ExtArgs>;
    webhookEvent?: boolean | Prisma.Payment$webhookEventArgs<ExtArgs>;
    createdBy?: boolean | Prisma.Payment$createdByArgs<ExtArgs>;
}, ExtArgs["result"]["payment"]>;
export type PaymentSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    invoiceId?: boolean;
    locationId?: boolean;
    patientId?: boolean;
    subscriptionId?: boolean;
    internalRef?: boolean;
    providerTransactionRef?: boolean;
    provider?: boolean;
    amount?: boolean;
    currency?: boolean;
    status?: boolean;
    method?: boolean;
    renewalKey?: boolean;
    paidAt?: boolean;
    metadata?: boolean;
    refundedAmount?: boolean;
    refundReason?: boolean;
    refundedAt?: boolean;
    webhookEventId?: boolean;
    createdById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type PaymentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "invoiceId" | "locationId" | "patientId" | "subscriptionId" | "internalRef" | "providerTransactionRef" | "provider" | "amount" | "currency" | "status" | "method" | "renewalKey" | "paidAt" | "metadata" | "refundedAmount" | "refundReason" | "refundedAt" | "webhookEventId" | "createdById" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["payment"]>;
export type PaymentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    invoice?: boolean | Prisma.Payment$invoiceArgs<ExtArgs>;
    location?: boolean | Prisma.Payment$locationArgs<ExtArgs>;
    patient?: boolean | Prisma.Payment$patientArgs<ExtArgs>;
    subscription?: boolean | Prisma.Payment$subscriptionArgs<ExtArgs>;
    webhookEvent?: boolean | Prisma.Payment$webhookEventArgs<ExtArgs>;
    createdBy?: boolean | Prisma.Payment$createdByArgs<ExtArgs>;
};
export type $PaymentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Payment";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        invoice: Prisma.$InvoicePayload<ExtArgs> | null;
        location: Prisma.$LocationPayload<ExtArgs> | null;
        patient: Prisma.$PatientPayload<ExtArgs> | null;
        subscription: Prisma.$TenantSubscriptionPayload<ExtArgs> | null;
        webhookEvent: Prisma.$PaymentWebhookEventPayload<ExtArgs> | null;
        createdBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        invoiceId: string | null;
        locationId: string | null;
        patientId: string | null;
        subscriptionId: string | null;
        internalRef: string;
        providerTransactionRef: string | null;
        provider: $Enums.PaymentProvider | null;
        amount: number;
        currency: $Enums.Currency;
        status: $Enums.PaymentStatus;
        method: $Enums.PaymentMethod | null;
        renewalKey: string | null;
        paidAt: Date | null;
        metadata: runtime.JsonValue | null;
        refundedAmount: number | null;
        refundReason: string | null;
        refundedAt: Date | null;
        webhookEventId: string | null;
        createdById: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["payment"]>;
    composites: {};
};
export type PaymentGetPayload<S extends boolean | null | undefined | PaymentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PaymentPayload, S>;
export type PaymentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PaymentCountAggregateInputType | true;
};
export interface PaymentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Payment'];
        meta: {
            name: 'Payment';
        };
    };
    /**
     * Find zero or one Payment that matches the filter.
     * @param {PaymentFindUniqueArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentFindUniqueArgs>(args: Prisma.SelectSubset<T, PaymentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Payment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentFindUniqueOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Payment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentFindFirstArgs>(args?: Prisma.SelectSubset<T, PaymentFindFirstArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Payment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Payments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payments
     * const payments = await prisma.payment.findMany()
     *
     * // Get first 10 Payments
     * const payments = await prisma.payment.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const paymentWithIdOnly = await prisma.payment.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PaymentFindManyArgs>(args?: Prisma.SelectSubset<T, PaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Payment.
     * @param {PaymentCreateArgs} args - Arguments to create a Payment.
     * @example
     * // Create one Payment
     * const Payment = await prisma.payment.create({
     *   data: {
     *     // ... data to create a Payment
     *   }
     * })
     *
     */
    create<T extends PaymentCreateArgs>(args: Prisma.SelectSubset<T, PaymentCreateArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Payments.
     * @param {PaymentCreateManyArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PaymentCreateManyArgs>(args?: Prisma.SelectSubset<T, PaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Payment.
     * @param {PaymentDeleteArgs} args - Arguments to delete one Payment.
     * @example
     * // Delete one Payment
     * const Payment = await prisma.payment.delete({
     *   where: {
     *     // ... filter to delete one Payment
     *   }
     * })
     *
     */
    delete<T extends PaymentDeleteArgs>(args: Prisma.SelectSubset<T, PaymentDeleteArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Payment.
     * @param {PaymentUpdateArgs} args - Arguments to update one Payment.
     * @example
     * // Update one Payment
     * const payment = await prisma.payment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PaymentUpdateArgs>(args: Prisma.SelectSubset<T, PaymentUpdateArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Payments.
     * @param {PaymentDeleteManyArgs} args - Arguments to filter Payments to delete.
     * @example
     * // Delete a few Payments
     * const { count } = await prisma.payment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PaymentDeleteManyArgs>(args?: Prisma.SelectSubset<T, PaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PaymentUpdateManyArgs>(args: Prisma.SelectSubset<T, PaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Payment.
     * @param {PaymentUpsertArgs} args - Arguments to update or create a Payment.
     * @example
     * // Update or create a Payment
     * const payment = await prisma.payment.upsert({
     *   create: {
     *     // ... data to create a Payment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment we want to update
     *   }
     * })
     */
    upsert<T extends PaymentUpsertArgs>(args: Prisma.SelectSubset<T, PaymentUpsertArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentCountArgs} args - Arguments to filter Payments to count.
     * @example
     * // Count the number of Payments
     * const count = await prisma.payment.count({
     *   where: {
     *     // ... the filter for the Payments we want to count
     *   }
     * })
    **/
    count<T extends PaymentCountArgs>(args?: Prisma.Subset<T, PaymentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PaymentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaymentAggregateArgs>(args: Prisma.Subset<T, PaymentAggregateArgs>): Prisma.PrismaPromise<GetPaymentAggregateType<T>>;
    /**
     * Group by Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PaymentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PaymentGroupByArgs['orderBy'];
    } : {
        orderBy?: PaymentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Payment model
     */
    readonly fields: PaymentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Payment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PaymentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    invoice<T extends Prisma.Payment$invoiceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$invoiceArgs<ExtArgs>>): Prisma.Prisma__InvoiceClient<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.Payment$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.Payment$patientArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$patientArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    subscription<T extends Prisma.Payment$subscriptionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$subscriptionArgs<ExtArgs>>): Prisma.Prisma__TenantSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$TenantSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    webhookEvent<T extends Prisma.Payment$webhookEventArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$webhookEventArgs<ExtArgs>>): Prisma.Prisma__PaymentWebhookEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentWebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    createdBy<T extends Prisma.Payment$createdByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Payment$createdByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Payment model
 */
export interface PaymentFieldRefs {
    readonly id: Prisma.FieldRef<"Payment", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Payment", 'String'>;
    readonly invoiceId: Prisma.FieldRef<"Payment", 'String'>;
    readonly locationId: Prisma.FieldRef<"Payment", 'String'>;
    readonly patientId: Prisma.FieldRef<"Payment", 'String'>;
    readonly subscriptionId: Prisma.FieldRef<"Payment", 'String'>;
    readonly internalRef: Prisma.FieldRef<"Payment", 'String'>;
    readonly providerTransactionRef: Prisma.FieldRef<"Payment", 'String'>;
    readonly provider: Prisma.FieldRef<"Payment", 'PaymentProvider'>;
    readonly amount: Prisma.FieldRef<"Payment", 'Int'>;
    readonly currency: Prisma.FieldRef<"Payment", 'Currency'>;
    readonly status: Prisma.FieldRef<"Payment", 'PaymentStatus'>;
    readonly method: Prisma.FieldRef<"Payment", 'PaymentMethod'>;
    readonly renewalKey: Prisma.FieldRef<"Payment", 'String'>;
    readonly paidAt: Prisma.FieldRef<"Payment", 'DateTime'>;
    readonly metadata: Prisma.FieldRef<"Payment", 'Json'>;
    readonly refundedAmount: Prisma.FieldRef<"Payment", 'Int'>;
    readonly refundReason: Prisma.FieldRef<"Payment", 'String'>;
    readonly refundedAt: Prisma.FieldRef<"Payment", 'DateTime'>;
    readonly webhookEventId: Prisma.FieldRef<"Payment", 'String'>;
    readonly createdById: Prisma.FieldRef<"Payment", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Payment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Payment", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Payment", 'DateTime'>;
}
/**
 * Payment findUnique
 */
export type PaymentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Payment to fetch.
     */
    where: Prisma.PaymentWhereUniqueInput;
};
/**
 * Payment findUniqueOrThrow
 */
export type PaymentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Payment to fetch.
     */
    where: Prisma.PaymentWhereUniqueInput;
};
/**
 * Payment findFirst
 */
export type PaymentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Payment to fetch.
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Payments to fetch.
     */
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Payments.
     */
    cursor?: Prisma.PaymentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Payments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Payments.
     */
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Payment findFirstOrThrow
 */
export type PaymentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Payment to fetch.
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Payments to fetch.
     */
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Payments.
     */
    cursor?: Prisma.PaymentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Payments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Payments.
     */
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Payment findMany
 */
export type PaymentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Payments to fetch.
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Payments to fetch.
     */
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Payments.
     */
    cursor?: Prisma.PaymentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Payments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Payments.
     */
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Payment create
 */
export type PaymentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Payment.
     */
    data: Prisma.XOR<Prisma.PaymentCreateInput, Prisma.PaymentUncheckedCreateInput>;
};
/**
 * Payment createMany
 */
export type PaymentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Payments.
     */
    data: Prisma.PaymentCreateManyInput | Prisma.PaymentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Payment update
 */
export type PaymentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Payment.
     */
    data: Prisma.XOR<Prisma.PaymentUpdateInput, Prisma.PaymentUncheckedUpdateInput>;
    /**
     * Choose, which Payment to update.
     */
    where: Prisma.PaymentWhereUniqueInput;
};
/**
 * Payment updateMany
 */
export type PaymentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Payments.
     */
    data: Prisma.XOR<Prisma.PaymentUpdateManyMutationInput, Prisma.PaymentUncheckedUpdateManyInput>;
    /**
     * Filter which Payments to update
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * Limit how many Payments to update.
     */
    limit?: number;
};
/**
 * Payment upsert
 */
export type PaymentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Payment to update in case it exists.
     */
    where: Prisma.PaymentWhereUniqueInput;
    /**
     * In case the Payment found by the `where` argument doesn't exist, create a new Payment with this data.
     */
    create: Prisma.XOR<Prisma.PaymentCreateInput, Prisma.PaymentUncheckedCreateInput>;
    /**
     * In case the Payment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PaymentUpdateInput, Prisma.PaymentUncheckedUpdateInput>;
};
/**
 * Payment delete
 */
export type PaymentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Payment to delete.
     */
    where: Prisma.PaymentWhereUniqueInput;
};
/**
 * Payment deleteMany
 */
export type PaymentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Payments to delete
     */
    where?: Prisma.PaymentWhereInput;
    /**
     * Limit how many Payments to delete.
     */
    limit?: number;
};
/**
 * Payment.invoice
 */
export type Payment$invoiceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Payment.location
 */
export type Payment$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: Prisma.LocationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Location
     */
    omit?: Prisma.LocationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LocationInclude<ExtArgs> | null;
    where?: Prisma.LocationWhereInput;
};
/**
 * Payment.patient
 */
export type Payment$patientArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: Prisma.PatientSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Patient
     */
    omit?: Prisma.PatientOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PatientInclude<ExtArgs> | null;
    where?: Prisma.PatientWhereInput;
};
/**
 * Payment.subscription
 */
export type Payment$subscriptionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Payment.webhookEvent
 */
export type Payment$webhookEventArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentWebhookEvent
     */
    select?: Prisma.PaymentWebhookEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentWebhookEvent
     */
    omit?: Prisma.PaymentWebhookEventOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PaymentWebhookEventInclude<ExtArgs> | null;
    where?: Prisma.PaymentWebhookEventWhereInput;
};
/**
 * Payment.createdBy
 */
export type Payment$createdByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Payment without action
 */
export type PaymentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Payment.d.ts.map