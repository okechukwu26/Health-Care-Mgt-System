import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model InsurancePolicy
 *
 */
export type InsurancePolicyModel = runtime.Types.Result.DefaultSelection<Prisma.$InsurancePolicyPayload>;
export type AggregateInsurancePolicy = {
    _count: InsurancePolicyCountAggregateOutputType | null;
    _min: InsurancePolicyMinAggregateOutputType | null;
    _max: InsurancePolicyMaxAggregateOutputType | null;
};
export type InsurancePolicyMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    providerName: string | null;
    planName: string | null;
    policyNumber: string | null;
    memberNumber: string | null;
    groupNumber: string | null;
    isPrimary: boolean | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type InsurancePolicyMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    providerName: string | null;
    planName: string | null;
    policyNumber: string | null;
    memberNumber: string | null;
    groupNumber: string | null;
    isPrimary: boolean | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type InsurancePolicyCountAggregateOutputType = {
    id: number;
    tenantId: number;
    patientId: number;
    providerName: number;
    planName: number;
    policyNumber: number;
    memberNumber: number;
    groupNumber: number;
    isPrimary: number;
    startDate: number;
    endDate: number;
    metadata: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type InsurancePolicyMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    providerName?: true;
    planName?: true;
    policyNumber?: true;
    memberNumber?: true;
    groupNumber?: true;
    isPrimary?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type InsurancePolicyMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    providerName?: true;
    planName?: true;
    policyNumber?: true;
    memberNumber?: true;
    groupNumber?: true;
    isPrimary?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type InsurancePolicyCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    providerName?: true;
    planName?: true;
    policyNumber?: true;
    memberNumber?: true;
    groupNumber?: true;
    isPrimary?: true;
    startDate?: true;
    endDate?: true;
    metadata?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type InsurancePolicyAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which InsurancePolicy to aggregate.
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InsurancePolicies to fetch.
     */
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InsurancePolicies from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InsurancePolicies.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned InsurancePolicies
    **/
    _count?: true | InsurancePolicyCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: InsurancePolicyMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: InsurancePolicyMaxAggregateInputType;
};
export type GetInsurancePolicyAggregateType<T extends InsurancePolicyAggregateArgs> = {
    [P in keyof T & keyof AggregateInsurancePolicy]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateInsurancePolicy[P]> : Prisma.GetScalarType<T[P], AggregateInsurancePolicy[P]>;
};
export type InsurancePolicyGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InsurancePolicyWhereInput;
    orderBy?: Prisma.InsurancePolicyOrderByWithAggregationInput | Prisma.InsurancePolicyOrderByWithAggregationInput[];
    by: Prisma.InsurancePolicyScalarFieldEnum[] | Prisma.InsurancePolicyScalarFieldEnum;
    having?: Prisma.InsurancePolicyScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: InsurancePolicyCountAggregateInputType | true;
    _min?: InsurancePolicyMinAggregateInputType;
    _max?: InsurancePolicyMaxAggregateInputType;
};
export type InsurancePolicyGroupByOutputType = {
    id: string;
    tenantId: string;
    patientId: string;
    providerName: string;
    planName: string | null;
    policyNumber: string;
    memberNumber: string | null;
    groupNumber: string | null;
    isPrimary: boolean;
    startDate: Date | null;
    endDate: Date | null;
    metadata: runtime.JsonValue | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: InsurancePolicyCountAggregateOutputType | null;
    _min: InsurancePolicyMinAggregateOutputType | null;
    _max: InsurancePolicyMaxAggregateOutputType | null;
};
export type GetInsurancePolicyGroupByPayload<T extends InsurancePolicyGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<InsurancePolicyGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof InsurancePolicyGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], InsurancePolicyGroupByOutputType[P]> : Prisma.GetScalarType<T[P], InsurancePolicyGroupByOutputType[P]>;
}>>;
export type InsurancePolicyWhereInput = {
    AND?: Prisma.InsurancePolicyWhereInput | Prisma.InsurancePolicyWhereInput[];
    OR?: Prisma.InsurancePolicyWhereInput[];
    NOT?: Prisma.InsurancePolicyWhereInput | Prisma.InsurancePolicyWhereInput[];
    id?: Prisma.StringFilter<"InsurancePolicy"> | string;
    tenantId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    patientId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    providerName?: Prisma.StringFilter<"InsurancePolicy"> | string;
    planName?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    policyNumber?: Prisma.StringFilter<"InsurancePolicy"> | string;
    memberNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    groupNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    isPrimary?: Prisma.BoolFilter<"InsurancePolicy"> | boolean;
    startDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    endDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"InsurancePolicy">;
    createdAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
};
export type InsurancePolicyOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    providerName?: Prisma.SortOrder;
    planName?: Prisma.SortOrderInput | Prisma.SortOrder;
    policyNumber?: Prisma.SortOrder;
    memberNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    groupNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    endDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    _relevance?: Prisma.InsurancePolicyOrderByRelevanceInput;
};
export type InsurancePolicyWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.InsurancePolicyWhereInput | Prisma.InsurancePolicyWhereInput[];
    OR?: Prisma.InsurancePolicyWhereInput[];
    NOT?: Prisma.InsurancePolicyWhereInput | Prisma.InsurancePolicyWhereInput[];
    tenantId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    patientId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    providerName?: Prisma.StringFilter<"InsurancePolicy"> | string;
    planName?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    policyNumber?: Prisma.StringFilter<"InsurancePolicy"> | string;
    memberNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    groupNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    isPrimary?: Prisma.BoolFilter<"InsurancePolicy"> | boolean;
    startDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    endDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"InsurancePolicy">;
    createdAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
}, "id">;
export type InsurancePolicyOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    providerName?: Prisma.SortOrder;
    planName?: Prisma.SortOrderInput | Prisma.SortOrder;
    policyNumber?: Prisma.SortOrder;
    memberNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    groupNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    endDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.InsurancePolicyCountOrderByAggregateInput;
    _max?: Prisma.InsurancePolicyMaxOrderByAggregateInput;
    _min?: Prisma.InsurancePolicyMinOrderByAggregateInput;
};
export type InsurancePolicyScalarWhereWithAggregatesInput = {
    AND?: Prisma.InsurancePolicyScalarWhereWithAggregatesInput | Prisma.InsurancePolicyScalarWhereWithAggregatesInput[];
    OR?: Prisma.InsurancePolicyScalarWhereWithAggregatesInput[];
    NOT?: Prisma.InsurancePolicyScalarWhereWithAggregatesInput | Prisma.InsurancePolicyScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"InsurancePolicy"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"InsurancePolicy"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"InsurancePolicy"> | string;
    providerName?: Prisma.StringWithAggregatesFilter<"InsurancePolicy"> | string;
    planName?: Prisma.StringNullableWithAggregatesFilter<"InsurancePolicy"> | string | null;
    policyNumber?: Prisma.StringWithAggregatesFilter<"InsurancePolicy"> | string;
    memberNumber?: Prisma.StringNullableWithAggregatesFilter<"InsurancePolicy"> | string | null;
    groupNumber?: Prisma.StringNullableWithAggregatesFilter<"InsurancePolicy"> | string | null;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"InsurancePolicy"> | boolean;
    startDate?: Prisma.DateTimeNullableWithAggregatesFilter<"InsurancePolicy"> | Date | string | null;
    endDate?: Prisma.DateTimeNullableWithAggregatesFilter<"InsurancePolicy"> | Date | string | null;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"InsurancePolicy">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"InsurancePolicy"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"InsurancePolicy"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"InsurancePolicy"> | Date | string | null;
};
export type InsurancePolicyCreateInput = {
    id?: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInsurancePoliciesInput;
    patient: Prisma.PatientCreateNestedOneWithoutInsurancePoliciesInput;
};
export type InsurancePolicyUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInsurancePoliciesNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutInsurancePoliciesNestedInput;
};
export type InsurancePolicyUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyCreateManyInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyOrderByRelevanceInput = {
    fields: Prisma.InsurancePolicyOrderByRelevanceFieldEnum | Prisma.InsurancePolicyOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type InsurancePolicyCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    providerName?: Prisma.SortOrder;
    planName?: Prisma.SortOrder;
    policyNumber?: Prisma.SortOrder;
    memberNumber?: Prisma.SortOrder;
    groupNumber?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InsurancePolicyMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    providerName?: Prisma.SortOrder;
    planName?: Prisma.SortOrder;
    policyNumber?: Prisma.SortOrder;
    memberNumber?: Prisma.SortOrder;
    groupNumber?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InsurancePolicyMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    providerName?: Prisma.SortOrder;
    planName?: Prisma.SortOrder;
    policyNumber?: Prisma.SortOrder;
    memberNumber?: Prisma.SortOrder;
    groupNumber?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type InsurancePolicyListRelationFilter = {
    every?: Prisma.InsurancePolicyWhereInput;
    some?: Prisma.InsurancePolicyWhereInput;
    none?: Prisma.InsurancePolicyWhereInput;
};
export type InsurancePolicyOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type InsurancePolicyCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput> | Prisma.InsurancePolicyCreateWithoutPatientInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput | Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.InsurancePolicyCreateManyPatientInputEnvelope;
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
};
export type InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput> | Prisma.InsurancePolicyCreateWithoutPatientInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput | Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.InsurancePolicyCreateManyPatientInputEnvelope;
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
};
export type InsurancePolicyUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput> | Prisma.InsurancePolicyCreateWithoutPatientInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput | Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutPatientInput | Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.InsurancePolicyCreateManyPatientInputEnvelope;
    set?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    disconnect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    delete?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    update?: Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutPatientInput | Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.InsurancePolicyUpdateManyWithWhereWithoutPatientInput | Prisma.InsurancePolicyUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
};
export type InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput> | Prisma.InsurancePolicyCreateWithoutPatientInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput | Prisma.InsurancePolicyCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutPatientInput | Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.InsurancePolicyCreateManyPatientInputEnvelope;
    set?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    disconnect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    delete?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    update?: Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutPatientInput | Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.InsurancePolicyUpdateManyWithWhereWithoutPatientInput | Prisma.InsurancePolicyUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
};
export type InsurancePolicyCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput> | Prisma.InsurancePolicyCreateWithoutTenantInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput | Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.InsurancePolicyCreateManyTenantInputEnvelope;
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
};
export type InsurancePolicyUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput> | Prisma.InsurancePolicyCreateWithoutTenantInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput | Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.InsurancePolicyCreateManyTenantInputEnvelope;
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
};
export type InsurancePolicyUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput> | Prisma.InsurancePolicyCreateWithoutTenantInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput | Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutTenantInput | Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.InsurancePolicyCreateManyTenantInputEnvelope;
    set?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    disconnect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    delete?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    update?: Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutTenantInput | Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.InsurancePolicyUpdateManyWithWhereWithoutTenantInput | Prisma.InsurancePolicyUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
};
export type InsurancePolicyUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput> | Prisma.InsurancePolicyCreateWithoutTenantInput[] | Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput | Prisma.InsurancePolicyCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutTenantInput | Prisma.InsurancePolicyUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.InsurancePolicyCreateManyTenantInputEnvelope;
    set?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    disconnect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    delete?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    connect?: Prisma.InsurancePolicyWhereUniqueInput | Prisma.InsurancePolicyWhereUniqueInput[];
    update?: Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutTenantInput | Prisma.InsurancePolicyUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.InsurancePolicyUpdateManyWithWhereWithoutTenantInput | Prisma.InsurancePolicyUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
};
export type InsurancePolicyCreateWithoutPatientInput = {
    id?: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutInsurancePoliciesInput;
};
export type InsurancePolicyUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyCreateOrConnectWithoutPatientInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    create: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput>;
};
export type InsurancePolicyCreateManyPatientInputEnvelope = {
    data: Prisma.InsurancePolicyCreateManyPatientInput | Prisma.InsurancePolicyCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type InsurancePolicyUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    update: Prisma.XOR<Prisma.InsurancePolicyUpdateWithoutPatientInput, Prisma.InsurancePolicyUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutPatientInput, Prisma.InsurancePolicyUncheckedCreateWithoutPatientInput>;
};
export type InsurancePolicyUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateWithoutPatientInput, Prisma.InsurancePolicyUncheckedUpdateWithoutPatientInput>;
};
export type InsurancePolicyUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.InsurancePolicyScalarWhereInput;
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateManyMutationInput, Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientInput>;
};
export type InsurancePolicyScalarWhereInput = {
    AND?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
    OR?: Prisma.InsurancePolicyScalarWhereInput[];
    NOT?: Prisma.InsurancePolicyScalarWhereInput | Prisma.InsurancePolicyScalarWhereInput[];
    id?: Prisma.StringFilter<"InsurancePolicy"> | string;
    tenantId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    patientId?: Prisma.StringFilter<"InsurancePolicy"> | string;
    providerName?: Prisma.StringFilter<"InsurancePolicy"> | string;
    planName?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    policyNumber?: Prisma.StringFilter<"InsurancePolicy"> | string;
    memberNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    groupNumber?: Prisma.StringNullableFilter<"InsurancePolicy"> | string | null;
    isPrimary?: Prisma.BoolFilter<"InsurancePolicy"> | boolean;
    startDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    endDate?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
    metadata?: Prisma.JsonNullableFilter<"InsurancePolicy">;
    createdAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"InsurancePolicy"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"InsurancePolicy"> | Date | string | null;
};
export type InsurancePolicyCreateWithoutTenantInput = {
    id?: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patient: Prisma.PatientCreateNestedOneWithoutInsurancePoliciesInput;
};
export type InsurancePolicyUncheckedCreateWithoutTenantInput = {
    id?: string;
    patientId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyCreateOrConnectWithoutTenantInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    create: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput>;
};
export type InsurancePolicyCreateManyTenantInputEnvelope = {
    data: Prisma.InsurancePolicyCreateManyTenantInput | Prisma.InsurancePolicyCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type InsurancePolicyUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    update: Prisma.XOR<Prisma.InsurancePolicyUpdateWithoutTenantInput, Prisma.InsurancePolicyUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.InsurancePolicyCreateWithoutTenantInput, Prisma.InsurancePolicyUncheckedCreateWithoutTenantInput>;
};
export type InsurancePolicyUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.InsurancePolicyWhereUniqueInput;
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateWithoutTenantInput, Prisma.InsurancePolicyUncheckedUpdateWithoutTenantInput>;
};
export type InsurancePolicyUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.InsurancePolicyScalarWhereInput;
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateManyMutationInput, Prisma.InsurancePolicyUncheckedUpdateManyWithoutTenantInput>;
};
export type InsurancePolicyCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutInsurancePoliciesNestedInput;
};
export type InsurancePolicyUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyCreateManyTenantInput = {
    id?: string;
    patientId: string;
    providerName: string;
    planName?: string | null;
    policyNumber: string;
    memberNumber?: string | null;
    groupNumber?: string | null;
    isPrimary?: boolean;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type InsurancePolicyUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientUpdateOneRequiredWithoutInsurancePoliciesNestedInput;
};
export type InsurancePolicyUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicyUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerName?: Prisma.StringFieldUpdateOperationsInput | string;
    planName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    policyNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    memberNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    groupNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type InsurancePolicySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    providerName?: boolean;
    planName?: boolean;
    policyNumber?: boolean;
    memberNumber?: boolean;
    groupNumber?: boolean;
    isPrimary?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["insurancePolicy"]>;
