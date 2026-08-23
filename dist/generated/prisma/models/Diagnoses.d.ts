import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Diagnoses
 *
 */
export type DiagnosesModel = runtime.Types.Result.DefaultSelection<Prisma.$DiagnosesPayload>;
export type AggregateDiagnoses = {
    _count: DiagnosesCountAggregateOutputType | null;
    _min: DiagnosesMinAggregateOutputType | null;
    _max: DiagnosesMaxAggregateOutputType | null;
};
export type DiagnosesMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    patientId: string | null;
    code: string | null;
    name: string | null;
    notes: string | null;
    isPrimary: boolean | null;
    type: $Enums.DiagnosesType | null;
    diagnosedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type DiagnosesMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    patientId: string | null;
    code: string | null;
    name: string | null;
    notes: string | null;
    isPrimary: boolean | null;
    type: $Enums.DiagnosesType | null;
    diagnosedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type DiagnosesCountAggregateOutputType = {
    id: number;
    tenantId: number;
    encounterId: number;
    patientId: number;
    code: number;
    name: number;
    notes: number;
    isPrimary: number;
    type: number;
    diagnosedAt: number;
    createdAt: number;
    deletedAt: number;
    _all: number;
};
export type DiagnosesMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    code?: true;
    name?: true;
    notes?: true;
    isPrimary?: true;
    type?: true;
    diagnosedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type DiagnosesMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    code?: true;
    name?: true;
    notes?: true;
    isPrimary?: true;
    type?: true;
    diagnosedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type DiagnosesCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    code?: true;
    name?: true;
    notes?: true;
    isPrimary?: true;
    type?: true;
    diagnosedAt?: true;
    createdAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type DiagnosesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Diagnoses to aggregate.
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Diagnoses to fetch.
     */
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Diagnoses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Diagnoses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Diagnoses
    **/
    _count?: true | DiagnosesCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DiagnosesMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DiagnosesMaxAggregateInputType;
};
export type GetDiagnosesAggregateType<T extends DiagnosesAggregateArgs> = {
    [P in keyof T & keyof AggregateDiagnoses]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDiagnoses[P]> : Prisma.GetScalarType<T[P], AggregateDiagnoses[P]>;
};
export type DiagnosesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosesWhereInput;
    orderBy?: Prisma.DiagnosesOrderByWithAggregationInput | Prisma.DiagnosesOrderByWithAggregationInput[];
    by: Prisma.DiagnosesScalarFieldEnum[] | Prisma.DiagnosesScalarFieldEnum;
    having?: Prisma.DiagnosesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DiagnosesCountAggregateInputType | true;
    _min?: DiagnosesMinAggregateInputType;
    _max?: DiagnosesMaxAggregateInputType;
};
export type DiagnosesGroupByOutputType = {
    id: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    code: string | null;
    name: string;
    notes: string | null;
    isPrimary: boolean;
    type: $Enums.DiagnosesType;
    diagnosedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
    _count: DiagnosesCountAggregateOutputType | null;
    _min: DiagnosesMinAggregateOutputType | null;
    _max: DiagnosesMaxAggregateOutputType | null;
};
export type GetDiagnosesGroupByPayload<T extends DiagnosesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DiagnosesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DiagnosesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DiagnosesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DiagnosesGroupByOutputType[P]>;
}>>;
export type DiagnosesWhereInput = {
    AND?: Prisma.DiagnosesWhereInput | Prisma.DiagnosesWhereInput[];
    OR?: Prisma.DiagnosesWhereInput[];
    NOT?: Prisma.DiagnosesWhereInput | Prisma.DiagnosesWhereInput[];
    id?: Prisma.StringFilter<"Diagnoses"> | string;
    tenantId?: Prisma.StringFilter<"Diagnoses"> | string;
    encounterId?: Prisma.StringFilter<"Diagnoses"> | string;
    patientId?: Prisma.StringFilter<"Diagnoses"> | string;
    code?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    name?: Prisma.StringFilter<"Diagnoses"> | string;
    notes?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    isPrimary?: Prisma.BoolFilter<"Diagnoses"> | boolean;
    type?: Prisma.EnumDiagnosesTypeFilter<"Diagnoses"> | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Diagnoses"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
};
export type DiagnosesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    code?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    diagnosedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    _relevance?: Prisma.DiagnosesOrderByRelevanceInput;
};
export type DiagnosesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.DiagnosesWhereInput | Prisma.DiagnosesWhereInput[];
    OR?: Prisma.DiagnosesWhereInput[];
    NOT?: Prisma.DiagnosesWhereInput | Prisma.DiagnosesWhereInput[];
    tenantId?: Prisma.StringFilter<"Diagnoses"> | string;
    encounterId?: Prisma.StringFilter<"Diagnoses"> | string;
    patientId?: Prisma.StringFilter<"Diagnoses"> | string;
    code?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    name?: Prisma.StringFilter<"Diagnoses"> | string;
    notes?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    isPrimary?: Prisma.BoolFilter<"Diagnoses"> | boolean;
    type?: Prisma.EnumDiagnosesTypeFilter<"Diagnoses"> | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Diagnoses"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
}, "id">;
export type DiagnosesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    code?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    diagnosedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DiagnosesCountOrderByAggregateInput;
    _max?: Prisma.DiagnosesMaxOrderByAggregateInput;
    _min?: Prisma.DiagnosesMinOrderByAggregateInput;
};
export type DiagnosesScalarWhereWithAggregatesInput = {
    AND?: Prisma.DiagnosesScalarWhereWithAggregatesInput | Prisma.DiagnosesScalarWhereWithAggregatesInput[];
    OR?: Prisma.DiagnosesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DiagnosesScalarWhereWithAggregatesInput | Prisma.DiagnosesScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Diagnoses"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Diagnoses"> | string;
    encounterId?: Prisma.StringWithAggregatesFilter<"Diagnoses"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Diagnoses"> | string;
    code?: Prisma.StringNullableWithAggregatesFilter<"Diagnoses"> | string | null;
    name?: Prisma.StringWithAggregatesFilter<"Diagnoses"> | string;
    notes?: Prisma.StringNullableWithAggregatesFilter<"Diagnoses"> | string | null;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"Diagnoses"> | boolean;
    type?: Prisma.EnumDiagnosesTypeWithAggregatesFilter<"Diagnoses"> | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeWithAggregatesFilter<"Diagnoses"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Diagnoses"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Diagnoses"> | Date | string | null;
};
export type DiagnosesCreateInput = {
    id?: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDiagnosesInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutDiagnosesInput;
    patient: Prisma.PatientCreateNestedOneWithoutDiagnosesInput;
};
export type DiagnosesUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDiagnosesNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutDiagnosesNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutDiagnosesNestedInput;
};
export type DiagnosesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesCreateManyInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesOrderByRelevanceInput = {
    fields: Prisma.DiagnosesOrderByRelevanceFieldEnum | Prisma.DiagnosesOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DiagnosesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    diagnosedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DiagnosesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    diagnosedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DiagnosesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    diagnosedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DiagnosesListRelationFilter = {
    every?: Prisma.DiagnosesWhereInput;
    some?: Prisma.DiagnosesWhereInput;
    none?: Prisma.DiagnosesWhereInput;
};
export type DiagnosesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EnumDiagnosesTypeFieldUpdateOperationsInput = {
    set?: $Enums.DiagnosesType;
};
export type DiagnosesCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput> | Prisma.DiagnosesCreateWithoutEncounterInput[] | Prisma.DiagnosesUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutEncounterInput | Prisma.DiagnosesCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.DiagnosesCreateManyEncounterInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUncheckedCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput> | Prisma.DiagnosesCreateWithoutEncounterInput[] | Prisma.DiagnosesUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutEncounterInput | Prisma.DiagnosesCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.DiagnosesCreateManyEncounterInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput> | Prisma.DiagnosesCreateWithoutEncounterInput[] | Prisma.DiagnosesUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutEncounterInput | Prisma.DiagnosesCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutEncounterInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.DiagnosesCreateManyEncounterInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutEncounterInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutEncounterInput | Prisma.DiagnosesUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput> | Prisma.DiagnosesCreateWithoutEncounterInput[] | Prisma.DiagnosesUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutEncounterInput | Prisma.DiagnosesCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutEncounterInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.DiagnosesCreateManyEncounterInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutEncounterInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutEncounterInput | Prisma.DiagnosesUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput> | Prisma.DiagnosesCreateWithoutPatientInput[] | Prisma.DiagnosesUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutPatientInput | Prisma.DiagnosesCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.DiagnosesCreateManyPatientInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput> | Prisma.DiagnosesCreateWithoutPatientInput[] | Prisma.DiagnosesUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutPatientInput | Prisma.DiagnosesCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.DiagnosesCreateManyPatientInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput> | Prisma.DiagnosesCreateWithoutPatientInput[] | Prisma.DiagnosesUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutPatientInput | Prisma.DiagnosesCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutPatientInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.DiagnosesCreateManyPatientInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutPatientInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutPatientInput | Prisma.DiagnosesUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput> | Prisma.DiagnosesCreateWithoutPatientInput[] | Prisma.DiagnosesUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutPatientInput | Prisma.DiagnosesCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutPatientInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.DiagnosesCreateManyPatientInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutPatientInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutPatientInput | Prisma.DiagnosesUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput> | Prisma.DiagnosesCreateWithoutTenantInput[] | Prisma.DiagnosesUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutTenantInput | Prisma.DiagnosesCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DiagnosesCreateManyTenantInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput> | Prisma.DiagnosesCreateWithoutTenantInput[] | Prisma.DiagnosesUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutTenantInput | Prisma.DiagnosesCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DiagnosesCreateManyTenantInputEnvelope;
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
};
export type DiagnosesUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput> | Prisma.DiagnosesCreateWithoutTenantInput[] | Prisma.DiagnosesUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutTenantInput | Prisma.DiagnosesCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutTenantInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DiagnosesCreateManyTenantInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutTenantInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutTenantInput | Prisma.DiagnosesUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput> | Prisma.DiagnosesCreateWithoutTenantInput[] | Prisma.DiagnosesUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DiagnosesCreateOrConnectWithoutTenantInput | Prisma.DiagnosesCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DiagnosesUpsertWithWhereUniqueWithoutTenantInput | Prisma.DiagnosesUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DiagnosesCreateManyTenantInputEnvelope;
    set?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    disconnect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    delete?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    connect?: Prisma.DiagnosesWhereUniqueInput | Prisma.DiagnosesWhereUniqueInput[];
    update?: Prisma.DiagnosesUpdateWithWhereUniqueWithoutTenantInput | Prisma.DiagnosesUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DiagnosesUpdateManyWithWhereWithoutTenantInput | Prisma.DiagnosesUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
};
export type DiagnosesCreateWithoutEncounterInput = {
    id?: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDiagnosesInput;
    patient: Prisma.PatientCreateNestedOneWithoutDiagnosesInput;
};
export type DiagnosesUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesCreateOrConnectWithoutEncounterInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput>;
};
export type DiagnosesCreateManyEncounterInputEnvelope = {
    data: Prisma.DiagnosesCreateManyEncounterInput | Prisma.DiagnosesCreateManyEncounterInput[];
    skipDuplicates?: boolean;
};
export type DiagnosesUpsertWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    update: Prisma.XOR<Prisma.DiagnosesUpdateWithoutEncounterInput, Prisma.DiagnosesUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutEncounterInput, Prisma.DiagnosesUncheckedCreateWithoutEncounterInput>;
};
export type DiagnosesUpdateWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateWithoutEncounterInput, Prisma.DiagnosesUncheckedUpdateWithoutEncounterInput>;
};
export type DiagnosesUpdateManyWithWhereWithoutEncounterInput = {
    where: Prisma.DiagnosesScalarWhereInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateManyMutationInput, Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterInput>;
};
export type DiagnosesScalarWhereInput = {
    AND?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
    OR?: Prisma.DiagnosesScalarWhereInput[];
    NOT?: Prisma.DiagnosesScalarWhereInput | Prisma.DiagnosesScalarWhereInput[];
    id?: Prisma.StringFilter<"Diagnoses"> | string;
    tenantId?: Prisma.StringFilter<"Diagnoses"> | string;
    encounterId?: Prisma.StringFilter<"Diagnoses"> | string;
    patientId?: Prisma.StringFilter<"Diagnoses"> | string;
    code?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    name?: Prisma.StringFilter<"Diagnoses"> | string;
    notes?: Prisma.StringNullableFilter<"Diagnoses"> | string | null;
    isPrimary?: Prisma.BoolFilter<"Diagnoses"> | boolean;
    type?: Prisma.EnumDiagnosesTypeFilter<"Diagnoses"> | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"Diagnoses"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Diagnoses"> | Date | string | null;
};
export type DiagnosesCreateWithoutPatientInput = {
    id?: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDiagnosesInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutDiagnosesInput;
};
export type DiagnosesUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesCreateOrConnectWithoutPatientInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput>;
};
export type DiagnosesCreateManyPatientInputEnvelope = {
    data: Prisma.DiagnosesCreateManyPatientInput | Prisma.DiagnosesCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type DiagnosesUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    update: Prisma.XOR<Prisma.DiagnosesUpdateWithoutPatientInput, Prisma.DiagnosesUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutPatientInput, Prisma.DiagnosesUncheckedCreateWithoutPatientInput>;
};
export type DiagnosesUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateWithoutPatientInput, Prisma.DiagnosesUncheckedUpdateWithoutPatientInput>;
};
export type DiagnosesUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.DiagnosesScalarWhereInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateManyMutationInput, Prisma.DiagnosesUncheckedUpdateManyWithoutPatientInput>;
};
export type DiagnosesCreateWithoutTenantInput = {
    id?: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter: Prisma.EncounterCreateNestedOneWithoutDiagnosesInput;
    patient: Prisma.PatientCreateNestedOneWithoutDiagnosesInput;
};
export type DiagnosesUncheckedCreateWithoutTenantInput = {
    id?: string;
    encounterId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesCreateOrConnectWithoutTenantInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput>;
};
export type DiagnosesCreateManyTenantInputEnvelope = {
    data: Prisma.DiagnosesCreateManyTenantInput | Prisma.DiagnosesCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type DiagnosesUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    update: Prisma.XOR<Prisma.DiagnosesUpdateWithoutTenantInput, Prisma.DiagnosesUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.DiagnosesCreateWithoutTenantInput, Prisma.DiagnosesUncheckedCreateWithoutTenantInput>;
};
export type DiagnosesUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DiagnosesWhereUniqueInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateWithoutTenantInput, Prisma.DiagnosesUncheckedUpdateWithoutTenantInput>;
};
export type DiagnosesUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.DiagnosesScalarWhereInput;
    data: Prisma.XOR<Prisma.DiagnosesUpdateManyMutationInput, Prisma.DiagnosesUncheckedUpdateManyWithoutTenantInput>;
};
export type DiagnosesCreateManyEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDiagnosesNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutDiagnosesNestedInput;
};
export type DiagnosesUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesUncheckedUpdateManyWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDiagnosesNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutDiagnosesNestedInput;
};
export type DiagnosesUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesCreateManyTenantInput = {
    id?: string;
    encounterId: string;
    patientId: string;
    code?: string | null;
    name: string;
    notes?: string | null;
    isPrimary?: boolean;
    type?: $Enums.DiagnosesType;
    diagnosedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DiagnosesUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutDiagnosesNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutDiagnosesNestedInput;
};
export type DiagnosesUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    type?: Prisma.EnumDiagnosesTypeFieldUpdateOperationsInput | $Enums.DiagnosesType;
    diagnosedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DiagnosesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    patientId?: boolean;
    code?: boolean;
    name?: boolean;
    notes?: boolean;
    isPrimary?: boolean;
    type?: boolean;
    diagnosedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["diagnoses"]>;
