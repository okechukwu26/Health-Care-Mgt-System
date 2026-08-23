import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model VitalSign
 *
 */
export type VitalSignModel = runtime.Types.Result.DefaultSelection<Prisma.$VitalSignPayload>;
export type AggregateVitalSign = {
    _count: VitalSignCountAggregateOutputType | null;
    _avg: VitalSignAvgAggregateOutputType | null;
    _sum: VitalSignSumAggregateOutputType | null;
    _min: VitalSignMinAggregateOutputType | null;
    _max: VitalSignMaxAggregateOutputType | null;
};
export type VitalSignAvgAggregateOutputType = {
    temperature: runtime.Decimal | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: runtime.Decimal | null;
    heightCm: runtime.Decimal | null;
    bmi: runtime.Decimal | null;
};
export type VitalSignSumAggregateOutputType = {
    temperature: runtime.Decimal | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: runtime.Decimal | null;
    heightCm: runtime.Decimal | null;
    bmi: runtime.Decimal | null;
};
export type VitalSignMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    patientId: string | null;
    temperature: runtime.Decimal | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: runtime.Decimal | null;
    heightCm: runtime.Decimal | null;
    bmi: runtime.Decimal | null;
    recordedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type VitalSignMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    encounterId: string | null;
    patientId: string | null;
    temperature: runtime.Decimal | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: runtime.Decimal | null;
    heightCm: runtime.Decimal | null;
    bmi: runtime.Decimal | null;
    recordedAt: Date | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type VitalSignCountAggregateOutputType = {
    id: number;
    tenantId: number;
    encounterId: number;
    patientId: number;
    temperature: number;
    pulse: number;
    respiration: number;
    systolic: number;
    diastolic: number;
    spo2: number;
    weightKg: number;
    heightCm: number;
    bmi: number;
    recordedAt: number;
    createdAt: number;
    deletedAt: number;
    _all: number;
};
export type VitalSignAvgAggregateInputType = {
    temperature?: true;
    pulse?: true;
    respiration?: true;
    systolic?: true;
    diastolic?: true;
    spo2?: true;
    weightKg?: true;
    heightCm?: true;
    bmi?: true;
};
export type VitalSignSumAggregateInputType = {
    temperature?: true;
    pulse?: true;
    respiration?: true;
    systolic?: true;
    diastolic?: true;
    spo2?: true;
    weightKg?: true;
    heightCm?: true;
    bmi?: true;
};
export type VitalSignMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    temperature?: true;
    pulse?: true;
    respiration?: true;
    systolic?: true;
    diastolic?: true;
    spo2?: true;
    weightKg?: true;
    heightCm?: true;
    bmi?: true;
    recordedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type VitalSignMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    temperature?: true;
    pulse?: true;
    respiration?: true;
    systolic?: true;
    diastolic?: true;
    spo2?: true;
    weightKg?: true;
    heightCm?: true;
    bmi?: true;
    recordedAt?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type VitalSignCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    encounterId?: true;
    patientId?: true;
    temperature?: true;
    pulse?: true;
    respiration?: true;
    systolic?: true;
    diastolic?: true;
    spo2?: true;
    weightKg?: true;
    heightCm?: true;
    bmi?: true;
    recordedAt?: true;
    createdAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type VitalSignAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VitalSign to aggregate.
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VitalSigns to fetch.
     */
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.VitalSignWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VitalSigns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VitalSigns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned VitalSigns
    **/
    _count?: true | VitalSignCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VitalSignAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VitalSignSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VitalSignMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VitalSignMaxAggregateInputType;
};
export type GetVitalSignAggregateType<T extends VitalSignAggregateArgs> = {
    [P in keyof T & keyof AggregateVitalSign]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVitalSign[P]> : Prisma.GetScalarType<T[P], AggregateVitalSign[P]>;
};
export type VitalSignGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VitalSignWhereInput;
    orderBy?: Prisma.VitalSignOrderByWithAggregationInput | Prisma.VitalSignOrderByWithAggregationInput[];
    by: Prisma.VitalSignScalarFieldEnum[] | Prisma.VitalSignScalarFieldEnum;
    having?: Prisma.VitalSignScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VitalSignCountAggregateInputType | true;
    _avg?: VitalSignAvgAggregateInputType;
    _sum?: VitalSignSumAggregateInputType;
    _min?: VitalSignMinAggregateInputType;
    _max?: VitalSignMaxAggregateInputType;
};
export type VitalSignGroupByOutputType = {
    id: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    temperature: runtime.Decimal | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: runtime.Decimal | null;
    heightCm: runtime.Decimal | null;
    bmi: runtime.Decimal | null;
    recordedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
    _count: VitalSignCountAggregateOutputType | null;
    _avg: VitalSignAvgAggregateOutputType | null;
    _sum: VitalSignSumAggregateOutputType | null;
    _min: VitalSignMinAggregateOutputType | null;
    _max: VitalSignMaxAggregateOutputType | null;
};
export type GetVitalSignGroupByPayload<T extends VitalSignGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VitalSignGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VitalSignGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VitalSignGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VitalSignGroupByOutputType[P]>;
}>>;
export type VitalSignWhereInput = {
    AND?: Prisma.VitalSignWhereInput | Prisma.VitalSignWhereInput[];
    OR?: Prisma.VitalSignWhereInput[];
    NOT?: Prisma.VitalSignWhereInput | Prisma.VitalSignWhereInput[];
    id?: Prisma.StringFilter<"VitalSign"> | string;
    tenantId?: Prisma.StringFilter<"VitalSign"> | string;
    encounterId?: Prisma.StringFilter<"VitalSign"> | string;
    patientId?: Prisma.StringFilter<"VitalSign"> | string;
    temperature?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    respiration?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    systolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    diastolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    spo2?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    weightKg?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"VitalSign"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
};
export type VitalSignOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    temperature?: Prisma.SortOrderInput | Prisma.SortOrder;
    pulse?: Prisma.SortOrderInput | Prisma.SortOrder;
    respiration?: Prisma.SortOrderInput | Prisma.SortOrder;
    systolic?: Prisma.SortOrderInput | Prisma.SortOrder;
    diastolic?: Prisma.SortOrderInput | Prisma.SortOrder;
    spo2?: Prisma.SortOrderInput | Prisma.SortOrder;
    weightKg?: Prisma.SortOrderInput | Prisma.SortOrder;
    heightCm?: Prisma.SortOrderInput | Prisma.SortOrder;
    bmi?: Prisma.SortOrderInput | Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    _relevance?: Prisma.VitalSignOrderByRelevanceInput;
};
export type VitalSignWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.VitalSignWhereInput | Prisma.VitalSignWhereInput[];
    OR?: Prisma.VitalSignWhereInput[];
    NOT?: Prisma.VitalSignWhereInput | Prisma.VitalSignWhereInput[];
    tenantId?: Prisma.StringFilter<"VitalSign"> | string;
    encounterId?: Prisma.StringFilter<"VitalSign"> | string;
    patientId?: Prisma.StringFilter<"VitalSign"> | string;
    temperature?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    respiration?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    systolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    diastolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    spo2?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    weightKg?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"VitalSign"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    encounter?: Prisma.XOR<Prisma.EncounterScalarRelationFilter, Prisma.EncounterWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
}, "id">;
export type VitalSignOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    temperature?: Prisma.SortOrderInput | Prisma.SortOrder;
    pulse?: Prisma.SortOrderInput | Prisma.SortOrder;
    respiration?: Prisma.SortOrderInput | Prisma.SortOrder;
    systolic?: Prisma.SortOrderInput | Prisma.SortOrder;
    diastolic?: Prisma.SortOrderInput | Prisma.SortOrder;
    spo2?: Prisma.SortOrderInput | Prisma.SortOrder;
    weightKg?: Prisma.SortOrderInput | Prisma.SortOrder;
    heightCm?: Prisma.SortOrderInput | Prisma.SortOrder;
    bmi?: Prisma.SortOrderInput | Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.VitalSignCountOrderByAggregateInput;
    _avg?: Prisma.VitalSignAvgOrderByAggregateInput;
    _max?: Prisma.VitalSignMaxOrderByAggregateInput;
    _min?: Prisma.VitalSignMinOrderByAggregateInput;
    _sum?: Prisma.VitalSignSumOrderByAggregateInput;
};
export type VitalSignScalarWhereWithAggregatesInput = {
    AND?: Prisma.VitalSignScalarWhereWithAggregatesInput | Prisma.VitalSignScalarWhereWithAggregatesInput[];
    OR?: Prisma.VitalSignScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VitalSignScalarWhereWithAggregatesInput | Prisma.VitalSignScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"VitalSign"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"VitalSign"> | string;
    encounterId?: Prisma.StringWithAggregatesFilter<"VitalSign"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"VitalSign"> | string;
    temperature?: Prisma.DecimalNullableWithAggregatesFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.IntNullableWithAggregatesFilter<"VitalSign"> | number | null;
    respiration?: Prisma.IntNullableWithAggregatesFilter<"VitalSign"> | number | null;
    systolic?: Prisma.IntNullableWithAggregatesFilter<"VitalSign"> | number | null;
    diastolic?: Prisma.IntNullableWithAggregatesFilter<"VitalSign"> | number | null;
    spo2?: Prisma.IntNullableWithAggregatesFilter<"VitalSign"> | number | null;
    weightKg?: Prisma.DecimalNullableWithAggregatesFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.DecimalNullableWithAggregatesFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.DecimalNullableWithAggregatesFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeWithAggregatesFilter<"VitalSign"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"VitalSign"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"VitalSign"> | Date | string | null;
};
export type VitalSignCreateInput = {
    id?: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutVitalSignsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutVitalSignsInput;
    patient: Prisma.PatientCreateNestedOneWithoutVitalSignsInput;
};
export type VitalSignUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutVitalSignsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutVitalSignsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutVitalSignsNestedInput;
};
export type VitalSignUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignCreateManyInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignListRelationFilter = {
    every?: Prisma.VitalSignWhereInput;
    some?: Prisma.VitalSignWhereInput;
    none?: Prisma.VitalSignWhereInput;
};
export type VitalSignOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type VitalSignOrderByRelevanceInput = {
    fields: Prisma.VitalSignOrderByRelevanceFieldEnum | Prisma.VitalSignOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type VitalSignCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    pulse?: Prisma.SortOrder;
    respiration?: Prisma.SortOrder;
    systolic?: Prisma.SortOrder;
    diastolic?: Prisma.SortOrder;
    spo2?: Prisma.SortOrder;
    weightKg?: Prisma.SortOrder;
    heightCm?: Prisma.SortOrder;
    bmi?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type VitalSignAvgOrderByAggregateInput = {
    temperature?: Prisma.SortOrder;
    pulse?: Prisma.SortOrder;
    respiration?: Prisma.SortOrder;
    systolic?: Prisma.SortOrder;
    diastolic?: Prisma.SortOrder;
    spo2?: Prisma.SortOrder;
    weightKg?: Prisma.SortOrder;
    heightCm?: Prisma.SortOrder;
    bmi?: Prisma.SortOrder;
};
export type VitalSignMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    pulse?: Prisma.SortOrder;
    respiration?: Prisma.SortOrder;
    systolic?: Prisma.SortOrder;
    diastolic?: Prisma.SortOrder;
    spo2?: Prisma.SortOrder;
    weightKg?: Prisma.SortOrder;
    heightCm?: Prisma.SortOrder;
    bmi?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type VitalSignMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    encounterId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    pulse?: Prisma.SortOrder;
    respiration?: Prisma.SortOrder;
    systolic?: Prisma.SortOrder;
    diastolic?: Prisma.SortOrder;
    spo2?: Prisma.SortOrder;
    weightKg?: Prisma.SortOrder;
    heightCm?: Prisma.SortOrder;
    bmi?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type VitalSignSumOrderByAggregateInput = {
    temperature?: Prisma.SortOrder;
    pulse?: Prisma.SortOrder;
    respiration?: Prisma.SortOrder;
    systolic?: Prisma.SortOrder;
    diastolic?: Prisma.SortOrder;
    spo2?: Prisma.SortOrder;
    weightKg?: Prisma.SortOrder;
    heightCm?: Prisma.SortOrder;
    bmi?: Prisma.SortOrder;
};
export type VitalSignCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput> | Prisma.VitalSignCreateWithoutEncounterInput[] | Prisma.VitalSignUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutEncounterInput | Prisma.VitalSignCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.VitalSignCreateManyEncounterInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUncheckedCreateNestedManyWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput> | Prisma.VitalSignCreateWithoutEncounterInput[] | Prisma.VitalSignUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutEncounterInput | Prisma.VitalSignCreateOrConnectWithoutEncounterInput[];
    createMany?: Prisma.VitalSignCreateManyEncounterInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput> | Prisma.VitalSignCreateWithoutEncounterInput[] | Prisma.VitalSignUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutEncounterInput | Prisma.VitalSignCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutEncounterInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.VitalSignCreateManyEncounterInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutEncounterInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutEncounterInput | Prisma.VitalSignUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignUncheckedUpdateManyWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput> | Prisma.VitalSignCreateWithoutEncounterInput[] | Prisma.VitalSignUncheckedCreateWithoutEncounterInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutEncounterInput | Prisma.VitalSignCreateOrConnectWithoutEncounterInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutEncounterInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutEncounterInput[];
    createMany?: Prisma.VitalSignCreateManyEncounterInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutEncounterInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutEncounterInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutEncounterInput | Prisma.VitalSignUpdateManyWithWhereWithoutEncounterInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput> | Prisma.VitalSignCreateWithoutPatientInput[] | Prisma.VitalSignUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutPatientInput | Prisma.VitalSignCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.VitalSignCreateManyPatientInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput> | Prisma.VitalSignCreateWithoutPatientInput[] | Prisma.VitalSignUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutPatientInput | Prisma.VitalSignCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.VitalSignCreateManyPatientInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput> | Prisma.VitalSignCreateWithoutPatientInput[] | Prisma.VitalSignUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutPatientInput | Prisma.VitalSignCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutPatientInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.VitalSignCreateManyPatientInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutPatientInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutPatientInput | Prisma.VitalSignUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput> | Prisma.VitalSignCreateWithoutPatientInput[] | Prisma.VitalSignUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutPatientInput | Prisma.VitalSignCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutPatientInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.VitalSignCreateManyPatientInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutPatientInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutPatientInput | Prisma.VitalSignUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput> | Prisma.VitalSignCreateWithoutTenantInput[] | Prisma.VitalSignUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutTenantInput | Prisma.VitalSignCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.VitalSignCreateManyTenantInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput> | Prisma.VitalSignCreateWithoutTenantInput[] | Prisma.VitalSignUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutTenantInput | Prisma.VitalSignCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.VitalSignCreateManyTenantInputEnvelope;
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
};
export type VitalSignUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput> | Prisma.VitalSignCreateWithoutTenantInput[] | Prisma.VitalSignUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutTenantInput | Prisma.VitalSignCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutTenantInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.VitalSignCreateManyTenantInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutTenantInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutTenantInput | Prisma.VitalSignUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput> | Prisma.VitalSignCreateWithoutTenantInput[] | Prisma.VitalSignUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.VitalSignCreateOrConnectWithoutTenantInput | Prisma.VitalSignCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.VitalSignUpsertWithWhereUniqueWithoutTenantInput | Prisma.VitalSignUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.VitalSignCreateManyTenantInputEnvelope;
    set?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    disconnect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    delete?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    connect?: Prisma.VitalSignWhereUniqueInput | Prisma.VitalSignWhereUniqueInput[];
    update?: Prisma.VitalSignUpdateWithWhereUniqueWithoutTenantInput | Prisma.VitalSignUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.VitalSignUpdateManyWithWhereWithoutTenantInput | Prisma.VitalSignUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
};
export type VitalSignCreateWithoutEncounterInput = {
    id?: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutVitalSignsInput;
    patient: Prisma.PatientCreateNestedOneWithoutVitalSignsInput;
};
export type VitalSignUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignCreateOrConnectWithoutEncounterInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput>;
};
export type VitalSignCreateManyEncounterInputEnvelope = {
    data: Prisma.VitalSignCreateManyEncounterInput | Prisma.VitalSignCreateManyEncounterInput[];
    skipDuplicates?: boolean;
};
export type VitalSignUpsertWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    update: Prisma.XOR<Prisma.VitalSignUpdateWithoutEncounterInput, Prisma.VitalSignUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutEncounterInput, Prisma.VitalSignUncheckedCreateWithoutEncounterInput>;
};
export type VitalSignUpdateWithWhereUniqueWithoutEncounterInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateWithoutEncounterInput, Prisma.VitalSignUncheckedUpdateWithoutEncounterInput>;
};
export type VitalSignUpdateManyWithWhereWithoutEncounterInput = {
    where: Prisma.VitalSignScalarWhereInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateManyMutationInput, Prisma.VitalSignUncheckedUpdateManyWithoutEncounterInput>;
};
export type VitalSignScalarWhereInput = {
    AND?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
    OR?: Prisma.VitalSignScalarWhereInput[];
    NOT?: Prisma.VitalSignScalarWhereInput | Prisma.VitalSignScalarWhereInput[];
    id?: Prisma.StringFilter<"VitalSign"> | string;
    tenantId?: Prisma.StringFilter<"VitalSign"> | string;
    encounterId?: Prisma.StringFilter<"VitalSign"> | string;
    patientId?: Prisma.StringFilter<"VitalSign"> | string;
    temperature?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    respiration?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    systolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    diastolic?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    spo2?: Prisma.IntNullableFilter<"VitalSign"> | number | null;
    weightKg?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.DecimalNullableFilter<"VitalSign"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"VitalSign"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"VitalSign"> | Date | string | null;
};
export type VitalSignCreateWithoutPatientInput = {
    id?: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutVitalSignsInput;
    encounter: Prisma.EncounterCreateNestedOneWithoutVitalSignsInput;
};
export type VitalSignUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignCreateOrConnectWithoutPatientInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput>;
};
export type VitalSignCreateManyPatientInputEnvelope = {
    data: Prisma.VitalSignCreateManyPatientInput | Prisma.VitalSignCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type VitalSignUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    update: Prisma.XOR<Prisma.VitalSignUpdateWithoutPatientInput, Prisma.VitalSignUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutPatientInput, Prisma.VitalSignUncheckedCreateWithoutPatientInput>;
};
export type VitalSignUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateWithoutPatientInput, Prisma.VitalSignUncheckedUpdateWithoutPatientInput>;
};
export type VitalSignUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.VitalSignScalarWhereInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateManyMutationInput, Prisma.VitalSignUncheckedUpdateManyWithoutPatientInput>;
};
export type VitalSignCreateWithoutTenantInput = {
    id?: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter: Prisma.EncounterCreateNestedOneWithoutVitalSignsInput;
    patient: Prisma.PatientCreateNestedOneWithoutVitalSignsInput;
};
export type VitalSignUncheckedCreateWithoutTenantInput = {
    id?: string;
    encounterId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignCreateOrConnectWithoutTenantInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput>;
};
export type VitalSignCreateManyTenantInputEnvelope = {
    data: Prisma.VitalSignCreateManyTenantInput | Prisma.VitalSignCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type VitalSignUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    update: Prisma.XOR<Prisma.VitalSignUpdateWithoutTenantInput, Prisma.VitalSignUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.VitalSignCreateWithoutTenantInput, Prisma.VitalSignUncheckedCreateWithoutTenantInput>;
};
export type VitalSignUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.VitalSignWhereUniqueInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateWithoutTenantInput, Prisma.VitalSignUncheckedUpdateWithoutTenantInput>;
};
export type VitalSignUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.VitalSignScalarWhereInput;
    data: Prisma.XOR<Prisma.VitalSignUpdateManyMutationInput, Prisma.VitalSignUncheckedUpdateManyWithoutTenantInput>;
};
export type VitalSignCreateManyEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutVitalSignsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutVitalSignsNestedInput;
};
export type VitalSignUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignUncheckedUpdateManyWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    encounterId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutVitalSignsNestedInput;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutVitalSignsNestedInput;
};
export type VitalSignUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignCreateManyTenantInput = {
    id?: string;
    encounterId: string;
    patientId: string;
    temperature?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: number | null;
    respiration?: number | null;
    systolic?: number | null;
    diastolic?: number | null;
    spo2?: number | null;
    weightKg?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Date | string;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type VitalSignUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUpdateOneRequiredWithoutVitalSignsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutVitalSignsNestedInput;
};
export type VitalSignUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    encounterId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    temperature?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pulse?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    respiration?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    systolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diastolic?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    spo2?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weightKg?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    heightCm?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    bmi?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type VitalSignSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    patientId?: boolean;
    temperature?: boolean;
    pulse?: boolean;
    respiration?: boolean;
    systolic?: boolean;
    diastolic?: boolean;
    spo2?: boolean;
    weightKg?: boolean;
    heightCm?: boolean;
    bmi?: boolean;
    recordedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vitalSign"]>;
