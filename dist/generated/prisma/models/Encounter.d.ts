import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Encounter
 *
 */
export type EncounterModel = runtime.Types.Result.DefaultSelection<Prisma.$EncounterPayload>;
export type AggregateEncounter = {
    _count: EncounterCountAggregateOutputType | null;
    _min: EncounterMinAggregateOutputType | null;
    _max: EncounterMaxAggregateOutputType | null;
};
export type EncounterMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    appointmentId: string | null;
    locationId: string | null;
    departmentId: string | null;
    clinicianId: string | null;
    type: $Enums.EncounterType | null;
    status: $Enums.EncounterStatus | null;
    chiefComplaint: string | null;
    history: string | null;
    examinationNotes: string | null;
    assessment: string | null;
    plan: string | null;
    followUpDate: Date | null;
    startedAt: Date | null;
    endedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type EncounterMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    appointmentId: string | null;
    locationId: string | null;
    departmentId: string | null;
    clinicianId: string | null;
    type: $Enums.EncounterType | null;
    status: $Enums.EncounterStatus | null;
    chiefComplaint: string | null;
    history: string | null;
    examinationNotes: string | null;
    assessment: string | null;
    plan: string | null;
    followUpDate: Date | null;
    startedAt: Date | null;
    endedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type EncounterCountAggregateOutputType = {
    id: number;
    tenantId: number;
    patientId: number;
    appointmentId: number;
    locationId: number;
    departmentId: number;
    clinicianId: number;
    type: number;
    status: number;
    chiefComplaint: number;
    history: number;
    examinationNotes: number;
    assessment: number;
    plan: number;
    followUpDate: number;
    startedAt: number;
    endedAt: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type EncounterMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    appointmentId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    type?: true;
    status?: true;
    chiefComplaint?: true;
    history?: true;
    examinationNotes?: true;
    assessment?: true;
    plan?: true;
    followUpDate?: true;
    startedAt?: true;
    endedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type EncounterMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    appointmentId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    type?: true;
    status?: true;
    chiefComplaint?: true;
    history?: true;
    examinationNotes?: true;
    assessment?: true;
    plan?: true;
    followUpDate?: true;
    startedAt?: true;
    endedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type EncounterCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    appointmentId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    type?: true;
    status?: true;
    chiefComplaint?: true;
    history?: true;
    examinationNotes?: true;
    assessment?: true;
    plan?: true;
    followUpDate?: true;
    startedAt?: true;
    endedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type EncounterAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Encounter to aggregate.
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Encounters to fetch.
     */
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.EncounterWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Encounters from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Encounters.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Encounters
    **/
    _count?: true | EncounterCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EncounterMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EncounterMaxAggregateInputType;
};
export type GetEncounterAggregateType<T extends EncounterAggregateArgs> = {
    [P in keyof T & keyof AggregateEncounter]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEncounter[P]> : Prisma.GetScalarType<T[P], AggregateEncounter[P]>;
};
export type EncounterGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
    orderBy?: Prisma.EncounterOrderByWithAggregationInput | Prisma.EncounterOrderByWithAggregationInput[];
    by: Prisma.EncounterScalarFieldEnum[] | Prisma.EncounterScalarFieldEnum;
    having?: Prisma.EncounterScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EncounterCountAggregateInputType | true;
    _min?: EncounterMinAggregateInputType;
    _max?: EncounterMaxAggregateInputType;
};
export type EncounterGroupByOutputType = {
    id: string;
    tenantId: string;
    patientId: string;
    appointmentId: string | null;
    locationId: string;
    departmentId: string | null;
    clinicianId: string | null;
    type: $Enums.EncounterType;
    status: $Enums.EncounterStatus;
    chiefComplaint: string | null;
    history: string | null;
    examinationNotes: string | null;
    assessment: string | null;
    plan: string | null;
    followUpDate: Date | null;
    startedAt: Date;
    endedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: EncounterCountAggregateOutputType | null;
    _min: EncounterMinAggregateOutputType | null;
    _max: EncounterMaxAggregateOutputType | null;
};
export type GetEncounterGroupByPayload<T extends EncounterGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EncounterGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EncounterGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EncounterGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EncounterGroupByOutputType[P]>;
}>>;
export type EncounterWhereInput = {
    AND?: Prisma.EncounterWhereInput | Prisma.EncounterWhereInput[];
    OR?: Prisma.EncounterWhereInput[];
    NOT?: Prisma.EncounterWhereInput | Prisma.EncounterWhereInput[];
    id?: Prisma.StringFilter<"Encounter"> | string;
    tenantId?: Prisma.StringFilter<"Encounter"> | string;
    patientId?: Prisma.StringFilter<"Encounter"> | string;
    appointmentId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    locationId?: Prisma.StringFilter<"Encounter"> | string;
    departmentId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    type?: Prisma.EnumEncounterTypeFilter<"Encounter"> | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFilter<"Encounter"> | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    history?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    examinationNotes?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    assessment?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    plan?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    followUpDate?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    startedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    appointment?: Prisma.XOR<Prisma.AppointmentNullableScalarRelationFilter, Prisma.AppointmentWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    clinician?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    prescriptions?: Prisma.PrescriptionListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    admission?: Prisma.XOR<Prisma.AdmissionNullableScalarRelationFilter, Prisma.AdmissionWhereInput> | null;
};
export type EncounterOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    clinicianId?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    chiefComplaint?: Prisma.SortOrderInput | Prisma.SortOrder;
    history?: Prisma.SortOrderInput | Prisma.SortOrder;
    examinationNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    assessment?: Prisma.SortOrderInput | Prisma.SortOrder;
    plan?: Prisma.SortOrderInput | Prisma.SortOrder;
    followUpDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    appointment?: Prisma.AppointmentOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    department?: Prisma.DepartmentOrderByWithRelationInput;
    clinician?: Prisma.UserOrderByWithRelationInput;
    vitalSigns?: Prisma.VitalSignOrderByRelationAggregateInput;
    diagnoses?: Prisma.DiagnosesOrderByRelationAggregateInput;
    prescriptions?: Prisma.PrescriptionOrderByRelationAggregateInput;
    labOrders?: Prisma.LabOrderOrderByRelationAggregateInput;
    radiologyOrders?: Prisma.RadiologyOrderOrderByRelationAggregateInput;
    admission?: Prisma.AdmissionOrderByWithRelationInput;
    _relevance?: Prisma.EncounterOrderByRelevanceInput;
};
export type EncounterWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    appointmentId?: string;
    AND?: Prisma.EncounterWhereInput | Prisma.EncounterWhereInput[];
    OR?: Prisma.EncounterWhereInput[];
    NOT?: Prisma.EncounterWhereInput | Prisma.EncounterWhereInput[];
    tenantId?: Prisma.StringFilter<"Encounter"> | string;
    patientId?: Prisma.StringFilter<"Encounter"> | string;
    locationId?: Prisma.StringFilter<"Encounter"> | string;
    departmentId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    type?: Prisma.EnumEncounterTypeFilter<"Encounter"> | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFilter<"Encounter"> | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    history?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    examinationNotes?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    assessment?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    plan?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    followUpDate?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    startedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    appointment?: Prisma.XOR<Prisma.AppointmentNullableScalarRelationFilter, Prisma.AppointmentWhereInput> | null;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    clinician?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    prescriptions?: Prisma.PrescriptionListRelationFilter;
    labOrders?: Prisma.LabOrderListRelationFilter;
    radiologyOrders?: Prisma.RadiologyOrderListRelationFilter;
    admission?: Prisma.XOR<Prisma.AdmissionNullableScalarRelationFilter, Prisma.AdmissionWhereInput> | null;
}, "id" | "appointmentId">;
export type EncounterOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    clinicianId?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    chiefComplaint?: Prisma.SortOrderInput | Prisma.SortOrder;
    history?: Prisma.SortOrderInput | Prisma.SortOrder;
    examinationNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    assessment?: Prisma.SortOrderInput | Prisma.SortOrder;
    plan?: Prisma.SortOrderInput | Prisma.SortOrder;
    followUpDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.EncounterCountOrderByAggregateInput;
    _max?: Prisma.EncounterMaxOrderByAggregateInput;
    _min?: Prisma.EncounterMinOrderByAggregateInput;
};
export type EncounterScalarWhereWithAggregatesInput = {
    AND?: Prisma.EncounterScalarWhereWithAggregatesInput | Prisma.EncounterScalarWhereWithAggregatesInput[];
    OR?: Prisma.EncounterScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EncounterScalarWhereWithAggregatesInput | Prisma.EncounterScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Encounter"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Encounter"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Encounter"> | string;
    appointmentId?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    locationId?: Prisma.StringWithAggregatesFilter<"Encounter"> | string;
    departmentId?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    clinicianId?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    type?: Prisma.EnumEncounterTypeWithAggregatesFilter<"Encounter"> | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusWithAggregatesFilter<"Encounter"> | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    history?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    examinationNotes?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    assessment?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    plan?: Prisma.StringNullableWithAggregatesFilter<"Encounter"> | string | null;
    followUpDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Encounter"> | Date | string | null;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"Encounter"> | Date | string;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Encounter"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Encounter"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Encounter"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Encounter"> | Date | string | null;
};
export type EncounterCreateInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateManyInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterListRelationFilter = {
    every?: Prisma.EncounterWhereInput;
    some?: Prisma.EncounterWhereInput;
    none?: Prisma.EncounterWhereInput;
};
export type EncounterOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EncounterScalarRelationFilter = {
    is?: Prisma.EncounterWhereInput;
    isNot?: Prisma.EncounterWhereInput;
};
export type EncounterNullableScalarRelationFilter = {
    is?: Prisma.EncounterWhereInput | null;
    isNot?: Prisma.EncounterWhereInput | null;
};
export type EncounterOrderByRelevanceInput = {
    fields: Prisma.EncounterOrderByRelevanceFieldEnum | Prisma.EncounterOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type EncounterCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    chiefComplaint?: Prisma.SortOrder;
    history?: Prisma.SortOrder;
    examinationNotes?: Prisma.SortOrder;
    assessment?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    followUpDate?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type EncounterMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    chiefComplaint?: Prisma.SortOrder;
    history?: Prisma.SortOrder;
    examinationNotes?: Prisma.SortOrder;
    assessment?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    followUpDate?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type EncounterMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    chiefComplaint?: Prisma.SortOrder;
    history?: Prisma.SortOrder;
    examinationNotes?: Prisma.SortOrder;
    assessment?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    followUpDate?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type EncounterCreateNestedManyWithoutClinicianInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput> | Prisma.EncounterCreateWithoutClinicianInput[] | Prisma.EncounterUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutClinicianInput | Prisma.EncounterCreateOrConnectWithoutClinicianInput[];
    createMany?: Prisma.EncounterCreateManyClinicianInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUncheckedCreateNestedManyWithoutClinicianInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput> | Prisma.EncounterCreateWithoutClinicianInput[] | Prisma.EncounterUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutClinicianInput | Prisma.EncounterCreateOrConnectWithoutClinicianInput[];
    createMany?: Prisma.EncounterCreateManyClinicianInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUpdateManyWithoutClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput> | Prisma.EncounterCreateWithoutClinicianInput[] | Prisma.EncounterUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutClinicianInput | Prisma.EncounterCreateOrConnectWithoutClinicianInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutClinicianInput | Prisma.EncounterUpsertWithWhereUniqueWithoutClinicianInput[];
    createMany?: Prisma.EncounterCreateManyClinicianInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutClinicianInput | Prisma.EncounterUpdateWithWhereUniqueWithoutClinicianInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutClinicianInput | Prisma.EncounterUpdateManyWithWhereWithoutClinicianInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterUncheckedUpdateManyWithoutClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput> | Prisma.EncounterCreateWithoutClinicianInput[] | Prisma.EncounterUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutClinicianInput | Prisma.EncounterCreateOrConnectWithoutClinicianInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutClinicianInput | Prisma.EncounterUpsertWithWhereUniqueWithoutClinicianInput[];
    createMany?: Prisma.EncounterCreateManyClinicianInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutClinicianInput | Prisma.EncounterUpdateWithWhereUniqueWithoutClinicianInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutClinicianInput | Prisma.EncounterUpdateManyWithWhereWithoutClinicianInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterCreateNestedOneWithoutAdmissionInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAdmissionInput, Prisma.EncounterUncheckedCreateWithoutAdmissionInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAdmissionInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutAdmissionNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAdmissionInput, Prisma.EncounterUncheckedCreateWithoutAdmissionInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAdmissionInput;
    upsert?: Prisma.EncounterUpsertWithoutAdmissionInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutAdmissionInput, Prisma.EncounterUpdateWithoutAdmissionInput>, Prisma.EncounterUncheckedUpdateWithoutAdmissionInput>;
};
export type EncounterCreateNestedOneWithoutAppointmentInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAppointmentInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUncheckedCreateNestedOneWithoutAppointmentInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAppointmentInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneWithoutAppointmentNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAppointmentInput;
    upsert?: Prisma.EncounterUpsertWithoutAppointmentInput;
    disconnect?: Prisma.EncounterWhereInput | boolean;
    delete?: Prisma.EncounterWhereInput | boolean;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutAppointmentInput, Prisma.EncounterUpdateWithoutAppointmentInput>, Prisma.EncounterUncheckedUpdateWithoutAppointmentInput>;
};
export type EncounterUncheckedUpdateOneWithoutAppointmentNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutAppointmentInput;
    upsert?: Prisma.EncounterUpsertWithoutAppointmentInput;
    disconnect?: Prisma.EncounterWhereInput | boolean;
    delete?: Prisma.EncounterWhereInput | boolean;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutAppointmentInput, Prisma.EncounterUpdateWithoutAppointmentInput>, Prisma.EncounterUncheckedUpdateWithoutAppointmentInput>;
};
export type EncounterCreateNestedOneWithoutDiagnosesInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDiagnosesInput, Prisma.EncounterUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDiagnosesInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutDiagnosesNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDiagnosesInput, Prisma.EncounterUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDiagnosesInput;
    upsert?: Prisma.EncounterUpsertWithoutDiagnosesInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutDiagnosesInput, Prisma.EncounterUpdateWithoutDiagnosesInput>, Prisma.EncounterUncheckedUpdateWithoutDiagnosesInput>;
};
export type EnumEncounterTypeFieldUpdateOperationsInput = {
    set?: $Enums.EncounterType;
};
export type EnumEncounterStatusFieldUpdateOperationsInput = {
    set?: $Enums.EncounterStatus;
};
export type EncounterCreateNestedOneWithoutPrescriptionsInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPrescriptionsInput, Prisma.EncounterUncheckedCreateWithoutPrescriptionsInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPrescriptionsInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutPrescriptionsNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPrescriptionsInput, Prisma.EncounterUncheckedCreateWithoutPrescriptionsInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPrescriptionsInput;
    upsert?: Prisma.EncounterUpsertWithoutPrescriptionsInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutPrescriptionsInput, Prisma.EncounterUpdateWithoutPrescriptionsInput>, Prisma.EncounterUncheckedUpdateWithoutPrescriptionsInput>;
};
export type EncounterCreateNestedOneWithoutVitalSignsInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutVitalSignsInput, Prisma.EncounterUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutVitalSignsInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutVitalSignsNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutVitalSignsInput, Prisma.EncounterUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutVitalSignsInput;
    upsert?: Prisma.EncounterUpsertWithoutVitalSignsInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutVitalSignsInput, Prisma.EncounterUpdateWithoutVitalSignsInput>, Prisma.EncounterUncheckedUpdateWithoutVitalSignsInput>;
};
export type EncounterCreateNestedOneWithoutLabOrdersInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLabOrdersInput, Prisma.EncounterUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLabOrdersInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutLabOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLabOrdersInput, Prisma.EncounterUncheckedCreateWithoutLabOrdersInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLabOrdersInput;
    upsert?: Prisma.EncounterUpsertWithoutLabOrdersInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutLabOrdersInput, Prisma.EncounterUpdateWithoutLabOrdersInput>, Prisma.EncounterUncheckedUpdateWithoutLabOrdersInput>;
};
export type EncounterCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput> | Prisma.EncounterCreateWithoutDepartmentInput[] | Prisma.EncounterUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDepartmentInput | Prisma.EncounterCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.EncounterCreateManyDepartmentInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput> | Prisma.EncounterCreateWithoutDepartmentInput[] | Prisma.EncounterUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDepartmentInput | Prisma.EncounterCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.EncounterCreateManyDepartmentInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput> | Prisma.EncounterCreateWithoutDepartmentInput[] | Prisma.EncounterUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDepartmentInput | Prisma.EncounterCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.EncounterUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.EncounterCreateManyDepartmentInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.EncounterUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutDepartmentInput | Prisma.EncounterUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput> | Prisma.EncounterCreateWithoutDepartmentInput[] | Prisma.EncounterUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutDepartmentInput | Prisma.EncounterCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.EncounterUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.EncounterCreateManyDepartmentInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.EncounterUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutDepartmentInput | Prisma.EncounterUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput> | Prisma.EncounterCreateWithoutLocationInput[] | Prisma.EncounterUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLocationInput | Prisma.EncounterCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.EncounterCreateManyLocationInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput> | Prisma.EncounterCreateWithoutLocationInput[] | Prisma.EncounterUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLocationInput | Prisma.EncounterCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.EncounterCreateManyLocationInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput> | Prisma.EncounterCreateWithoutLocationInput[] | Prisma.EncounterUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLocationInput | Prisma.EncounterCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutLocationInput | Prisma.EncounterUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.EncounterCreateManyLocationInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutLocationInput | Prisma.EncounterUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutLocationInput | Prisma.EncounterUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput> | Prisma.EncounterCreateWithoutLocationInput[] | Prisma.EncounterUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutLocationInput | Prisma.EncounterCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutLocationInput | Prisma.EncounterUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.EncounterCreateManyLocationInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutLocationInput | Prisma.EncounterUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutLocationInput | Prisma.EncounterUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput> | Prisma.EncounterCreateWithoutPatientInput[] | Prisma.EncounterUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPatientInput | Prisma.EncounterCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.EncounterCreateManyPatientInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput> | Prisma.EncounterCreateWithoutPatientInput[] | Prisma.EncounterUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPatientInput | Prisma.EncounterCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.EncounterCreateManyPatientInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput> | Prisma.EncounterCreateWithoutPatientInput[] | Prisma.EncounterUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPatientInput | Prisma.EncounterCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutPatientInput | Prisma.EncounterUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.EncounterCreateManyPatientInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutPatientInput | Prisma.EncounterUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutPatientInput | Prisma.EncounterUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput> | Prisma.EncounterCreateWithoutPatientInput[] | Prisma.EncounterUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutPatientInput | Prisma.EncounterCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutPatientInput | Prisma.EncounterUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.EncounterCreateManyPatientInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutPatientInput | Prisma.EncounterUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutPatientInput | Prisma.EncounterUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterCreateNestedOneWithoutRadiologyOrdersInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutRadiologyOrdersInput;
    connect?: Prisma.EncounterWhereUniqueInput;
};
export type EncounterUpdateOneRequiredWithoutRadiologyOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedCreateWithoutRadiologyOrdersInput>;
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutRadiologyOrdersInput;
    upsert?: Prisma.EncounterUpsertWithoutRadiologyOrdersInput;
    connect?: Prisma.EncounterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EncounterUpdateToOneWithWhereWithoutRadiologyOrdersInput, Prisma.EncounterUpdateWithoutRadiologyOrdersInput>, Prisma.EncounterUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type EncounterCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput> | Prisma.EncounterCreateWithoutTenantInput[] | Prisma.EncounterUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutTenantInput | Prisma.EncounterCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.EncounterCreateManyTenantInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput> | Prisma.EncounterCreateWithoutTenantInput[] | Prisma.EncounterUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutTenantInput | Prisma.EncounterCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.EncounterCreateManyTenantInputEnvelope;
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
};
export type EncounterUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput> | Prisma.EncounterCreateWithoutTenantInput[] | Prisma.EncounterUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutTenantInput | Prisma.EncounterCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutTenantInput | Prisma.EncounterUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.EncounterCreateManyTenantInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutTenantInput | Prisma.EncounterUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutTenantInput | Prisma.EncounterUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput> | Prisma.EncounterCreateWithoutTenantInput[] | Prisma.EncounterUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.EncounterCreateOrConnectWithoutTenantInput | Prisma.EncounterCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.EncounterUpsertWithWhereUniqueWithoutTenantInput | Prisma.EncounterUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.EncounterCreateManyTenantInputEnvelope;
    set?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    disconnect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    delete?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    connect?: Prisma.EncounterWhereUniqueInput | Prisma.EncounterWhereUniqueInput[];
    update?: Prisma.EncounterUpdateWithWhereUniqueWithoutTenantInput | Prisma.EncounterUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.EncounterUpdateManyWithWhereWithoutTenantInput | Prisma.EncounterUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
};
export type EncounterCreateWithoutClinicianInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutClinicianInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutClinicianInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput>;
};
export type EncounterCreateManyClinicianInputEnvelope = {
    data: Prisma.EncounterCreateManyClinicianInput | Prisma.EncounterCreateManyClinicianInput[];
    skipDuplicates?: boolean;
};
export type EncounterUpsertWithWhereUniqueWithoutClinicianInput = {
    where: Prisma.EncounterWhereUniqueInput;
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutClinicianInput, Prisma.EncounterUncheckedUpdateWithoutClinicianInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutClinicianInput, Prisma.EncounterUncheckedCreateWithoutClinicianInput>;
};
export type EncounterUpdateWithWhereUniqueWithoutClinicianInput = {
    where: Prisma.EncounterWhereUniqueInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutClinicianInput, Prisma.EncounterUncheckedUpdateWithoutClinicianInput>;
};
export type EncounterUpdateManyWithWhereWithoutClinicianInput = {
    where: Prisma.EncounterScalarWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyWithoutClinicianInput>;
};
export type EncounterScalarWhereInput = {
    AND?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
    OR?: Prisma.EncounterScalarWhereInput[];
    NOT?: Prisma.EncounterScalarWhereInput | Prisma.EncounterScalarWhereInput[];
    id?: Prisma.StringFilter<"Encounter"> | string;
    tenantId?: Prisma.StringFilter<"Encounter"> | string;
    patientId?: Prisma.StringFilter<"Encounter"> | string;
    appointmentId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    locationId?: Prisma.StringFilter<"Encounter"> | string;
    departmentId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    type?: Prisma.EnumEncounterTypeFilter<"Encounter"> | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFilter<"Encounter"> | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    history?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    examinationNotes?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    assessment?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    plan?: Prisma.StringNullableFilter<"Encounter"> | string | null;
    followUpDate?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    startedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Encounter"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Encounter"> | Date | string | null;
};
export type EncounterCreateWithoutAdmissionInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutAdmissionInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutAdmissionInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutAdmissionInput, Prisma.EncounterUncheckedCreateWithoutAdmissionInput>;
};
export type EncounterUpsertWithoutAdmissionInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutAdmissionInput, Prisma.EncounterUncheckedUpdateWithoutAdmissionInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutAdmissionInput, Prisma.EncounterUncheckedCreateWithoutAdmissionInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutAdmissionInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutAdmissionInput, Prisma.EncounterUncheckedUpdateWithoutAdmissionInput>;
};
export type EncounterUpdateWithoutAdmissionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutAdmissionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutAppointmentInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutAppointmentInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutAppointmentInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
};
export type EncounterUpsertWithoutAppointmentInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutAppointmentInput, Prisma.EncounterUncheckedUpdateWithoutAppointmentInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutAppointmentInput, Prisma.EncounterUncheckedCreateWithoutAppointmentInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutAppointmentInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutAppointmentInput, Prisma.EncounterUncheckedUpdateWithoutAppointmentInput>;
};
export type EncounterUpdateWithoutAppointmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutAppointmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutDiagnosesInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutDiagnosesInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutDiagnosesInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutDiagnosesInput, Prisma.EncounterUncheckedCreateWithoutDiagnosesInput>;
};
export type EncounterUpsertWithoutDiagnosesInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutDiagnosesInput, Prisma.EncounterUncheckedUpdateWithoutDiagnosesInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutDiagnosesInput, Prisma.EncounterUncheckedCreateWithoutDiagnosesInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutDiagnosesInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutDiagnosesInput, Prisma.EncounterUncheckedUpdateWithoutDiagnosesInput>;
};
export type EncounterUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutPrescriptionsInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutPrescriptionsInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutPrescriptionsInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutPrescriptionsInput, Prisma.EncounterUncheckedCreateWithoutPrescriptionsInput>;
};
export type EncounterUpsertWithoutPrescriptionsInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutPrescriptionsInput, Prisma.EncounterUncheckedUpdateWithoutPrescriptionsInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutPrescriptionsInput, Prisma.EncounterUncheckedCreateWithoutPrescriptionsInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutPrescriptionsInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutPrescriptionsInput, Prisma.EncounterUncheckedUpdateWithoutPrescriptionsInput>;
};
export type EncounterUpdateWithoutPrescriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutPrescriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutVitalSignsInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutVitalSignsInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutVitalSignsInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutVitalSignsInput, Prisma.EncounterUncheckedCreateWithoutVitalSignsInput>;
};
export type EncounterUpsertWithoutVitalSignsInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutVitalSignsInput, Prisma.EncounterUncheckedUpdateWithoutVitalSignsInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutVitalSignsInput, Prisma.EncounterUncheckedCreateWithoutVitalSignsInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutVitalSignsInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutVitalSignsInput, Prisma.EncounterUncheckedUpdateWithoutVitalSignsInput>;
};
export type EncounterUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutLabOrdersInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutLabOrdersInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutLabOrdersInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutLabOrdersInput, Prisma.EncounterUncheckedCreateWithoutLabOrdersInput>;
};
export type EncounterUpsertWithoutLabOrdersInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutLabOrdersInput, Prisma.EncounterUncheckedUpdateWithoutLabOrdersInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutLabOrdersInput, Prisma.EncounterUncheckedCreateWithoutLabOrdersInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutLabOrdersInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutLabOrdersInput, Prisma.EncounterUncheckedUpdateWithoutLabOrdersInput>;
};
export type EncounterUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutLabOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutDepartmentInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutDepartmentInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutDepartmentInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput>;
};
export type EncounterCreateManyDepartmentInputEnvelope = {
    data: Prisma.EncounterCreateManyDepartmentInput | Prisma.EncounterCreateManyDepartmentInput[];
    skipDuplicates?: boolean;
};
export type EncounterUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.EncounterWhereUniqueInput;
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutDepartmentInput, Prisma.EncounterUncheckedUpdateWithoutDepartmentInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutDepartmentInput, Prisma.EncounterUncheckedCreateWithoutDepartmentInput>;
};
export type EncounterUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.EncounterWhereUniqueInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutDepartmentInput, Prisma.EncounterUncheckedUpdateWithoutDepartmentInput>;
};
export type EncounterUpdateManyWithWhereWithoutDepartmentInput = {
    where: Prisma.EncounterScalarWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyWithoutDepartmentInput>;
};
export type EncounterCreateWithoutLocationInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutLocationInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput>;
};
export type EncounterCreateManyLocationInputEnvelope = {
    data: Prisma.EncounterCreateManyLocationInput | Prisma.EncounterCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type EncounterUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.EncounterWhereUniqueInput;
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutLocationInput, Prisma.EncounterUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutLocationInput, Prisma.EncounterUncheckedCreateWithoutLocationInput>;
};
export type EncounterUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.EncounterWhereUniqueInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutLocationInput, Prisma.EncounterUncheckedUpdateWithoutLocationInput>;
};
export type EncounterUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.EncounterScalarWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyWithoutLocationInput>;
};
export type EncounterCreateWithoutPatientInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutPatientInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput>;
};
export type EncounterCreateManyPatientInputEnvelope = {
    data: Prisma.EncounterCreateManyPatientInput | Prisma.EncounterCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type EncounterUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.EncounterWhereUniqueInput;
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutPatientInput, Prisma.EncounterUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutPatientInput, Prisma.EncounterUncheckedCreateWithoutPatientInput>;
};
export type EncounterUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.EncounterWhereUniqueInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutPatientInput, Prisma.EncounterUncheckedUpdateWithoutPatientInput>;
};
export type EncounterUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.EncounterScalarWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyWithoutPatientInput>;
};
export type EncounterCreateWithoutRadiologyOrdersInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutEncountersInput;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutRadiologyOrdersInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutRadiologyOrdersInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedCreateWithoutRadiologyOrdersInput>;
};
export type EncounterUpsertWithoutRadiologyOrdersInput = {
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedUpdateWithoutRadiologyOrdersInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedCreateWithoutRadiologyOrdersInput>;
    where?: Prisma.EncounterWhereInput;
};
export type EncounterUpdateToOneWithWhereWithoutRadiologyOrdersInput = {
    where?: Prisma.EncounterWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutRadiologyOrdersInput, Prisma.EncounterUncheckedUpdateWithoutRadiologyOrdersInput>;
};
export type EncounterUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutRadiologyOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterCreateWithoutTenantInput = {
    id?: string;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patient: Prisma.PatientCreateNestedOneWithoutEncountersInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutEncounterInput;
    location: Prisma.LocationCreateNestedOneWithoutEncountersInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutEncountersInput;
    clinician?: Prisma.UserCreateNestedOneWithoutEncountersAsClinicianInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionCreateNestedOneWithoutEncounterInput;
};
export type EncounterUncheckedCreateWithoutTenantInput = {
    id?: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutEncounterInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutEncounterInput;
    prescriptions?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutEncounterInput;
    labOrders?: Prisma.LabOrderUncheckedCreateNestedManyWithoutEncounterInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutEncounterInput;
    admission?: Prisma.AdmissionUncheckedCreateNestedOneWithoutEncounterInput;
};
export type EncounterCreateOrConnectWithoutTenantInput = {
    where: Prisma.EncounterWhereUniqueInput;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput>;
};
export type EncounterCreateManyTenantInputEnvelope = {
    data: Prisma.EncounterCreateManyTenantInput | Prisma.EncounterCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type EncounterUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.EncounterWhereUniqueInput;
    update: Prisma.XOR<Prisma.EncounterUpdateWithoutTenantInput, Prisma.EncounterUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.EncounterCreateWithoutTenantInput, Prisma.EncounterUncheckedCreateWithoutTenantInput>;
};
export type EncounterUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.EncounterWhereUniqueInput;
    data: Prisma.XOR<Prisma.EncounterUpdateWithoutTenantInput, Prisma.EncounterUncheckedUpdateWithoutTenantInput>;
};
export type EncounterUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.EncounterScalarWhereInput;
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyWithoutTenantInput>;
};
export type EncounterCreateManyClinicianInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateManyWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterCreateManyDepartmentInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateManyWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    appointmentId?: string | null;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EncounterCreateManyTenantInput = {
    id?: string;
    patientId: string;
    appointmentId?: string | null;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    type?: $Enums.EncounterType;
    status?: $Enums.EncounterStatus;
    chiefComplaint?: string | null;
    history?: string | null;
    examinationNotes?: string | null;
    assessment?: string | null;
    plan?: string | null;
    followUpDate?: Date | string | null;
    startedAt?: Date | string;
    endedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type EncounterUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientUpdateOneRequiredWithoutEncountersNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutEncounterNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutEncountersNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutEncountersNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutEncountersAsClinicianNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutEncounterNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutEncounterNestedInput;
    prescriptions?: Prisma.PrescriptionUncheckedUpdateManyWithoutEncounterNestedInput;
    labOrders?: Prisma.LabOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    radiologyOrders?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutEncounterNestedInput;
    admission?: Prisma.AdmissionUncheckedUpdateOneWithoutEncounterNestedInput;
};
export type EncounterUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumEncounterTypeFieldUpdateOperationsInput | $Enums.EncounterType;
    status?: Prisma.EnumEncounterStatusFieldUpdateOperationsInput | $Enums.EncounterStatus;
    chiefComplaint?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    history?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    examinationNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    assessment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plan?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    followUpDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type EncounterCountOutputType
 */