export type DiagnosesSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    patientId?: boolean;
    code?: boolean;
    name?: boolean;
    notes?: boolean;
    isPrimary?: boolean;
    type?: boolean;
    diagnosedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
};
export type DiagnosesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "encounterId" | "patientId" | "code" | "name" | "notes" | "isPrimary" | "type" | "diagnosedAt" | "createdAt" | "deletedAt", ExtArgs["result"]["diagnoses"]>;
export type DiagnosesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type $DiagnosesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Diagnoses";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        encounter: Prisma.$EncounterPayload<ExtArgs>;
        patient: Prisma.$PatientPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        encounterId: string;
        patientId: string;
        code: string | null;
        name: string;
        notes: string | null;
        isPrimary: boolean;
        type: $Enums.DiagnosesType;
        diagnosedAt: Date;
        createdAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["diagnoses"]>;
    composites: {};
};
export type DiagnosesGetPayload<S extends boolean | null | undefined | DiagnosesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload, S>;
export type DiagnosesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DiagnosesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DiagnosesCountAggregateInputType | true;
};
export interface DiagnosesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Diagnoses'];
        meta: {
            name: 'Diagnoses';
        };
    };
    /**
     * Find zero or one Diagnoses that matches the filter.
     * @param {DiagnosesFindUniqueArgs} args - Arguments to find a Diagnoses
     * @example
     * // Get one Diagnoses
     * const diagnoses = await prisma.diagnoses.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DiagnosesFindUniqueArgs>(args: Prisma.SelectSubset<T, DiagnosesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Diagnoses that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DiagnosesFindUniqueOrThrowArgs} args - Arguments to find a Diagnoses
     * @example
     * // Get one Diagnoses
     * const diagnoses = await prisma.diagnoses.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DiagnosesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DiagnosesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Diagnoses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesFindFirstArgs} args - Arguments to find a Diagnoses
     * @example
     * // Get one Diagnoses
     * const diagnoses = await prisma.diagnoses.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DiagnosesFindFirstArgs>(args?: Prisma.SelectSubset<T, DiagnosesFindFirstArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Diagnoses that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesFindFirstOrThrowArgs} args - Arguments to find a Diagnoses
     * @example
     * // Get one Diagnoses
     * const diagnoses = await prisma.diagnoses.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DiagnosesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DiagnosesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Diagnoses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Diagnoses
     * const diagnoses = await prisma.diagnoses.findMany()
     *
     * // Get first 10 Diagnoses
     * const diagnoses = await prisma.diagnoses.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const diagnosesWithIdOnly = await prisma.diagnoses.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DiagnosesFindManyArgs>(args?: Prisma.SelectSubset<T, DiagnosesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Diagnoses.
     * @param {DiagnosesCreateArgs} args - Arguments to create a Diagnoses.
     * @example
     * // Create one Diagnoses
     * const Diagnoses = await prisma.diagnoses.create({
     *   data: {
     *     // ... data to create a Diagnoses
     *   }
     * })
     *
     */
    create<T extends DiagnosesCreateArgs>(args: Prisma.SelectSubset<T, DiagnosesCreateArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Diagnoses.
     * @param {DiagnosesCreateManyArgs} args - Arguments to create many Diagnoses.
     * @example
     * // Create many Diagnoses
     * const diagnoses = await prisma.diagnoses.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DiagnosesCreateManyArgs>(args?: Prisma.SelectSubset<T, DiagnosesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Diagnoses.
     * @param {DiagnosesDeleteArgs} args - Arguments to delete one Diagnoses.
     * @example
     * // Delete one Diagnoses
     * const Diagnoses = await prisma.diagnoses.delete({
     *   where: {
     *     // ... filter to delete one Diagnoses
     *   }
     * })
     *
     */
    delete<T extends DiagnosesDeleteArgs>(args: Prisma.SelectSubset<T, DiagnosesDeleteArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Diagnoses.
     * @param {DiagnosesUpdateArgs} args - Arguments to update one Diagnoses.
     * @example
     * // Update one Diagnoses
     * const diagnoses = await prisma.diagnoses.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DiagnosesUpdateArgs>(args: Prisma.SelectSubset<T, DiagnosesUpdateArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Diagnoses.
     * @param {DiagnosesDeleteManyArgs} args - Arguments to filter Diagnoses to delete.
     * @example
     * // Delete a few Diagnoses
     * const { count } = await prisma.diagnoses.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DiagnosesDeleteManyArgs>(args?: Prisma.SelectSubset<T, DiagnosesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Diagnoses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Diagnoses
     * const diagnoses = await prisma.diagnoses.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DiagnosesUpdateManyArgs>(args: Prisma.SelectSubset<T, DiagnosesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Diagnoses.
     * @param {DiagnosesUpsertArgs} args - Arguments to update or create a Diagnoses.
     * @example
     * // Update or create a Diagnoses
     * const diagnoses = await prisma.diagnoses.upsert({
     *   create: {
     *     // ... data to create a Diagnoses
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Diagnoses we want to update
     *   }
     * })
     */
    upsert<T extends DiagnosesUpsertArgs>(args: Prisma.SelectSubset<T, DiagnosesUpsertArgs<ExtArgs>>): Prisma.Prisma__DiagnosesClient<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Diagnoses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesCountArgs} args - Arguments to filter Diagnoses to count.
     * @example
     * // Count the number of Diagnoses
     * const count = await prisma.diagnoses.count({
     *   where: {
     *     // ... the filter for the Diagnoses we want to count
     *   }
     * })
    **/
    count<T extends DiagnosesCountArgs>(args?: Prisma.Subset<T, DiagnosesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DiagnosesCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Diagnoses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DiagnosesAggregateArgs>(args: Prisma.Subset<T, DiagnosesAggregateArgs>): Prisma.PrismaPromise<GetDiagnosesAggregateType<T>>;
    /**
     * Group by Diagnoses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiagnosesGroupByArgs} args - Group by arguments.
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
    groupBy<T extends DiagnosesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DiagnosesGroupByArgs['orderBy'];
    } : {
        orderBy?: DiagnosesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DiagnosesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDiagnosesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Diagnoses model
     */
    readonly fields: DiagnosesFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Diagnoses.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__DiagnosesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    encounter<T extends Prisma.EncounterDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EncounterDefaultArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Diagnoses model
 */
export interface DiagnosesFieldRefs {
    readonly id: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly encounterId: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly patientId: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly code: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly name: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly notes: Prisma.FieldRef<"Diagnoses", 'String'>;
    readonly isPrimary: Prisma.FieldRef<"Diagnoses", 'Boolean'>;
    readonly type: Prisma.FieldRef<"Diagnoses", 'DiagnosesType'>;
    readonly diagnosedAt: Prisma.FieldRef<"Diagnoses", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Diagnoses", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Diagnoses", 'DateTime'>;
}
/**
 * Diagnoses findUnique
 */
export type DiagnosesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter, which Diagnoses to fetch.
     */
    where: Prisma.DiagnosesWhereUniqueInput;
};
/**
 * Diagnoses findUniqueOrThrow
 */
export type DiagnosesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter, which Diagnoses to fetch.
     */
    where: Prisma.DiagnosesWhereUniqueInput;
};
/**
 * Diagnoses findFirst
 */
export type DiagnosesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter, which Diagnoses to fetch.
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Diagnoses to fetch.
     */
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Diagnoses.
     */
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Diagnoses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Diagnoses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Diagnoses.
     */
    distinct?: Prisma.DiagnosesScalarFieldEnum | Prisma.DiagnosesScalarFieldEnum[];
};
/**
 * Diagnoses findFirstOrThrow
 */
export type DiagnosesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter, which Diagnoses to fetch.
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Diagnoses to fetch.
     */
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Diagnoses.
     */
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Diagnoses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Diagnoses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Diagnoses.
     */
    distinct?: Prisma.DiagnosesScalarFieldEnum | Prisma.DiagnosesScalarFieldEnum[];
};
/**
 * Diagnoses findMany
 */
export type DiagnosesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter, which Diagnoses to fetch.
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Diagnoses to fetch.
     */
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Diagnoses.
     */
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Diagnoses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Diagnoses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Diagnoses.
     */
    distinct?: Prisma.DiagnosesScalarFieldEnum | Prisma.DiagnosesScalarFieldEnum[];
};
/**
 * Diagnoses create
 */
export type DiagnosesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * The data needed to create a Diagnoses.
     */
    data: Prisma.XOR<Prisma.DiagnosesCreateInput, Prisma.DiagnosesUncheckedCreateInput>;
};
/**
 * Diagnoses createMany
 */
