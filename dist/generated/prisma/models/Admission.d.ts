import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Admission
 *
 */
export type AdmissionModel = runtime.Types.Result.DefaultSelection<Prisma.$AdmissionPayload>;
export type AggregateAdmission = {
    _count: AdmissionCountAggregateOutputType | null;
    _min: AdmissionMinAggregateOutputType | null;
    _max: AdmissionMaxAggregateOutputType | null;
};
export type AdmissionMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    encounterId: string | null;
    bedId: string | null;
    admittedById: string | null;
    dischargedById: string | null;
    status: $Enums.AdmissionStatus | null;
    admissionReason: string | null;
    admittedAt: Date | null;
    expectedDischargeAt: Date | null;
    dischargedAt: Date | null;
    dischargeSummary: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type AdmissionMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    encounterId: string | null;
    bedId: string | null;
    admittedById: string | null;
    dischargedById: string | null;
    status: $Enums.AdmissionStatus | null;
    admissionReason: string | null;
    admittedAt: Date | null;
    expectedDischargeAt: Date | null;
    dischargedAt: Date | null;
    dischargeSummary: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type AdmissionCountAggregateOutputType = {
    id: number;
    tenantId: number;
    patientId: number;
    encounterId: number;
    bedId: number;
    admittedById: number;
    dischargedById: number;
    status: number;
    admissionReason: number;
    admittedAt: number;
    expectedDischargeAt: number;
    dischargedAt: number;
    dischargeSummary: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type AdmissionMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    encounterId?: true;
    bedId?: true;
    admittedById?: true;
    dischargedById?: true;
    status?: true;
    admissionReason?: true;
    admittedAt?: true;
    expectedDischargeAt?: true;
    dischargedAt?: true;
    dischargeSummary?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type AdmissionMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    encounterId?: true;
    bedId?: true;
    admittedById?: true;
    dischargedById?: true;
    status?: true;
    admissionReason?: true;
    admittedAt?: true;
    expectedDischargeAt?: true;
    dischargedAt?: true;
    dischargeSummary?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type AdmissionCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    encounterId?: true;
    bedId?: true;
    admittedById?: true;
    dischargedById?: true;
    status?: true;
    admissionReason?: true;
    admittedAt?: true;
    expectedDischargeAt?: true;
    dischargedAt?: true;
    dischargeSummary?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type AdmissionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Admission to aggregate.
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Admissions to fetch.
     */
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AdmissionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Admissions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Admissions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Admissions
    **/
    _count?: true | AdmissionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AdmissionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AdmissionMaxAggregateInputType;
};
export type GetAdmissionAggregateType<T extends AdmissionAggregateArgs> = {
    [P in keyof T & keyof AggregateAdmission]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdmission[P]> : Prisma.GetScalarType<T[P], AggregateAdmission[P]>;
};
export type AdmissionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdmissionWhereInput;
    orderBy?: Prisma.AdmissionOrderByWithAggregationInput | Prisma.AdmissionOrderByWithAggregationInput[];
    by: Prisma.AdmissionScalarFieldEnum[] | Prisma.AdmissionScalarFieldEnum;
    having?: Prisma.AdmissionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdmissionCountAggregateInputType | true;
    _min?: AdmissionMinAggregateInputType;
    _max?: AdmissionMaxAggregateInputType;
};
export type AdmissionGroupByOutputType = {
    id: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById: string | null;
    dischargedById: string | null;
    status: $Enums.AdmissionStatus;
    admissionReason: string | null;
    admittedAt: Date;
    expectedDischargeAt: Date | null;
    dischargedAt: Date | null;
    dischargeSummary: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: AdmissionCountAggregateOutputType | null;
    _min: AdmissionMinAggregateOutputType | null;
    _max: AdmissionMaxAggregateOutputType | null;
};
export type GetAdmissionGroupByPayload<T extends AdmissionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdmissionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdmissionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdmissionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdmissionGroupByOutputType[P]>;
}>>;
export type AdmissionWhereInput = {
    AND?: Prisma.AdmissionWhereInput | Prisma.AdmissionWhereInput[];
    OR?: Prisma.AdmissionWhereInput[];
    NOT?: Prisma.AdmissionWhereInput | Prisma.AdmissionWhereInput[];
    id?: Prisma.StringFilter<"Admission"> | string;
    tenantId?: Prisma.StringFilter<"Admission"> | string;
    patientId?: Prisma.StringFilter<"Admission"> | string;
    encounterId?: Prisma.StringFilter<"Admission"> | string;
    bedId?: Prisma.StringFilter<"Admission"> | string;
    admittedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    dischargedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    status?: Prisma.EnumAdmissionStatusFilter<"Admission"> | $Enums.AdmissionStatus;
    admissionReason?: Prisma.StringNullableFilter<"Admission"> | string | null;
    admittedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    expectedDischargeAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargeSummary?: Prisma.StringNullableFilter<"Admission"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    bed?: Prisma.XOR<Prisma.BedScalarRelationFilter, Prisma.BedWhereInput>;
    admittedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    dischargedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type AdmissionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    bedId?: Prisma.SortOrder;
    admittedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admissionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    expectedDischargeAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargeSummary?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    bed?: Prisma.BedOrderByWithRelationInput;
    admittedBy?: Prisma.UserOrderByWithRelationInput;
    dischargedBy?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.AdmissionOrderByRelevanceInput;
};
export type AdmissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    encounterId?: string;
    AND?: Prisma.AdmissionWhereInput | Prisma.AdmissionWhereInput[];
    OR?: Prisma.AdmissionWhereInput[];
    NOT?: Prisma.AdmissionWhereInput | Prisma.AdmissionWhereInput[];
    tenantId?: Prisma.StringFilter<"Admission"> | string;
    patientId?: Prisma.StringFilter<"Admission"> | string;
    bedId?: Prisma.StringFilter<"Admission"> | string;
    admittedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    dischargedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    status?: Prisma.EnumAdmissionStatusFilter<"Admission"> | $Enums.AdmissionStatus;
    admissionReason?: Prisma.StringNullableFilter<"Admission"> | string | null;
    admittedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    expectedDischargeAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargeSummary?: Prisma.StringNullableFilter<"Admission"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    bed?: Prisma.XOR<Prisma.BedScalarRelationFilter, Prisma.BedWhereInput>;
    admittedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    dischargedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "encounterId">;