export type EncounterCountOutputType = {
    vitalSigns: number;
    diagnoses: number;
    prescriptions: number;
    labOrders: number;
    radiologyOrders: number;
};
export type EncounterCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vitalSigns?: boolean | EncounterCountOutputTypeCountVitalSignsArgs;
    diagnoses?: boolean | EncounterCountOutputTypeCountDiagnosesArgs;
    prescriptions?: boolean | EncounterCountOutputTypeCountPrescriptionsArgs;
    labOrders?: boolean | EncounterCountOutputTypeCountLabOrdersArgs;
    radiologyOrders?: boolean | EncounterCountOutputTypeCountRadiologyOrdersArgs;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EncounterCountOutputType
     */
    select?: Prisma.EncounterCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeCountVitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VitalSignWhereInput;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeCountDiagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosesWhereInput;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeCountPrescriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionWhereInput;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeCountLabOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderWhereInput;
};
/**
 * EncounterCountOutputType without action
 */
export type EncounterCountOutputTypeCountRadiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderWhereInput;
};
export type EncounterSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    clinicianId?: boolean;
    type?: boolean;
    status?: boolean;
    chiefComplaint?: boolean;
    history?: boolean;
    examinationNotes?: boolean;
    assessment?: boolean;
    plan?: boolean;
    followUpDate?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.Encounter$appointmentArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.Encounter$departmentArgs<ExtArgs>;
    clinician?: boolean | Prisma.Encounter$clinicianArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Encounter$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Encounter$diagnosesArgs<ExtArgs>;
    prescriptions?: boolean | Prisma.Encounter$prescriptionsArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Encounter$labOrdersArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Encounter$radiologyOrdersArgs<ExtArgs>;
    admission?: boolean | Prisma.Encounter$admissionArgs<ExtArgs>;
    _count?: boolean | Prisma.EncounterCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["encounter"]>;