export type DiagnosesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Diagnoses.
     */
    data: Prisma.DiagnosesCreateManyInput | Prisma.DiagnosesCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Diagnoses update
 */
export type DiagnosesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * The data needed to update a Diagnoses.
     */
    data: Prisma.XOR<Prisma.DiagnosesUpdateInput, Prisma.DiagnosesUncheckedUpdateInput>;
    /**
     * Choose, which Diagnoses to update.
     */
    where: Prisma.DiagnosesWhereUniqueInput;
};
/**
 * Diagnoses updateMany
 */
export type DiagnosesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Diagnoses.
     */
    data: Prisma.XOR<Prisma.DiagnosesUpdateManyMutationInput, Prisma.DiagnosesUncheckedUpdateManyInput>;
    /**
     * Filter which Diagnoses to update
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * Limit how many Diagnoses to update.
     */
    limit?: number;
};
/**
 * Diagnoses upsert
 */
export type DiagnosesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * The filter to search for the Diagnoses to update in case it exists.
     */
    where: Prisma.DiagnosesWhereUniqueInput;
    /**
     * In case the Diagnoses found by the `where` argument doesn't exist, create a new Diagnoses with this data.
     */
    create: Prisma.XOR<Prisma.DiagnosesCreateInput, Prisma.DiagnosesUncheckedCreateInput>;
    /**
     * In case the Diagnoses was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.DiagnosesUpdateInput, Prisma.DiagnosesUncheckedUpdateInput>;
};
/**
 * Diagnoses delete
 */
export type DiagnosesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
    /**
     * Filter which Diagnoses to delete.
     */
    where: Prisma.DiagnosesWhereUniqueInput;
};
/**
 * Diagnoses deleteMany
 */
export type DiagnosesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Diagnoses to delete
     */
    where?: Prisma.DiagnosesWhereInput;
    /**
     * Limit how many Diagnoses to delete.
     */
    limit?: number;
};
/**
 * Diagnoses without action
 */
export type DiagnosesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Diagnoses
     */
    select?: Prisma.DiagnosesSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Diagnoses
     */
    omit?: Prisma.DiagnosesOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DiagnosesInclude<ExtArgs> | null;
};
//# sourceMappingURL=Diagnoses.d.ts.map