export type AdmissionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    bedId?: Prisma.SortOrder;
    admittedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admissionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    expectedDischargeAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    dischargeSummary?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.AdmissionCountOrderByAggregateInput;
    _max?: Prisma.AdmissionMaxOrderByAggregateInput;
    _min?: Prisma.AdmissionMinOrderByAggregateInput;
};
export type AdmissionScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdmissionScalarWhereWithAggregatesInput | Prisma.AdmissionScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdmissionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdmissionScalarWhereWithAggregatesInput | Prisma.AdmissionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Admission"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Admission"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Admission"> | string;
    encounterId?: Prisma.StringWithAggregatesFilter<"Admission"> | string;
    bedId?: Prisma.StringWithAggregatesFilter<"Admission"> | string;
    admittedById?: Prisma.StringNullableWithAggregatesFilter<"Admission"> | string | null;
    dischargedById?: Prisma.StringNullableWithAggregatesFilter<"Admission"> | string | null;
    status?: Prisma.EnumAdmissionStatusWithAggregatesFilter<"Admission"> | $Enums.AdmissionStatus;
    admissionReason?: Prisma.StringNullableWithAggregatesFilter<"Admission"> | string | null;
    admittedAt?: Prisma.DateTimeWithAggregatesFilter<"Admission"> | Date | string;
    expectedDischargeAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Admission"> | Date | string | null;
    dischargedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Admission"> | Date | string | null;
    dischargeSummary?: Prisma.StringNullableWithAggregatesFilter<"Admission"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Admission"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Admission"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Admission"> | Date | string | null;
};
export type AdmissionCreateInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionCreateManyInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionListRelationFilter = {
    every?: Prisma.AdmissionWhereInput;
    some?: Prisma.AdmissionWhereInput;
    none?: Prisma.AdmissionWhereInput;
};
export type AdmissionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AdmissionOrderByRelevanceInput = {
    fields: Prisma.AdmissionOrderByRelevanceFieldEnum | Prisma.AdmissionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AdmissionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    bedId?: Prisma.SortOrder;
    admittedById?: Prisma.SortOrder;
    dischargedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admissionReason?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    expectedDischargeAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
    dischargeSummary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AdmissionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    bedId?: Prisma.SortOrder;
    admittedById?: Prisma.SortOrder;
    dischargedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admissionReason?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    expectedDischargeAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
    dischargeSummary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AdmissionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    bedId?: Prisma.SortOrder;
    admittedById?: Prisma.SortOrder;
    dischargedById?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admissionReason?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    expectedDischargeAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
    dischargeSummary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AdmissionNullableScalarRelationFilter = {
    is?: Prisma.AdmissionWhereInput | null;
    isNot?: Prisma.AdmissionWhereInput | null;
};
export type AdmissionCreateNestedManyWithoutAdmittedByInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput> | Prisma.AdmissionCreateWithoutAdmittedByInput[] | Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput | Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput[];
    createMany?: Prisma.AdmissionCreateManyAdmittedByInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionCreateNestedManyWithoutDischargedByInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput> | Prisma.AdmissionCreateWithoutDischargedByInput[] | Prisma.AdmissionUncheckedCreateWithoutDischargedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutDischargedByInput | Prisma.AdmissionCreateOrConnectWithoutDischargedByInput[];
    createMany?: Prisma.AdmissionCreateManyDischargedByInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput> | Prisma.AdmissionCreateWithoutAdmittedByInput[] | Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput | Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput[];
    createMany?: Prisma.AdmissionCreateManyAdmittedByInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUncheckedCreateNestedManyWithoutDischargedByInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput> | Prisma.AdmissionCreateWithoutDischargedByInput[] | Prisma.AdmissionUncheckedCreateWithoutDischargedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutDischargedByInput | Prisma.AdmissionCreateOrConnectWithoutDischargedByInput[];
    createMany?: Prisma.AdmissionCreateManyDischargedByInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUpdateManyWithoutAdmittedByNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput> | Prisma.AdmissionCreateWithoutAdmittedByInput[] | Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput | Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutAdmittedByInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutAdmittedByInput[];
    createMany?: Prisma.AdmissionCreateManyAdmittedByInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutAdmittedByInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutAdmittedByInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutAdmittedByInput | Prisma.AdmissionUpdateManyWithWhereWithoutAdmittedByInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUpdateManyWithoutDischargedByNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput> | Prisma.AdmissionCreateWithoutDischargedByInput[] | Prisma.AdmissionUncheckedCreateWithoutDischargedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutDischargedByInput | Prisma.AdmissionCreateOrConnectWithoutDischargedByInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutDischargedByInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutDischargedByInput[];
    createMany?: Prisma.AdmissionCreateManyDischargedByInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutDischargedByInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutDischargedByInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutDischargedByInput | Prisma.AdmissionUpdateManyWithWhereWithoutDischargedByInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput> | Prisma.AdmissionCreateWithoutAdmittedByInput[] | Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput | Prisma.AdmissionCreateOrConnectWithoutAdmittedByInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutAdmittedByInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutAdmittedByInput[];
    createMany?: Prisma.AdmissionCreateManyAdmittedByInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutAdmittedByInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutAdmittedByInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutAdmittedByInput | Prisma.AdmissionUpdateManyWithWhereWithoutAdmittedByInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput> | Prisma.AdmissionCreateWithoutDischargedByInput[] | Prisma.AdmissionUncheckedCreateWithoutDischargedByInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutDischargedByInput | Prisma.AdmissionCreateOrConnectWithoutDischargedByInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutDischargedByInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutDischargedByInput[];
    createMany?: Prisma.AdmissionCreateManyDischargedByInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutDischargedByInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutDischargedByInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutDischargedByInput | Prisma.AdmissionUpdateManyWithWhereWithoutDischargedByInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type EnumAdmissionStatusFieldUpdateOperationsInput = {
    set?: $Enums.AdmissionStatus;
};
export type AdmissionCreateNestedOneWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutEncounterInput;
    connect?: Prisma.AdmissionWhereUniqueInput;
};
export type AdmissionUncheckedCreateNestedOneWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutEncounterInput;
    connect?: Prisma.AdmissionWhereUniqueInput;
};
export type AdmissionUpdateOneWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutEncounterInput;
    upsert?: Prisma.AdmissionUpsertWithoutEncounterInput;
    disconnect?: Prisma.AdmissionWhereInput | boolean;
    delete?: Prisma.AdmissionWhereInput | boolean;
    connect?: Prisma.AdmissionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdmissionUpdateToOneWithWhereWithoutEncounterInput, Prisma.AdmissionUpdateWithoutEncounterInput>, Prisma.AdmissionUncheckedUpdateWithoutEncounterInput>;
};
export type AdmissionUncheckedUpdateOneWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutEncounterInput;
    upsert?: Prisma.AdmissionUpsertWithoutEncounterInput;
    disconnect?: Prisma.AdmissionWhereInput | boolean;
    delete?: Prisma.AdmissionWhereInput | boolean;
    connect?: Prisma.AdmissionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdmissionUpdateToOneWithWhereWithoutEncounterInput, Prisma.AdmissionUpdateWithoutEncounterInput>, Prisma.AdmissionUncheckedUpdateWithoutEncounterInput>;
};
export type AdmissionCreateNestedManyWithoutBedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput> | Prisma.AdmissionCreateWithoutBedInput[] | Prisma.AdmissionUncheckedCreateWithoutBedInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutBedInput | Prisma.AdmissionCreateOrConnectWithoutBedInput[];
    createMany?: Prisma.AdmissionCreateManyBedInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUncheckedCreateNestedManyWithoutBedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput> | Prisma.AdmissionCreateWithoutBedInput[] | Prisma.AdmissionUncheckedCreateWithoutBedInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutBedInput | Prisma.AdmissionCreateOrConnectWithoutBedInput[];
    createMany?: Prisma.AdmissionCreateManyBedInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUpdateManyWithoutBedNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput> | Prisma.AdmissionCreateWithoutBedInput[] | Prisma.AdmissionUncheckedCreateWithoutBedInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutBedInput | Prisma.AdmissionCreateOrConnectWithoutBedInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutBedInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutBedInput[];
    createMany?: Prisma.AdmissionCreateManyBedInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutBedInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutBedInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutBedInput | Prisma.AdmissionUpdateManyWithWhereWithoutBedInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUncheckedUpdateManyWithoutBedNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput> | Prisma.AdmissionCreateWithoutBedInput[] | Prisma.AdmissionUncheckedCreateWithoutBedInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutBedInput | Prisma.AdmissionCreateOrConnectWithoutBedInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutBedInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutBedInput[];
    createMany?: Prisma.AdmissionCreateManyBedInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutBedInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutBedInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutBedInput | Prisma.AdmissionUpdateManyWithWhereWithoutBedInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput> | Prisma.AdmissionCreateWithoutPatientInput[] | Prisma.AdmissionUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutPatientInput | Prisma.AdmissionCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AdmissionCreateManyPatientInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput> | Prisma.AdmissionCreateWithoutPatientInput[] | Prisma.AdmissionUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutPatientInput | Prisma.AdmissionCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AdmissionCreateManyPatientInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput> | Prisma.AdmissionCreateWithoutPatientInput[] | Prisma.AdmissionUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutPatientInput | Prisma.AdmissionCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutPatientInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AdmissionCreateManyPatientInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutPatientInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutPatientInput | Prisma.AdmissionUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput> | Prisma.AdmissionCreateWithoutPatientInput[] | Prisma.AdmissionUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutPatientInput | Prisma.AdmissionCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutPatientInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AdmissionCreateManyPatientInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutPatientInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutPatientInput | Prisma.AdmissionUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput> | Prisma.AdmissionCreateWithoutTenantInput[] | Prisma.AdmissionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutTenantInput | Prisma.AdmissionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.AdmissionCreateManyTenantInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput> | Prisma.AdmissionCreateWithoutTenantInput[] | Prisma.AdmissionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutTenantInput | Prisma.AdmissionCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.AdmissionCreateManyTenantInputEnvelope;
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
};
export type AdmissionUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput> | Prisma.AdmissionCreateWithoutTenantInput[] | Prisma.AdmissionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutTenantInput | Prisma.AdmissionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutTenantInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.AdmissionCreateManyTenantInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutTenantInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutTenantInput | Prisma.AdmissionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput> | Prisma.AdmissionCreateWithoutTenantInput[] | Prisma.AdmissionUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AdmissionCreateOrConnectWithoutTenantInput | Prisma.AdmissionCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.AdmissionUpsertWithWhereUniqueWithoutTenantInput | Prisma.AdmissionUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.AdmissionCreateManyTenantInputEnvelope;
    set?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    disconnect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    delete?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    connect?: Prisma.AdmissionWhereUniqueInput | Prisma.AdmissionWhereUniqueInput[];
    update?: Prisma.AdmissionUpdateWithWhereUniqueWithoutTenantInput | Prisma.AdmissionUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.AdmissionUpdateManyWithWhereWithoutTenantInput | Prisma.AdmissionUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
};
export type AdmissionCreateWithoutAdmittedByInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateWithoutAdmittedByInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutAdmittedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput>;
};
export type AdmissionCreateManyAdmittedByInputEnvelope = {
    data: Prisma.AdmissionCreateManyAdmittedByInput | Prisma.AdmissionCreateManyAdmittedByInput[];
    skipDuplicates?: boolean;
};
export type AdmissionCreateWithoutDischargedByInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
};
export type AdmissionUncheckedCreateWithoutDischargedByInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutDischargedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput>;
};
export type AdmissionCreateManyDischargedByInputEnvelope = {
    data: Prisma.AdmissionCreateManyDischargedByInput | Prisma.AdmissionCreateManyDischargedByInput[];
    skipDuplicates?: boolean;
};
export type AdmissionUpsertWithWhereUniqueWithoutAdmittedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutAdmittedByInput, Prisma.AdmissionUncheckedUpdateWithoutAdmittedByInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutAdmittedByInput, Prisma.AdmissionUncheckedCreateWithoutAdmittedByInput>;
};
export type AdmissionUpdateWithWhereUniqueWithoutAdmittedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutAdmittedByInput, Prisma.AdmissionUncheckedUpdateWithoutAdmittedByInput>;
};
export type AdmissionUpdateManyWithWhereWithoutAdmittedByInput = {
    where: Prisma.AdmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByInput>;
};
export type AdmissionScalarWhereInput = {
    AND?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
    OR?: Prisma.AdmissionScalarWhereInput[];
    NOT?: Prisma.AdmissionScalarWhereInput | Prisma.AdmissionScalarWhereInput[];
    id?: Prisma.StringFilter<"Admission"> | string;
    tenantId?: Prisma.StringFilter<"Admission"> | string;
    patientId?: Prisma.StringFilter<"Admission"> | string;
    encounterId?: Prisma.StringFilter<"Admission"> | string;
    bedId?: Prisma.StringFilter<"Admission"> | string;
    admittedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    dischargedById?: Prisma.StringNullableFilter<"Admission"> | string | null;
    status?: Prisma.EnumAdmissionStatusFilter<"Admission"> | $Enums.AdmissionStatus;
    admissionReason?: Prisma.StringNullableFilter<"Admission"> | string | null;
    admittedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    expectedDischargeAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
    dischargeSummary?: Prisma.StringNullableFilter<"Admission"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Admission"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Admission"> | Date | string | null;
};
export type AdmissionUpsertWithWhereUniqueWithoutDischargedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutDischargedByInput, Prisma.AdmissionUncheckedUpdateWithoutDischargedByInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutDischargedByInput, Prisma.AdmissionUncheckedCreateWithoutDischargedByInput>;
};
export type AdmissionUpdateWithWhereUniqueWithoutDischargedByInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutDischargedByInput, Prisma.AdmissionUncheckedUpdateWithoutDischargedByInput>;
};
export type AdmissionUpdateManyWithWhereWithoutDischargedByInput = {
    where: Prisma.AdmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByInput>;
};
export type AdmissionCreateWithoutEncounterInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutEncounterInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
};
export type AdmissionUpsertWithoutEncounterInput = {
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutEncounterInput, Prisma.AdmissionUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutEncounterInput, Prisma.AdmissionUncheckedCreateWithoutEncounterInput>;
    where?: Prisma.AdmissionWhereInput;
};
export type AdmissionUpdateToOneWithWhereWithoutEncounterInput = {
    where?: Prisma.AdmissionWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutEncounterInput, Prisma.AdmissionUncheckedUpdateWithoutEncounterInput>;
};
export type AdmissionUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionCreateWithoutBedInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateWithoutBedInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutBedInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput>;
};
export type AdmissionCreateManyBedInputEnvelope = {
    data: Prisma.AdmissionCreateManyBedInput | Prisma.AdmissionCreateManyBedInput[];
    skipDuplicates?: boolean;
};
export type AdmissionUpsertWithWhereUniqueWithoutBedInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutBedInput, Prisma.AdmissionUncheckedUpdateWithoutBedInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutBedInput, Prisma.AdmissionUncheckedCreateWithoutBedInput>;
};
export type AdmissionUpdateWithWhereUniqueWithoutBedInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutBedInput, Prisma.AdmissionUncheckedUpdateWithoutBedInput>;
};
export type AdmissionUpdateManyWithWhereWithoutBedInput = {
    where: Prisma.AdmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyWithoutBedInput>;
};
export type AdmissionCreateWithoutPatientInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutPatientInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput>;
};
export type AdmissionCreateManyPatientInputEnvelope = {
    data: Prisma.AdmissionCreateManyPatientInput | Prisma.AdmissionCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type AdmissionUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutPatientInput, Prisma.AdmissionUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutPatientInput, Prisma.AdmissionUncheckedCreateWithoutPatientInput>;
};
export type AdmissionUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutPatientInput, Prisma.AdmissionUncheckedUpdateWithoutPatientInput>;
};
export type AdmissionUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.AdmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyWithoutPatientInput>;
};
export type AdmissionCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patient: Prisma.PatientCreateNestedOneWithoutAdmissionsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutAdmissionInput;
    bed: Prisma.BedCreateNestedOneWithoutAdmissionsInput;
    admittedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsAdmittedInput;
    dischargedBy?: Prisma.UserCreateNestedOneWithoutAdmissionsDischargedInput;
};
export type AdmissionUncheckedCreateWithoutTenantInput = {
    id?: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateOrConnectWithoutTenantInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput>;
};
export type AdmissionCreateManyTenantInputEnvelope = {
    data: Prisma.AdmissionCreateManyTenantInput | Prisma.AdmissionCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type AdmissionUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdmissionUpdateWithoutTenantInput, Prisma.AdmissionUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.AdmissionCreateWithoutTenantInput, Prisma.AdmissionUncheckedCreateWithoutTenantInput>;
};
export type AdmissionUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.AdmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateWithoutTenantInput, Prisma.AdmissionUncheckedUpdateWithoutTenantInput>;
};
export type AdmissionUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.AdmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyWithoutTenantInput>;
};
export type AdmissionCreateManyAdmittedByInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionCreateManyDischargedByInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateWithoutAdmittedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutAdmittedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyWithoutAdmittedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUpdateWithoutDischargedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutDischargedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyWithoutDischargedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionCreateManyBedInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    encounterId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateWithoutBedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutBedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyWithoutBedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionCreateManyTenantInput = {
    id?: string;
    patientId: string;
    encounterId: string;
    bedId: string;
    admittedById?: string | null;
    dischargedById?: string | null;
    status?: $Enums.AdmissionStatus;
    admissionReason?: string | null;
    admittedAt?: Date | string;
    expectedDischargeAt?: Date | string | null;
    dischargedAt?: Date | string | null;
    dischargeSummary?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AdmissionUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAdmissionsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutAdmissionNestedInput;
    bed?: Prisma.BedUpdateOneRequiredWithoutAdmissionsNestedInput;
    admittedBy?: Prisma.UserUpdateOneWithoutAdmissionsAdmittedNestedInput;
    dischargedBy?: Prisma.UserUpdateOneWithoutAdmissionsDischargedNestedInput;
};
export type AdmissionUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    bedId?: Prisma.StringFieldUpdateOperationsInput | string;
    admittedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dischargedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAdmissionStatusFieldUpdateOperationsInput | $Enums.AdmissionStatus;
    admissionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expectedDischargeAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dischargeSummary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AdmissionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    encounterId?: boolean;
    bedId?: boolean;
    admittedById?: boolean;
    dischargedById?: boolean;
    status?: boolean;
    admissionReason?: boolean;
    admittedAt?: boolean;
    expectedDischargeAt?: boolean;
    dischargedAt?: boolean;
    dischargeSummary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    bed?: boolean | Prisma.BedDefaultArgs<ExtArgs>;
    admittedBy?: boolean | Prisma.Admission$admittedByArgs<ExtArgs>;
    dischargedBy?: boolean | Prisma.Admission$dischargedByArgs<ExtArgs>;
}, ExtArgs["result"]["admission"]>;
export type AdmissionSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    encounterId?: boolean;
    bedId?: boolean;
    admittedById?: boolean;
    dischargedById?: boolean;
    status?: boolean;
    admissionReason?: boolean;
    admittedAt?: boolean;
    expectedDischargeAt?: boolean;
    dischargedAt?: boolean;
    dischargeSummary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type AdmissionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "patientId" | "encounterId" | "bedId" | "admittedById" | "dischargedById" | "status" | "admissionReason" | "admittedAt" | "expectedDischargeAt" | "dischargedAt" | "dischargeSummary" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["admission"]>;