export type EncounterSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    clinicianId?: boolean;
    type?: boolean;
    status?: boolean;
    chiefComplaint?: boolean;
    history?: boolean;
    examinationNotes?: boolean;
    assessment?: boolean;
    plan?: boolean;
    followUpDate?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type EncounterOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "patientId" | "appointmentId" | "locationId" | "departmentId" | "clinicianId" | "type" | "status" | "chiefComplaint" | "history" | "examinationNotes" | "assessment" | "plan" | "followUpDate" | "startedAt" | "endedAt" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["encounter"]>;
export type EncounterInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.Encounter$appointmentArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.Encounter$departmentArgs<ExtArgs>;
    clinician?: boolean | Prisma.Encounter$clinicianArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Encounter$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Encounter$diagnosesArgs<ExtArgs>;
    prescriptions?: boolean | Prisma.Encounter$prescriptionsArgs<ExtArgs>;
    labOrders?: boolean | Prisma.Encounter$labOrdersArgs<ExtArgs>;
    radiologyOrders?: boolean | Prisma.Encounter$radiologyOrdersArgs<ExtArgs>;
    admission?: boolean | Prisma.Encounter$admissionArgs<ExtArgs>;
    _count?: boolean | Prisma.EncounterCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $EncounterPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Encounter";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        patient: Prisma.$PatientPayload<ExtArgs>;
        appointment: Prisma.$AppointmentPayload<ExtArgs> | null;
        location: Prisma.$LocationPayload<ExtArgs>;
        department: Prisma.$DepartmentPayload<ExtArgs> | null;
        clinician: Prisma.$UserPayload<ExtArgs> | null;
        vitalSigns: Prisma.$VitalSignPayload<ExtArgs>[];
        diagnoses: Prisma.$DiagnosesPayload<ExtArgs>[];
        prescriptions: Prisma.$PrescriptionPayload<ExtArgs>[];
        labOrders: Prisma.$LabOrderPayload<ExtArgs>[];
        radiologyOrders: Prisma.$RadiologyOrderPayload<ExtArgs>[];
        admission: Prisma.$AdmissionPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        patientId: string;
        appointmentId: string | null;
        locationId: string;
        departmentId: string | null;
        clinicianId: string | null;
        type: $Enums.EncounterType;
        status: $Enums.EncounterStatus;
        chiefComplaint: string | null;
        history: string | null;
        examinationNotes: string | null;
        assessment: string | null;
        plan: string | null;
        followUpDate: Date | null;
        startedAt: Date;
        endedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["encounter"]>;
    composites: {};
};
export type EncounterGetPayload<S extends boolean | null | undefined | EncounterDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EncounterPayload, S>;
export type EncounterCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EncounterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EncounterCountAggregateInputType | true;
};
export interface EncounterDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Encounter'];
        meta: {
            name: 'Encounter';
        };
    };
    /**
     * Find zero or one Encounter that matches the filter.
     * @param {EncounterFindUniqueArgs} args - Arguments to find a Encounter
     * @example
     * // Get one Encounter
     * const encounter = await prisma.encounter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EncounterFindUniqueArgs>(args: Prisma.SelectSubset<T, EncounterFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Encounter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EncounterFindUniqueOrThrowArgs} args - Arguments to find a Encounter
     * @example
     * // Get one Encounter
     * const encounter = await prisma.encounter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EncounterFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EncounterFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Encounter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterFindFirstArgs} args - Arguments to find a Encounter
     * @example
     * // Get one Encounter
     * const encounter = await prisma.encounter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EncounterFindFirstArgs>(args?: Prisma.SelectSubset<T, EncounterFindFirstArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Encounter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterFindFirstOrThrowArgs} args - Arguments to find a Encounter
     * @example
     * // Get one Encounter
     * const encounter = await prisma.encounter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EncounterFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EncounterFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Encounters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Encounters
     * const encounters = await prisma.encounter.findMany()
     *
     * // Get first 10 Encounters
     * const encounters = await prisma.encounter.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const encounterWithIdOnly = await prisma.encounter.findMany({ select: { id: true } })
     *
     */
    findMany<T extends EncounterFindManyArgs>(args?: Prisma.SelectSubset<T, EncounterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Encounter.
     * @param {EncounterCreateArgs} args - Arguments to create a Encounter.
     * @example
     * // Create one Encounter
     * const Encounter = await prisma.encounter.create({
     *   data: {
     *     // ... data to create a Encounter
     *   }
     * })
     *
     */
    create<T extends EncounterCreateArgs>(args: Prisma.SelectSubset<T, EncounterCreateArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Encounters.
     * @param {EncounterCreateManyArgs} args - Arguments to create many Encounters.
     * @example
     * // Create many Encounters
     * const encounter = await prisma.encounter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends EncounterCreateManyArgs>(args?: Prisma.SelectSubset<T, EncounterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Encounter.
     * @param {EncounterDeleteArgs} args - Arguments to delete one Encounter.
     * @example
     * // Delete one Encounter
     * const Encounter = await prisma.encounter.delete({
     *   where: {
     *     // ... filter to delete one Encounter
     *   }
     * })
     *
     */
    delete<T extends EncounterDeleteArgs>(args: Prisma.SelectSubset<T, EncounterDeleteArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Encounter.
     * @param {EncounterUpdateArgs} args - Arguments to update one Encounter.
     * @example
     * // Update one Encounter
     * const encounter = await prisma.encounter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends EncounterUpdateArgs>(args: Prisma.SelectSubset<T, EncounterUpdateArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Encounters.
     * @param {EncounterDeleteManyArgs} args - Arguments to filter Encounters to delete.
     * @example
     * // Delete a few Encounters
     * const { count } = await prisma.encounter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends EncounterDeleteManyArgs>(args?: Prisma.SelectSubset<T, EncounterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Encounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Encounters
     * const encounter = await prisma.encounter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends EncounterUpdateManyArgs>(args: Prisma.SelectSubset<T, EncounterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Encounter.
     * @param {EncounterUpsertArgs} args - Arguments to update or create a Encounter.
     * @example
     * // Update or create a Encounter
     * const encounter = await prisma.encounter.upsert({
     *   create: {
     *     // ... data to create a Encounter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Encounter we want to update
     *   }
     * })
     */
    upsert<T extends EncounterUpsertArgs>(args: Prisma.SelectSubset<T, EncounterUpsertArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Encounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterCountArgs} args - Arguments to filter Encounters to count.
     * @example
     * // Count the number of Encounters
     * const count = await prisma.encounter.count({
     *   where: {
     *     // ... the filter for the Encounters we want to count
     *   }
     * })
    **/
    count<T extends EncounterCountArgs>(args?: Prisma.Subset<T, EncounterCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EncounterCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Encounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EncounterAggregateArgs>(args: Prisma.Subset<T, EncounterAggregateArgs>): Prisma.PrismaPromise<GetEncounterAggregateType<T>>;
    /**
     * Group by Encounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EncounterGroupByArgs} args - Group by arguments.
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
    groupBy<T extends EncounterGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EncounterGroupByArgs['orderBy'];
    } : {
        orderBy?: EncounterGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EncounterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEncounterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Encounter model
     */
    readonly fields: EncounterFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Encounter.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__EncounterClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.PatientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    appointment<T extends Prisma.Encounter$appointmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$appointmentArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    department<T extends Prisma.Encounter$departmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$departmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    clinician<T extends Prisma.Encounter$clinicianArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$clinicianArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    vitalSigns<T extends Prisma.Encounter$vitalSignsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$vitalSignsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    diagnoses<T extends Prisma.Encounter$diagnosesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$diagnosesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    prescriptions<T extends Prisma.Encounter$prescriptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$prescriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labOrders<T extends Prisma.Encounter$labOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$labOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyOrders<T extends Prisma.Encounter$radiologyOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$radiologyOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    admission<T extends Prisma.Encounter$admissionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Encounter$admissionArgs<ExtArgs>>): Prisma.Prisma__AdmissionClient<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Encounter model
 */
export interface EncounterFieldRefs {
    readonly id: Prisma.FieldRef<"Encounter", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly patientId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly appointmentId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly locationId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly departmentId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly clinicianId: Prisma.FieldRef<"Encounter", 'String'>;
    readonly type: Prisma.FieldRef<"Encounter", 'EncounterType'>;
    readonly status: Prisma.FieldRef<"Encounter", 'EncounterStatus'>;
    readonly chiefComplaint: Prisma.FieldRef<"Encounter", 'String'>;
    readonly history: Prisma.FieldRef<"Encounter", 'String'>;
    readonly examinationNotes: Prisma.FieldRef<"Encounter", 'String'>;
    readonly assessment: Prisma.FieldRef<"Encounter", 'String'>;
    readonly plan: Prisma.FieldRef<"Encounter", 'String'>;
    readonly followUpDate: Prisma.FieldRef<"Encounter", 'DateTime'>;
    readonly startedAt: Prisma.FieldRef<"Encounter", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"Encounter", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Encounter", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Encounter", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Encounter", 'DateTime'>;
}
/**
 * Encounter findUnique
 */
export type EncounterFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter, which Encounter to fetch.
     */
    where: Prisma.EncounterWhereUniqueInput;
};
/**
 * Encounter findUniqueOrThrow
 */
export type EncounterFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter, which Encounter to fetch.
     */
    where: Prisma.EncounterWhereUniqueInput;
};
/**
 * Encounter findFirst
 */
export type EncounterFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter, which Encounter to fetch.
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Encounters to fetch.
     */
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Encounters.
     */
    cursor?: Prisma.EncounterWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Encounters from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Encounters.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Encounters.
     */
    distinct?: Prisma.EncounterScalarFieldEnum | Prisma.EncounterScalarFieldEnum[];
};
/**
 * Encounter findFirstOrThrow
 */
export type EncounterFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter, which Encounter to fetch.
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Encounters to fetch.
     */
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Encounters.
     */
    cursor?: Prisma.EncounterWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Encounters from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Encounters.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Encounters.
     */
    distinct?: Prisma.EncounterScalarFieldEnum | Prisma.EncounterScalarFieldEnum[];
};
/**
 * Encounter findMany
 */
export type EncounterFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter, which Encounters to fetch.
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Encounters to fetch.
     */
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Encounters.
     */
    cursor?: Prisma.EncounterWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Encounters from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Encounters.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Encounters.
     */
    distinct?: Prisma.EncounterScalarFieldEnum | Prisma.EncounterScalarFieldEnum[];
};
/**
 * Encounter create
 */
export type EncounterCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * The data needed to create a Encounter.
     */
    data: Prisma.XOR<Prisma.EncounterCreateInput, Prisma.EncounterUncheckedCreateInput>;
};
/**
 * Encounter createMany
 */
export type EncounterCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Encounters.
     */
    data: Prisma.EncounterCreateManyInput | Prisma.EncounterCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Encounter update
 */
export type EncounterUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * The data needed to update a Encounter.
     */
    data: Prisma.XOR<Prisma.EncounterUpdateInput, Prisma.EncounterUncheckedUpdateInput>;
    /**
     * Choose, which Encounter to update.
     */
    where: Prisma.EncounterWhereUniqueInput;
};
/**
 * Encounter updateMany
 */