export type InsurancePolicySelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    providerName?: boolean;
    planName?: boolean;
    policyNumber?: boolean;
    memberNumber?: boolean;
    groupNumber?: boolean;
    isPrimary?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type InsurancePolicyOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "patientId" | "providerName" | "planName" | "policyNumber" | "memberNumber" | "groupNumber" | "isPrimary" | "startDate" | "endDate" | "metadata" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["insurancePolicy"]>;
export type InsurancePolicyInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type $InsurancePolicyPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "InsurancePolicy";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        patient: Prisma.$PatientPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        patientId: string;
        providerName: string;
        planName: string | null;
        policyNumber: string;
        memberNumber: string | null;
        groupNumber: string | null;
        isPrimary: boolean;
        startDate: Date | null;
        endDate: Date | null;
        metadata: runtime.JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["insurancePolicy"]>;
    composites: {};
};
export type InsurancePolicyGetPayload<S extends boolean | null | undefined | InsurancePolicyDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload, S>;
export type InsurancePolicyCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<InsurancePolicyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: InsurancePolicyCountAggregateInputType | true;
};
export interface InsurancePolicyDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['InsurancePolicy'];
        meta: {
            name: 'InsurancePolicy';
        };
    };
    /**
     * Find zero or one InsurancePolicy that matches the filter.
     * @param {InsurancePolicyFindUniqueArgs} args - Arguments to find a InsurancePolicy
     * @example
     * // Get one InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InsurancePolicyFindUniqueArgs>(args: Prisma.SelectSubset<T, InsurancePolicyFindUniqueArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one InsurancePolicy that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InsurancePolicyFindUniqueOrThrowArgs} args - Arguments to find a InsurancePolicy
     * @example
     * // Get one InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InsurancePolicyFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, InsurancePolicyFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first InsurancePolicy that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyFindFirstArgs} args - Arguments to find a InsurancePolicy
     * @example
     * // Get one InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InsurancePolicyFindFirstArgs>(args?: Prisma.SelectSubset<T, InsurancePolicyFindFirstArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first InsurancePolicy that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyFindFirstOrThrowArgs} args - Arguments to find a InsurancePolicy
     * @example
     * // Get one InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InsurancePolicyFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, InsurancePolicyFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more InsurancePolicies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InsurancePolicies
     * const insurancePolicies = await prisma.insurancePolicy.findMany()
     *
     * // Get first 10 InsurancePolicies
     * const insurancePolicies = await prisma.insurancePolicy.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const insurancePolicyWithIdOnly = await prisma.insurancePolicy.findMany({ select: { id: true } })
     *
     */
    findMany<T extends InsurancePolicyFindManyArgs>(args?: Prisma.SelectSubset<T, InsurancePolicyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a InsurancePolicy.
     * @param {InsurancePolicyCreateArgs} args - Arguments to create a InsurancePolicy.
     * @example
     * // Create one InsurancePolicy
     * const InsurancePolicy = await prisma.insurancePolicy.create({
     *   data: {
     *     // ... data to create a InsurancePolicy
     *   }
     * })
     *
     */
    create<T extends InsurancePolicyCreateArgs>(args: Prisma.SelectSubset<T, InsurancePolicyCreateArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many InsurancePolicies.
     * @param {InsurancePolicyCreateManyArgs} args - Arguments to create many InsurancePolicies.
     * @example
     * // Create many InsurancePolicies
     * const insurancePolicy = await prisma.insurancePolicy.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends InsurancePolicyCreateManyArgs>(args?: Prisma.SelectSubset<T, InsurancePolicyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a InsurancePolicy.
     * @param {InsurancePolicyDeleteArgs} args - Arguments to delete one InsurancePolicy.
     * @example
     * // Delete one InsurancePolicy
     * const InsurancePolicy = await prisma.insurancePolicy.delete({
     *   where: {
     *     // ... filter to delete one InsurancePolicy
     *   }
     * })
     *
     */
    delete<T extends InsurancePolicyDeleteArgs>(args: Prisma.SelectSubset<T, InsurancePolicyDeleteArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one InsurancePolicy.
     * @param {InsurancePolicyUpdateArgs} args - Arguments to update one InsurancePolicy.
     * @example
     * // Update one InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends InsurancePolicyUpdateArgs>(args: Prisma.SelectSubset<T, InsurancePolicyUpdateArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more InsurancePolicies.
     * @param {InsurancePolicyDeleteManyArgs} args - Arguments to filter InsurancePolicies to delete.
     * @example
     * // Delete a few InsurancePolicies
     * const { count } = await prisma.insurancePolicy.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends InsurancePolicyDeleteManyArgs>(args?: Prisma.SelectSubset<T, InsurancePolicyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more InsurancePolicies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InsurancePolicies
     * const insurancePolicy = await prisma.insurancePolicy.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends InsurancePolicyUpdateManyArgs>(args: Prisma.SelectSubset<T, InsurancePolicyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one InsurancePolicy.
     * @param {InsurancePolicyUpsertArgs} args - Arguments to update or create a InsurancePolicy.
     * @example
     * // Update or create a InsurancePolicy
     * const insurancePolicy = await prisma.insurancePolicy.upsert({
     *   create: {
     *     // ... data to create a InsurancePolicy
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InsurancePolicy we want to update
     *   }
     * })
     */
    upsert<T extends InsurancePolicyUpsertArgs>(args: Prisma.SelectSubset<T, InsurancePolicyUpsertArgs<ExtArgs>>): Prisma.Prisma__InsurancePolicyClient<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of InsurancePolicies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyCountArgs} args - Arguments to filter InsurancePolicies to count.
     * @example
     * // Count the number of InsurancePolicies
     * const count = await prisma.insurancePolicy.count({
     *   where: {
     *     // ... the filter for the InsurancePolicies we want to count
     *   }
     * })
    **/
    count<T extends InsurancePolicyCountArgs>(args?: Prisma.Subset<T, InsurancePolicyCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], InsurancePolicyCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a InsurancePolicy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InsurancePolicyAggregateArgs>(args: Prisma.Subset<T, InsurancePolicyAggregateArgs>): Prisma.PrismaPromise<GetInsurancePolicyAggregateType<T>>;
    /**
     * Group by InsurancePolicy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsurancePolicyGroupByArgs} args - Group by arguments.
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
    groupBy<T extends InsurancePolicyGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: InsurancePolicyGroupByArgs['orderBy'];
    } : {
        orderBy?: InsurancePolicyGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, InsurancePolicyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInsurancePolicyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the InsurancePolicy model
     */
    readonly fields: InsurancePolicyFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for InsurancePolicy.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__InsurancePolicyClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.PatientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the InsurancePolicy model
 */
export interface InsurancePolicyFieldRefs {
    readonly id: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly tenantId: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly patientId: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly providerName: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly planName: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly policyNumber: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly memberNumber: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly groupNumber: Prisma.FieldRef<"InsurancePolicy", 'String'>;
    readonly isPrimary: Prisma.FieldRef<"InsurancePolicy", 'Boolean'>;
    readonly startDate: Prisma.FieldRef<"InsurancePolicy", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"InsurancePolicy", 'DateTime'>;
    readonly metadata: Prisma.FieldRef<"InsurancePolicy", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"InsurancePolicy", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"InsurancePolicy", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"InsurancePolicy", 'DateTime'>;
}
/**
 * InsurancePolicy findUnique
 */
export type InsurancePolicyFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter, which InsurancePolicy to fetch.
     */
    where: Prisma.InsurancePolicyWhereUniqueInput;
};
/**
 * InsurancePolicy findUniqueOrThrow
 */
export type InsurancePolicyFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter, which InsurancePolicy to fetch.
     */
    where: Prisma.InsurancePolicyWhereUniqueInput;
};
/**
 * InsurancePolicy findFirst
 */
export type InsurancePolicyFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter, which InsurancePolicy to fetch.
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InsurancePolicies to fetch.
     */
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for InsurancePolicies.
     */
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InsurancePolicies from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InsurancePolicies.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InsurancePolicies.
     */
    distinct?: Prisma.InsurancePolicyScalarFieldEnum | Prisma.InsurancePolicyScalarFieldEnum[];
};
/**
 * InsurancePolicy findFirstOrThrow
 */
export type InsurancePolicyFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter, which InsurancePolicy to fetch.
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InsurancePolicies to fetch.
     */
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for InsurancePolicies.
     */
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InsurancePolicies from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InsurancePolicies.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InsurancePolicies.
     */
    distinct?: Prisma.InsurancePolicyScalarFieldEnum | Prisma.InsurancePolicyScalarFieldEnum[];
};
/**
 * InsurancePolicy findMany
 */
export type InsurancePolicyFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter, which InsurancePolicies to fetch.
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of InsurancePolicies to fetch.
     */
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing InsurancePolicies.
     */
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` InsurancePolicies from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` InsurancePolicies.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of InsurancePolicies.
     */
    distinct?: Prisma.InsurancePolicyScalarFieldEnum | Prisma.InsurancePolicyScalarFieldEnum[];
};
/**
 * InsurancePolicy create
 */