export type AdmissionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    bed?: boolean | Prisma.BedDefaultArgs<ExtArgs>;
    admittedBy?: boolean | Prisma.Admission$admittedByArgs<ExtArgs>;
    dischargedBy?: boolean | Prisma.Admission$dischargedByArgs<ExtArgs>;
};
export type $AdmissionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Admission";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        patient: Prisma.$PatientPayload<ExtArgs>;
        encounter: Prisma.$EncounterPayload<ExtArgs>;
        bed: Prisma.$BedPayload<ExtArgs>;
        admittedBy: Prisma.$UserPayload<ExtArgs> | null;
        dischargedBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        patientId: string;
        encounterId: string;
        bedId: string;
        admittedById: string | null;
        dischargedById: string | null;
        status: $Enums.AdmissionStatus;
        admissionReason: string | null;
        admittedAt: Date;
        expectedDischargeAt: Date | null;
        dischargedAt: Date | null;
        dischargeSummary: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["admission"]>;
    composites: {};
};
export type AdmissionGetPayload<S extends boolean | null | undefined | AdmissionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdmissionPayload, S>;
export type AdmissionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdmissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdmissionCountAggregateInputType | true;
};
export interface AdmissionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Admission'];
        meta: {
            name: 'Admission';
        };
    };
    /**
     * Find zero or one Admission that matches the filter.
     * @param {AdmissionFindUniqueArgs} args - Arguments to find a Admission
     * @example
     * // Get one Admission
     * const admission = await prisma.admission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdmissionFindUniqueArgs>(args: Prisma.SelectSubset<T, AdmissionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Admission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdmissionFindUniqueOrThrowArgs} args - Arguments to find a Admission
     * @example
     * // Get one Admission
     * const admission = await prisma.admission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdmissionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdmissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Admission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionFindFirstArgs} args - Arguments to find a Admission
     * @example
     * // Get one Admission
     * const admission = await prisma.admission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdmissionFindFirstArgs>(args?: Prisma.SelectSubset<T, AdmissionFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Admission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionFindFirstOrThrowArgs} args - Arguments to find a Admission
     * @example
     * // Get one Admission
     * const admission = await prisma.admission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdmissionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdmissionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Admissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Admissions
     * const admissions = await prisma.admission.findMany()
     *
     * // Get first 10 Admissions
     * const admissions = await prisma.admission.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const admissionWithIdOnly = await prisma.admission.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AdmissionFindManyArgs>(args?: Prisma.SelectSubset<T, AdmissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Admission.
     * @param {AdmissionCreateArgs} args - Arguments to create a Admission.
     * @example
     * // Create one Admission
     * const Admission = await prisma.admission.create({
     *   data: {
     *     // ... data to create a Admission
     *   }
     * })
     *
     */
    create<T extends AdmissionCreateArgs>(args: Prisma.SelectSubset<T, AdmissionCreateArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Admissions.
     * @param {AdmissionCreateManyArgs} args - Arguments to create many Admissions.
     * @example
     * // Create many Admissions
     * const admission = await prisma.admission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AdmissionCreateManyArgs>(args?: Prisma.SelectSubset<T, AdmissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Admission.
     * @param {AdmissionDeleteArgs} args - Arguments to delete one Admission.
     * @example
     * // Delete one Admission
     * const Admission = await prisma.admission.delete({
     *   where: {
     *     // ... filter to delete one Admission
     *   }
     * })
     *
     */
    delete<T extends AdmissionDeleteArgs>(args: Prisma.SelectSubset<T, AdmissionDeleteArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Admission.
     * @param {AdmissionUpdateArgs} args - Arguments to update one Admission.
     * @example
     * // Update one Admission
     * const admission = await prisma.admission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AdmissionUpdateArgs>(args: Prisma.SelectSubset<T, AdmissionUpdateArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Admissions.
     * @param {AdmissionDeleteManyArgs} args - Arguments to filter Admissions to delete.
     * @example
     * // Delete a few Admissions
     * const { count } = await prisma.admission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AdmissionDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdmissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Admissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Admissions
     * const admission = await prisma.admission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AdmissionUpdateManyArgs>(args: Prisma.SelectSubset<T, AdmissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Admission.
     * @param {AdmissionUpsertArgs} args - Arguments to update or create a Admission.
     * @example
     * // Update or create a Admission
     * const admission = await prisma.admission.upsert({
     *   create: {
     *     // ... data to create a Admission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Admission we want to update
     *   }
     * })
     */
    upsert<T extends AdmissionUpsertArgs>(args: Prisma.SelectSubset<T, AdmissionUpsertArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Admissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionCountArgs} args - Arguments to filter Admissions to count.
     * @example
     * // Count the number of Admissions
     * const count = await prisma.admission.count({
     *   where: {
     *     // ... the filter for the Admissions we want to count
     *   }
     * })
    **/
    count<T extends AdmissionCountArgs>(args?: Prisma.Subset<T, AdmissionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdmissionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Admission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdmissionAggregateArgs>(args: Prisma.Subset<T, AdmissionAggregateArgs>): Prisma.PrismaPromise<GetAdmissionAggregateType<T>>;
    /**
     * Group by Admission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdmissionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AdmissionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdmissionGroupByArgs['orderBy'];
    } : {
        orderBy?: AdmissionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdmissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdmissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Admission model
     */
    readonly fields: AdmissionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Admission.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AdmissionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.PatientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    encounter<T extends Prisma.EncounterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EncounterDefaultArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    bed<T extends Prisma.BedDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BedDefaultArgs<ExtArgs>>): Prisma.Prisma__BedClient<runtime.Types.Result.GetResult<Prisma.$BedPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    admittedBy<T extends Prisma.Admission$admittedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Admission$admittedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    dischargedBy<T extends Prisma.Admission$dischargedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Admission$dischargedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Admission model
 */
export interface AdmissionFieldRefs {
    readonly id: Prisma.FieldRef<"Admission", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Admission", 'String'>;
    readonly patientId: Prisma.FieldRef<"Admission", 'String'>;
    readonly encounterId: Prisma.FieldRef<"Admission", 'String'>;
    readonly bedId: Prisma.FieldRef<"Admission", 'String'>;
    readonly admittedById: Prisma.FieldRef<"Admission", 'String'>;
    readonly dischargedById: Prisma.FieldRef<"Admission", 'String'>;
    readonly status: Prisma.FieldRef<"Admission", 'AdmissionStatus'>;
    readonly admissionReason: Prisma.FieldRef<"Admission", 'String'>;
    readonly admittedAt: Prisma.FieldRef<"Admission", 'DateTime'>;
    readonly expectedDischargeAt: Prisma.FieldRef<"Admission", 'DateTime'>;
    readonly dischargedAt: Prisma.FieldRef<"Admission", 'DateTime'>;
    readonly dischargeSummary: Prisma.FieldRef<"Admission", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Admission", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Admission", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Admission", 'DateTime'>;
}
/**
 * Admission findUnique
 */
export type AdmissionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter, which Admission to fetch.
     */
    where: Prisma.AdmissionWhereUniqueInput;
};
/**
 * Admission findUniqueOrThrow
 */
export type AdmissionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter, which Admission to fetch.
     */
    where: Prisma.AdmissionWhereUniqueInput;
};
/**
 * Admission findFirst
 */
export type AdmissionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter, which Admission to fetch.
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Admissions to fetch.
     */
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Admissions.
     */
    cursor?: Prisma.AdmissionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Admissions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Admissions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Admissions.
     */
    distinct?: Prisma.AdmissionScalarFieldEnum | Prisma.AdmissionScalarFieldEnum[];
};
/**
 * Admission findFirstOrThrow
 */
export type AdmissionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter, which Admission to fetch.
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Admissions to fetch.
     */
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Admissions.
     */
    cursor?: Prisma.AdmissionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Admissions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Admissions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Admissions.
     */
    distinct?: Prisma.AdmissionScalarFieldEnum | Prisma.AdmissionScalarFieldEnum[];
};
/**
 * Admission findMany
 */
export type AdmissionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter, which Admissions to fetch.
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Admissions to fetch.
     */
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Admissions.
     */
    cursor?: Prisma.AdmissionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Admissions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Admissions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Admissions.
     */
    distinct?: Prisma.AdmissionScalarFieldEnum | Prisma.AdmissionScalarFieldEnum[];
};
/**
 * Admission create
 */