export type EncounterUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Encounters.
     */
    data: Prisma.XOR<Prisma.EncounterUpdateManyMutationInput, Prisma.EncounterUncheckedUpdateManyInput>;
    /**
     * Filter which Encounters to update
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * Limit how many Encounters to update.
     */
    limit?: number;
};
/**
 * Encounter upsert
 */
export type EncounterUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * The filter to search for the Encounter to update in case it exists.
     */
    where: Prisma.EncounterWhereUniqueInput;
    /**
     * In case the Encounter found by the `where` argument doesn't exist, create a new Encounter with this data.
     */
    create: Prisma.XOR<Prisma.EncounterCreateInput, Prisma.EncounterUncheckedCreateInput>;
    /**
     * In case the Encounter was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.EncounterUpdateInput, Prisma.EncounterUncheckedUpdateInput>;
};
/**
 * Encounter delete
 */
export type EncounterDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
    /**
     * Filter which Encounter to delete.
     */
    where: Prisma.EncounterWhereUniqueInput;
};
/**
 * Encounter deleteMany
 */
export type EncounterDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Encounters to delete
     */
    where?: Prisma.EncounterWhereInput;
    /**
     * Limit how many Encounters to delete.
     */
    limit?: number;
};
/**
 * Encounter.appointment
 */