export type VitalSignSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    encounterId?: boolean;
    patientId?: boolean;
    temperature?: boolean;
    pulse?: boolean;
    respiration?: boolean;
    systolic?: boolean;
    diastolic?: boolean;
    spo2?: boolean;
    weightKg?: boolean;
    heightCm?: boolean;
    bmi?: boolean;
    recordedAt?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
};
export type VitalSignOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "encounterId" | "patientId" | "temperature" | "pulse" | "respiration" | "systolic" | "diastolic" | "spo2" | "weightKg" | "heightCm" | "bmi" | "recordedAt" | "createdAt" | "deletedAt", ExtArgs["result"]["vitalSign"]>;
export type VitalSignInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    encounter?: boolean | Prisma.EncounterDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type $VitalSignPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "VitalSign";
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
        temperature: runtime.Decimal | null;
        pulse: number | null;
        respiration: number | null;
        systolic: number | null;
        diastolic: number | null;
        spo2: number | null;
        weightKg: runtime.Decimal | null;
        heightCm: runtime.Decimal | null;
        bmi: runtime.Decimal | null;
        recordedAt: Date;
        createdAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["vitalSign"]>;
    composites: {};
};
export type VitalSignGetPayload<S extends boolean | null | undefined | VitalSignDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VitalSignPayload, S>;
export type VitalSignCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VitalSignFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VitalSignCountAggregateInputType | true;
};
export interface VitalSignDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['VitalSign'];
        meta: {
            name: 'VitalSign';
        };
    };
    /**
     * Find zero or one VitalSign that matches the filter.
     * @param {VitalSignFindUniqueArgs} args - Arguments to find a VitalSign
     * @example
     * // Get one VitalSign
     * const vitalSign = await prisma.vitalSign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VitalSignFindUniqueArgs>(args: Prisma.SelectSubset<T, VitalSignFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one VitalSign that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VitalSignFindUniqueOrThrowArgs} args - Arguments to find a VitalSign
     * @example
     * // Get one VitalSign
     * const vitalSign = await prisma.vitalSign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VitalSignFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VitalSignFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VitalSign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignFindFirstArgs} args - Arguments to find a VitalSign
     * @example
     * // Get one VitalSign
     * const vitalSign = await prisma.vitalSign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VitalSignFindFirstArgs>(args?: Prisma.SelectSubset<T, VitalSignFindFirstArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VitalSign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignFindFirstOrThrowArgs} args - Arguments to find a VitalSign
     * @example
     * // Get one VitalSign
     * const vitalSign = await prisma.vitalSign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VitalSignFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VitalSignFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more VitalSigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VitalSigns
     * const vitalSigns = await prisma.vitalSign.findMany()
     *
     * // Get first 10 VitalSigns
     * const vitalSigns = await prisma.vitalSign.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const vitalSignWithIdOnly = await prisma.vitalSign.findMany({ select: { id: true } })
     *
     */
    findMany<T extends VitalSignFindManyArgs>(args?: Prisma.SelectSubset<T, VitalSignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a VitalSign.
     * @param {VitalSignCreateArgs} args - Arguments to create a VitalSign.
     * @example
     * // Create one VitalSign
     * const VitalSign = await prisma.vitalSign.create({
     *   data: {
     *     // ... data to create a VitalSign
     *   }
     * })
     *
     */
    create<T extends VitalSignCreateArgs>(args: Prisma.SelectSubset<T, VitalSignCreateArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many VitalSigns.
     * @param {VitalSignCreateManyArgs} args - Arguments to create many VitalSigns.
     * @example
     * // Create many VitalSigns
     * const vitalSign = await prisma.vitalSign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends VitalSignCreateManyArgs>(args?: Prisma.SelectSubset<T, VitalSignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a VitalSign.
     * @param {VitalSignDeleteArgs} args - Arguments to delete one VitalSign.
     * @example
     * // Delete one VitalSign
     * const VitalSign = await prisma.vitalSign.delete({
     *   where: {
     *     // ... filter to delete one VitalSign
     *   }
     * })
     *
     */
    delete<T extends VitalSignDeleteArgs>(args: Prisma.SelectSubset<T, VitalSignDeleteArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one VitalSign.
     * @param {VitalSignUpdateArgs} args - Arguments to update one VitalSign.
     * @example
     * // Update one VitalSign
     * const vitalSign = await prisma.vitalSign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends VitalSignUpdateArgs>(args: Prisma.SelectSubset<T, VitalSignUpdateArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more VitalSigns.
     * @param {VitalSignDeleteManyArgs} args - Arguments to filter VitalSigns to delete.
     * @example
     * // Delete a few VitalSigns
     * const { count } = await prisma.vitalSign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends VitalSignDeleteManyArgs>(args?: Prisma.SelectSubset<T, VitalSignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more VitalSigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VitalSigns
     * const vitalSign = await prisma.vitalSign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends VitalSignUpdateManyArgs>(args: Prisma.SelectSubset<T, VitalSignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one VitalSign.
     * @param {VitalSignUpsertArgs} args - Arguments to update or create a VitalSign.
     * @example
     * // Update or create a VitalSign
     * const vitalSign = await prisma.vitalSign.upsert({
     *   create: {
     *     // ... data to create a VitalSign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VitalSign we want to update
     *   }
     * })
     */
    upsert<T extends VitalSignUpsertArgs>(args: Prisma.SelectSubset<T, VitalSignUpsertArgs<ExtArgs>>): Prisma.Prisma__VitalSignClient<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of VitalSigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignCountArgs} args - Arguments to filter VitalSigns to count.
     * @example
     * // Count the number of VitalSigns
     * const count = await prisma.vitalSign.count({
     *   where: {
     *     // ... the filter for the VitalSigns we want to count
     *   }
     * })
    **/
    count<T extends VitalSignCountArgs>(args?: Prisma.Subset<T, VitalSignCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VitalSignCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a VitalSign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VitalSignAggregateArgs>(args: Prisma.Subset<T, VitalSignAggregateArgs>): Prisma.PrismaPromise<GetVitalSignAggregateType<T>>;
    /**
     * Group by VitalSign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VitalSignGroupByArgs} args - Group by arguments.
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
    groupBy<T extends VitalSignGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VitalSignGroupByArgs['orderBy'];
    } : {
        orderBy?: VitalSignGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VitalSignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVitalSignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the VitalSign model
     */
    readonly fields: VitalSignFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for VitalSign.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__VitalSignClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the VitalSign model
 */
export interface VitalSignFieldRefs {
    readonly id: Prisma.FieldRef<"VitalSign", 'String'>;
    readonly tenantId: Prisma.FieldRef<"VitalSign", 'String'>;
    readonly encounterId: Prisma.FieldRef<"VitalSign", 'String'>;
    readonly patientId: Prisma.FieldRef<"VitalSign", 'String'>;
    readonly temperature: Prisma.FieldRef<"VitalSign", 'Decimal'>;
    readonly pulse: Prisma.FieldRef<"VitalSign", 'Int'>;
    readonly respiration: Prisma.FieldRef<"VitalSign", 'Int'>;
    readonly systolic: Prisma.FieldRef<"VitalSign", 'Int'>;
    readonly diastolic: Prisma.FieldRef<"VitalSign", 'Int'>;
    readonly spo2: Prisma.FieldRef<"VitalSign", 'Int'>;
    readonly weightKg: Prisma.FieldRef<"VitalSign", 'Decimal'>;
    readonly heightCm: Prisma.FieldRef<"VitalSign", 'Decimal'>;
    readonly bmi: Prisma.FieldRef<"VitalSign", 'Decimal'>;
    readonly recordedAt: Prisma.FieldRef<"VitalSign", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"VitalSign", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"VitalSign", 'DateTime'>;
}
/**
 * VitalSign findUnique
 */
export type VitalSignFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter, which VitalSign to fetch.
     */
    where: Prisma.VitalSignWhereUniqueInput;
};
/**
 * VitalSign findUniqueOrThrow
 */
export type VitalSignFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter, which VitalSign to fetch.
     */
    where: Prisma.VitalSignWhereUniqueInput;
};
/**
 * VitalSign findFirst
 */
export type VitalSignFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter, which VitalSign to fetch.
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VitalSigns to fetch.
     */
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VitalSigns.
     */
    cursor?: Prisma.VitalSignWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VitalSigns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VitalSigns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VitalSigns.
     */
    distinct?: Prisma.VitalSignScalarFieldEnum | Prisma.VitalSignScalarFieldEnum[];
};
/**
 * VitalSign findFirstOrThrow
 */
export type VitalSignFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter, which VitalSign to fetch.
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VitalSigns to fetch.
     */
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VitalSigns.
     */
    cursor?: Prisma.VitalSignWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VitalSigns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VitalSigns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VitalSigns.
     */
    distinct?: Prisma.VitalSignScalarFieldEnum | Prisma.VitalSignScalarFieldEnum[];
};
/**
 * VitalSign findMany
 */
export type VitalSignFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter, which VitalSigns to fetch.
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VitalSigns to fetch.
     */
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing VitalSigns.
     */
    cursor?: Prisma.VitalSignWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VitalSigns from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VitalSigns.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VitalSigns.
     */
    distinct?: Prisma.VitalSignScalarFieldEnum | Prisma.VitalSignScalarFieldEnum[];
};
/**
 * VitalSign create
 */
export type VitalSignCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * The data needed to create a VitalSign.
     */
    data: Prisma.XOR<Prisma.VitalSignCreateInput, Prisma.VitalSignUncheckedCreateInput>;
};
/**
 * VitalSign createMany
 */
export type VitalSignCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many VitalSigns.
     */
    data: Prisma.VitalSignCreateManyInput | Prisma.VitalSignCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * VitalSign update
 */
export type VitalSignUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * The data needed to update a VitalSign.
     */
    data: Prisma.XOR<Prisma.VitalSignUpdateInput, Prisma.VitalSignUncheckedUpdateInput>;
    /**
     * Choose, which VitalSign to update.
     */
    where: Prisma.VitalSignWhereUniqueInput;
};
/**
 * VitalSign updateMany
 */