export type InsurancePolicyCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * The data needed to create a InsurancePolicy.
     */
    data: Prisma.XOR<Prisma.InsurancePolicyCreateInput, Prisma.InsurancePolicyUncheckedCreateInput>;
};
/**
 * InsurancePolicy createMany
 */
export type InsurancePolicyCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many InsurancePolicies.
     */
    data: Prisma.InsurancePolicyCreateManyInput | Prisma.InsurancePolicyCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * InsurancePolicy update
 */
export type InsurancePolicyUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * The data needed to update a InsurancePolicy.
     */
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateInput, Prisma.InsurancePolicyUncheckedUpdateInput>;
    /**
     * Choose, which InsurancePolicy to update.
     */
    where: Prisma.InsurancePolicyWhereUniqueInput;
};
/**
 * InsurancePolicy updateMany
 */
export type InsurancePolicyUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update InsurancePolicies.
     */
    data: Prisma.XOR<Prisma.InsurancePolicyUpdateManyMutationInput, Prisma.InsurancePolicyUncheckedUpdateManyInput>;
    /**
     * Filter which InsurancePolicies to update
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * Limit how many InsurancePolicies to update.
     */
    limit?: number;
};
/**
 * InsurancePolicy upsert
 */
export type InsurancePolicyUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * The filter to search for the InsurancePolicy to update in case it exists.
     */
    where: Prisma.InsurancePolicyWhereUniqueInput;
    /**
     * In case the InsurancePolicy found by the `where` argument doesn't exist, create a new InsurancePolicy with this data.
     */
    create: Prisma.XOR<Prisma.InsurancePolicyCreateInput, Prisma.InsurancePolicyUncheckedCreateInput>;
    /**
     * In case the InsurancePolicy was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.InsurancePolicyUpdateInput, Prisma.InsurancePolicyUncheckedUpdateInput>;
};
/**
 * InsurancePolicy delete
 */
export type InsurancePolicyDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
    /**
     * Filter which InsurancePolicy to delete.
     */
    where: Prisma.InsurancePolicyWhereUniqueInput;
};
/**
 * InsurancePolicy deleteMany
 */
export type InsurancePolicyDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which InsurancePolicies to delete
     */
    where?: Prisma.InsurancePolicyWhereInput;
    /**
     * Limit how many InsurancePolicies to delete.
     */
    limit?: number;
};
/**
 * InsurancePolicy without action
 */
export type InsurancePolicyDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsurancePolicy
     */
    select?: Prisma.InsurancePolicySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the InsurancePolicy
     */
    omit?: Prisma.InsurancePolicyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InsurancePolicyInclude<ExtArgs> | null;
};
//# sourceMappingURL=InsurancePolicy.d.ts.map