export type Encounter$appointmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appointment
     */
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Appointment
     */
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where?: Prisma.AppointmentWhereInput;
};
/**
 * Encounter.department
 */
export type Encounter$departmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: Prisma.DepartmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Department
     */
    omit?: Prisma.DepartmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DepartmentInclude<ExtArgs> | null;
    where?: Prisma.DepartmentWhereInput;
};
/**
 * Encounter.clinician
 */
export type Encounter$clinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Encounter.vitalSigns
 */
export type Encounter$vitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.VitalSignWhereInput;
    orderBy?: Prisma.VitalSignOrderByWithRelationInput | Prisma.VitalSignOrderByWithRelationInput[];
    cursor?: Prisma.VitalSignWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VitalSignScalarFieldEnum | Prisma.VitalSignScalarFieldEnum[];
};
/**
 * Encounter.diagnoses
 */
export type Encounter$diagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.DiagnosesWhereInput;
    orderBy?: Prisma.DiagnosesOrderByWithRelationInput | Prisma.DiagnosesOrderByWithRelationInput[];
    cursor?: Prisma.DiagnosesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DiagnosesScalarFieldEnum | Prisma.DiagnosesScalarFieldEnum[];
};
/**
 * Encounter.prescriptions
 */
export type Encounter$prescriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Prescription
     */
    select?: Prisma.PrescriptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Prescription
     */
    omit?: Prisma.PrescriptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PrescriptionInclude<ExtArgs> | null;
    where?: Prisma.PrescriptionWhereInput;
    orderBy?: Prisma.PrescriptionOrderByWithRelationInput | Prisma.PrescriptionOrderByWithRelationInput[];
    cursor?: Prisma.PrescriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PrescriptionScalarFieldEnum | Prisma.PrescriptionScalarFieldEnum[];
};
/**
 * Encounter.labOrders
 */