export type AdmissionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * The data needed to create a Admission.
     */
    data: Prisma.XOR<Prisma.AdmissionCreateInput, Prisma.AdmissionUncheckedCreateInput>;
};
/**
 * Admission createMany
 */
export type AdmissionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Admissions.
     */
    data: Prisma.AdmissionCreateManyInput | Prisma.AdmissionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Admission update
 */
export type AdmissionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * The data needed to update a Admission.
     */
    data: Prisma.XOR<Prisma.AdmissionUpdateInput, Prisma.AdmissionUncheckedUpdateInput>;
    /**
     * Choose, which Admission to update.
     */
    where: Prisma.AdmissionWhereUniqueInput;
};
/**
 * Admission updateMany
 */
export type AdmissionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Admissions.
     */
    data: Prisma.XOR<Prisma.AdmissionUpdateManyMutationInput, Prisma.AdmissionUncheckedUpdateManyInput>;
    /**
     * Filter which Admissions to update
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * Limit how many Admissions to update.
     */
    limit?: number;
};
/**
 * Admission upsert
 */
export type AdmissionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * The filter to search for the Admission to update in case it exists.
     */
    where: Prisma.AdmissionWhereUniqueInput;
    /**
     * In case the Admission found by the `where` argument doesn't exist, create a new Admission with this data.
     */
    create: Prisma.XOR<Prisma.AdmissionCreateInput, Prisma.AdmissionUncheckedCreateInput>;
    /**
     * In case the Admission was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AdmissionUpdateInput, Prisma.AdmissionUncheckedUpdateInput>;
};
/**
 * Admission delete
 */
export type AdmissionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
    /**
     * Filter which Admission to delete.
     */
    where: Prisma.AdmissionWhereUniqueInput;
};
/**
 * Admission deleteMany
 */
export type AdmissionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Admissions to delete
     */
    where?: Prisma.AdmissionWhereInput;
    /**
     * Limit how many Admissions to delete.
     */
    limit?: number;
};
/**
 * Admission.admittedBy
 */
export type Admission$admittedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Admission.dischargedBy
 */
export type Admission$dischargedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Admission without action
 */
export type AdmissionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admission
     */
    select?: Prisma.AdmissionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Admission
     */
    omit?: Prisma.AdmissionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdmissionInclude<ExtArgs> | null;
};
//# sourceMappingURL=Admission.d.ts.map