export type VitalSignUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update VitalSigns.
     */
    data: Prisma.XOR<Prisma.VitalSignUpdateManyMutationInput, Prisma.VitalSignUncheckedUpdateManyInput>;
    /**
     * Filter which VitalSigns to update
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * Limit how many VitalSigns to update.
     */
    limit?: number;
};
/**
 * VitalSign upsert
 */
export type VitalSignUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * The filter to search for the VitalSign to update in case it exists.
     */
    where: Prisma.VitalSignWhereUniqueInput;
    /**
     * In case the VitalSign found by the `where` argument doesn't exist, create a new VitalSign with this data.
     */
    create: Prisma.XOR<Prisma.VitalSignCreateInput, Prisma.VitalSignUncheckedCreateInput>;
    /**
     * In case the VitalSign was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.VitalSignUpdateInput, Prisma.VitalSignUncheckedUpdateInput>;
};
/**
 * VitalSign delete
 */
export type VitalSignDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
    /**
     * Filter which VitalSign to delete.
     */
    where: Prisma.VitalSignWhereUniqueInput;
};
/**
 * VitalSign deleteMany
 */
export type VitalSignDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VitalSigns to delete
     */
    where?: Prisma.VitalSignWhereInput;
    /**
     * Limit how many VitalSigns to delete.
     */
    limit?: number;
};
/**
 * VitalSign without action
 */
export type VitalSignDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VitalSign
     */
    select?: Prisma.VitalSignSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VitalSign
     */
    omit?: Prisma.VitalSignOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VitalSignInclude<ExtArgs> | null;
};
//# sourceMappingURL=VitalSign.d.ts.map