export type Encounter$labOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabOrder
     */
    select?: Prisma.LabOrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LabOrder
     */
    omit?: Prisma.LabOrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LabOrderInclude<ExtArgs> | null;
    where?: Prisma.LabOrderWhereInput;
    orderBy?: Prisma.LabOrderOrderByWithRelationInput | Prisma.LabOrderOrderByWithRelationInput[];
    cursor?: Prisma.LabOrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LabOrderScalarFieldEnum | Prisma.LabOrderScalarFieldEnum[];
};
/**
 * Encounter.radiologyOrders
 */
export type Encounter$radiologyOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RadiologyOrder
     */
    select?: Prisma.RadiologyOrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RadiologyOrder
     */
    omit?: Prisma.RadiologyOrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RadiologyOrderInclude<ExtArgs> | null;
    where?: Prisma.RadiologyOrderWhereInput;
    orderBy?: Prisma.RadiologyOrderOrderByWithRelationInput | Prisma.RadiologyOrderOrderByWithRelationInput[];
    cursor?: Prisma.RadiologyOrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RadiologyOrderScalarFieldEnum | Prisma.RadiologyOrderScalarFieldEnum[];
};
/**
 * Encounter.admission
 */
export type Encounter$admissionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.AdmissionWhereInput;
};
/**
 * Encounter without action
 */
export type EncounterDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Encounter
     */
    select?: Prisma.EncounterSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Encounter
     */
    omit?: Prisma.EncounterOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EncounterInclude<ExtArgs> | null;
};
//# sourceMappingURL=Encounter.d.ts.map