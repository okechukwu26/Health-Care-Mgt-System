import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Appointment
 *
 */
export type AppointmentModel = runtime.Types.Result.DefaultSelection<Prisma.$AppointmentPayload>;
export type AggregateAppointment = {
    _count: AppointmentCountAggregateOutputType | null;
    _avg: AppointmentAvgAggregateOutputType | null;
    _sum: AppointmentSumAggregateOutputType | null;
    _min: AppointmentMinAggregateOutputType | null;
    _max: AppointmentMaxAggregateOutputType | null;
};
export type AppointmentAvgAggregateOutputType = {
    durationMinutes: number | null;
    queueNumber: number | null;
};
export type AppointmentSumAggregateOutputType = {
    durationMinutes: number | null;
    queueNumber: number | null;
};
export type AppointmentMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    locationId: string | null;
    departmentId: string | null;
    clinicianId: string | null;
    status: $Enums.AppointmentStatus | null;
    reason: string | null;
    scheduledAt: Date | null;
    durationMinutes: number | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    queueNumber: number | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type AppointmentMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    patientId: string | null;
    locationId: string | null;
    departmentId: string | null;
    clinicianId: string | null;
    status: $Enums.AppointmentStatus | null;
    reason: string | null;
    scheduledAt: Date | null;
    durationMinutes: number | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    queueNumber: number | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type AppointmentCountAggregateOutputType = {
    id: number;
    tenantId: number;
    patientId: number;
    locationId: number;
    departmentId: number;
    clinicianId: number;
    status: number;
    reason: number;
    scheduledAt: number;
    durationMinutes: number;
    checkInAt: number;
    checkOutAt: number;
    queueNumber: number;
    notes: number;
    metadata: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type AppointmentAvgAggregateInputType = {
    durationMinutes?: true;
    queueNumber?: true;
};
export type AppointmentSumAggregateInputType = {
    durationMinutes?: true;
    queueNumber?: true;
};
export type AppointmentMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    status?: true;
    reason?: true;
    scheduledAt?: true;
    durationMinutes?: true;
    checkInAt?: true;
    checkOutAt?: true;
    queueNumber?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type AppointmentMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    status?: true;
    reason?: true;
    scheduledAt?: true;
    durationMinutes?: true;
    checkInAt?: true;
    checkOutAt?: true;
    queueNumber?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type AppointmentCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    patientId?: true;
    locationId?: true;
    departmentId?: true;
    clinicianId?: true;
    status?: true;
    reason?: true;
    scheduledAt?: true;
    durationMinutes?: true;
    checkInAt?: true;
    checkOutAt?: true;
    queueNumber?: true;
    notes?: true;
    metadata?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type AppointmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Appointment to aggregate.
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Appointments to fetch.
     */
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AppointmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Appointments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Appointments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Appointments
    **/
    _count?: true | AppointmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AppointmentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AppointmentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AppointmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AppointmentMaxAggregateInputType;
};
export type GetAppointmentAggregateType<T extends AppointmentAggregateArgs> = {
    [P in keyof T & keyof AggregateAppointment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAppointment[P]> : Prisma.GetScalarType<T[P], AggregateAppointment[P]>;
};
export type AppointmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithAggregationInput | Prisma.AppointmentOrderByWithAggregationInput[];
    by: Prisma.AppointmentScalarFieldEnum[] | Prisma.AppointmentScalarFieldEnum;
    having?: Prisma.AppointmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AppointmentCountAggregateInputType | true;
    _avg?: AppointmentAvgAggregateInputType;
    _sum?: AppointmentSumAggregateInputType;
    _min?: AppointmentMinAggregateInputType;
    _max?: AppointmentMaxAggregateInputType;
};
export type AppointmentGroupByOutputType = {
    id: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId: string | null;
    clinicianId: string | null;
    status: $Enums.AppointmentStatus;
    reason: string | null;
    scheduledAt: Date;
    durationMinutes: number;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    queueNumber: number | null;
    notes: string | null;
    metadata: runtime.JsonValue | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: AppointmentCountAggregateOutputType | null;
    _avg: AppointmentAvgAggregateOutputType | null;
    _sum: AppointmentSumAggregateOutputType | null;
    _min: AppointmentMinAggregateOutputType | null;
    _max: AppointmentMaxAggregateOutputType | null;
};
export type GetAppointmentGroupByPayload<T extends AppointmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AppointmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AppointmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AppointmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AppointmentGroupByOutputType[P]>;
}>>;
export type AppointmentWhereInput = {
    AND?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    OR?: Prisma.AppointmentWhereInput[];
    NOT?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    id?: Prisma.StringFilter<"Appointment"> | string;
    tenantId?: Prisma.StringFilter<"Appointment"> | string;
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    locationId?: Prisma.StringFilter<"Appointment"> | string;
    departmentId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    reason?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    scheduledAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    durationMinutes?: Prisma.IntFilter<"Appointment"> | number;
    checkInAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    queueNumber?: Prisma.IntNullableFilter<"Appointment"> | number | null;
    notes?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"Appointment">;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    clinician?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    encounter?: Prisma.XOR<Prisma.EncounterNullableScalarRelationFilter, Prisma.EncounterWhereInput> | null;
};
export type AppointmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    clinicianId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    scheduledAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    queueNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    patient?: Prisma.PatientOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    department?: Prisma.DepartmentOrderByWithRelationInput;
    clinician?: Prisma.UserOrderByWithRelationInput;
    encounter?: Prisma.EncounterOrderByWithRelationInput;
    _relevance?: Prisma.AppointmentOrderByRelevanceInput;
};
export type AppointmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    OR?: Prisma.AppointmentWhereInput[];
    NOT?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    tenantId?: Prisma.StringFilter<"Appointment"> | string;
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    locationId?: Prisma.StringFilter<"Appointment"> | string;
    departmentId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    reason?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    scheduledAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    durationMinutes?: Prisma.IntFilter<"Appointment"> | number;
    checkInAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    queueNumber?: Prisma.IntNullableFilter<"Appointment"> | number | null;
    notes?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"Appointment">;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    clinician?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    encounter?: Prisma.XOR<Prisma.EncounterNullableScalarRelationFilter, Prisma.EncounterWhereInput> | null;
}, "id">;
export type AppointmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    clinicianId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    scheduledAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    queueNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.AppointmentCountOrderByAggregateInput;
    _avg?: Prisma.AppointmentAvgOrderByAggregateInput;
    _max?: Prisma.AppointmentMaxOrderByAggregateInput;
    _min?: Prisma.AppointmentMinOrderByAggregateInput;
    _sum?: Prisma.AppointmentSumOrderByAggregateInput;
};
export type AppointmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.AppointmentScalarWhereWithAggregatesInput | Prisma.AppointmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.AppointmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AppointmentScalarWhereWithAggregatesInput | Prisma.AppointmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    locationId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    departmentId?: Prisma.StringNullableWithAggregatesFilter<"Appointment"> | string | null;
    clinicianId?: Prisma.StringNullableWithAggregatesFilter<"Appointment"> | string | null;
    status?: Prisma.EnumAppointmentStatusWithAggregatesFilter<"Appointment"> | $Enums.AppointmentStatus;
    reason?: Prisma.StringNullableWithAggregatesFilter<"Appointment"> | string | null;
    scheduledAt?: Prisma.DateTimeWithAggregatesFilter<"Appointment"> | Date | string;
    durationMinutes?: Prisma.IntWithAggregatesFilter<"Appointment"> | number;
    checkInAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Appointment"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Appointment"> | Date | string | null;
    queueNumber?: Prisma.IntNullableWithAggregatesFilter<"Appointment"> | number | null;
    notes?: Prisma.StringNullableWithAggregatesFilter<"Appointment"> | string | null;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"Appointment">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Appointment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Appointment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Appointment"> | Date | string | null;
};
export type AppointmentCreateInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentCreateManyInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentListRelationFilter = {
    every?: Prisma.AppointmentWhereInput;
    some?: Prisma.AppointmentWhereInput;
    none?: Prisma.AppointmentWhereInput;
};
export type AppointmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AppointmentOrderByRelevanceInput = {
    fields: Prisma.AppointmentOrderByRelevanceFieldEnum | Prisma.AppointmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AppointmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    scheduledAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    queueNumber?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AppointmentAvgOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
    queueNumber?: Prisma.SortOrder;
};
export type AppointmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    scheduledAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    queueNumber?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AppointmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    clinicianId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    scheduledAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    queueNumber?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type AppointmentSumOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
    queueNumber?: Prisma.SortOrder;
};
export type AppointmentNullableScalarRelationFilter = {
    is?: Prisma.AppointmentWhereInput | null;
    isNot?: Prisma.AppointmentWhereInput | null;
};
export type AppointmentCreateNestedManyWithoutClinicianInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput> | Prisma.AppointmentCreateWithoutClinicianInput[] | Prisma.AppointmentUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutClinicianInput | Prisma.AppointmentCreateOrConnectWithoutClinicianInput[];
    createMany?: Prisma.AppointmentCreateManyClinicianInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutClinicianInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput> | Prisma.AppointmentCreateWithoutClinicianInput[] | Prisma.AppointmentUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutClinicianInput | Prisma.AppointmentCreateOrConnectWithoutClinicianInput[];
    createMany?: Prisma.AppointmentCreateManyClinicianInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput> | Prisma.AppointmentCreateWithoutClinicianInput[] | Prisma.AppointmentUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutClinicianInput | Prisma.AppointmentCreateOrConnectWithoutClinicianInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutClinicianInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutClinicianInput[];
    createMany?: Prisma.AppointmentCreateManyClinicianInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutClinicianInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutClinicianInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutClinicianInput | Prisma.AppointmentUpdateManyWithWhereWithoutClinicianInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput> | Prisma.AppointmentCreateWithoutClinicianInput[] | Prisma.AppointmentUncheckedCreateWithoutClinicianInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutClinicianInput | Prisma.AppointmentCreateOrConnectWithoutClinicianInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutClinicianInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutClinicianInput[];
    createMany?: Prisma.AppointmentCreateManyClinicianInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutClinicianInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutClinicianInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutClinicianInput | Prisma.AppointmentUpdateManyWithWhereWithoutClinicianInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type EnumAppointmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.AppointmentStatus;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type AppointmentCreateNestedOneWithoutEncounterInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutEncounterInput, Prisma.AppointmentUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutEncounterInput;
    connect?: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentUpdateOneWithoutEncounterNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutEncounterInput, Prisma.AppointmentUncheckedCreateWithoutEncounterInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutEncounterInput;
    upsert?: Prisma.AppointmentUpsertWithoutEncounterInput;
    disconnect?: Prisma.AppointmentWhereInput | boolean;
    delete?: Prisma.AppointmentWhereInput | boolean;
    connect?: Prisma.AppointmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AppointmentUpdateToOneWithWhereWithoutEncounterInput, Prisma.AppointmentUpdateWithoutEncounterInput>, Prisma.AppointmentUncheckedUpdateWithoutEncounterInput>;
};
export type AppointmentCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput> | Prisma.AppointmentCreateWithoutDepartmentInput[] | Prisma.AppointmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutDepartmentInput | Prisma.AppointmentCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.AppointmentCreateManyDepartmentInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput> | Prisma.AppointmentCreateWithoutDepartmentInput[] | Prisma.AppointmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutDepartmentInput | Prisma.AppointmentCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.AppointmentCreateManyDepartmentInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput> | Prisma.AppointmentCreateWithoutDepartmentInput[] | Prisma.AppointmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutDepartmentInput | Prisma.AppointmentCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.AppointmentCreateManyDepartmentInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutDepartmentInput | Prisma.AppointmentUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput> | Prisma.AppointmentCreateWithoutDepartmentInput[] | Prisma.AppointmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutDepartmentInput | Prisma.AppointmentCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.AppointmentCreateManyDepartmentInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutDepartmentInput | Prisma.AppointmentUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput> | Prisma.AppointmentCreateWithoutLocationInput[] | Prisma.AppointmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutLocationInput | Prisma.AppointmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.AppointmentCreateManyLocationInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput> | Prisma.AppointmentCreateWithoutLocationInput[] | Prisma.AppointmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutLocationInput | Prisma.AppointmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.AppointmentCreateManyLocationInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput> | Prisma.AppointmentCreateWithoutLocationInput[] | Prisma.AppointmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutLocationInput | Prisma.AppointmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.AppointmentCreateManyLocationInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutLocationInput | Prisma.AppointmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput> | Prisma.AppointmentCreateWithoutLocationInput[] | Prisma.AppointmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutLocationInput | Prisma.AppointmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.AppointmentCreateManyLocationInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutLocationInput | Prisma.AppointmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput | Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput | Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput> | Prisma.AppointmentCreateWithoutTenantInput[] | Prisma.AppointmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutTenantInput | Prisma.AppointmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.AppointmentCreateManyTenantInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput> | Prisma.AppointmentCreateWithoutTenantInput[] | Prisma.AppointmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutTenantInput | Prisma.AppointmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.AppointmentCreateManyTenantInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput> | Prisma.AppointmentCreateWithoutTenantInput[] | Prisma.AppointmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutTenantInput | Prisma.AppointmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.AppointmentCreateManyTenantInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutTenantInput | Prisma.AppointmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput> | Prisma.AppointmentCreateWithoutTenantInput[] | Prisma.AppointmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutTenantInput | Prisma.AppointmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.AppointmentCreateManyTenantInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutTenantInput | Prisma.AppointmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateWithoutClinicianInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutClinicianInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutClinicianInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput>;
};
export type AppointmentCreateManyClinicianInputEnvelope = {
    data: Prisma.AppointmentCreateManyClinicianInput | Prisma.AppointmentCreateManyClinicianInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutClinicianInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutClinicianInput, Prisma.AppointmentUncheckedUpdateWithoutClinicianInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutClinicianInput, Prisma.AppointmentUncheckedCreateWithoutClinicianInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutClinicianInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutClinicianInput, Prisma.AppointmentUncheckedUpdateWithoutClinicianInput>;
};
export type AppointmentUpdateManyWithWhereWithoutClinicianInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutClinicianInput>;
};
export type AppointmentScalarWhereInput = {
    AND?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
    OR?: Prisma.AppointmentScalarWhereInput[];
    NOT?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
    id?: Prisma.StringFilter<"Appointment"> | string;
    tenantId?: Prisma.StringFilter<"Appointment"> | string;
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    locationId?: Prisma.StringFilter<"Appointment"> | string;
    departmentId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    clinicianId?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    reason?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    scheduledAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    durationMinutes?: Prisma.IntFilter<"Appointment"> | number;
    checkInAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
    queueNumber?: Prisma.IntNullableFilter<"Appointment"> | number | null;
    notes?: Prisma.StringNullableFilter<"Appointment"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"Appointment">;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Appointment"> | Date | string | null;
};
export type AppointmentCreateWithoutEncounterInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
};
export type AppointmentUncheckedCreateWithoutEncounterInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentCreateOrConnectWithoutEncounterInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutEncounterInput, Prisma.AppointmentUncheckedCreateWithoutEncounterInput>;
};
export type AppointmentUpsertWithoutEncounterInput = {
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutEncounterInput, Prisma.AppointmentUncheckedUpdateWithoutEncounterInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutEncounterInput, Prisma.AppointmentUncheckedCreateWithoutEncounterInput>;
    where?: Prisma.AppointmentWhereInput;
};
export type AppointmentUpdateToOneWithWhereWithoutEncounterInput = {
    where?: Prisma.AppointmentWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutEncounterInput, Prisma.AppointmentUncheckedUpdateWithoutEncounterInput>;
};
export type AppointmentUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
};
export type AppointmentUncheckedUpdateWithoutEncounterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentCreateWithoutDepartmentInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutDepartmentInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutDepartmentInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput>;
};
export type AppointmentCreateManyDepartmentInputEnvelope = {
    data: Prisma.AppointmentCreateManyDepartmentInput | Prisma.AppointmentCreateManyDepartmentInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutDepartmentInput, Prisma.AppointmentUncheckedUpdateWithoutDepartmentInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutDepartmentInput, Prisma.AppointmentUncheckedCreateWithoutDepartmentInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutDepartmentInput, Prisma.AppointmentUncheckedUpdateWithoutDepartmentInput>;
};
export type AppointmentUpdateManyWithWhereWithoutDepartmentInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentInput>;
};
export type AppointmentCreateWithoutLocationInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutLocationInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput>;
};
export type AppointmentCreateManyLocationInputEnvelope = {
    data: Prisma.AppointmentCreateManyLocationInput | Prisma.AppointmentCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutLocationInput, Prisma.AppointmentUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutLocationInput, Prisma.AppointmentUncheckedCreateWithoutLocationInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutLocationInput, Prisma.AppointmentUncheckedUpdateWithoutLocationInput>;
};
export type AppointmentUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutLocationInput>;
};
export type AppointmentCreateWithoutPatientInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutPatientInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput>;
};
export type AppointmentCreateManyPatientInputEnvelope = {
    data: Prisma.AppointmentCreateManyPatientInput | Prisma.AppointmentCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutPatientInput, Prisma.AppointmentUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutPatientInput, Prisma.AppointmentUncheckedUpdateWithoutPatientInput>;
};
export type AppointmentUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutPatientInput>;
};
export type AppointmentCreateWithoutTenantInput = {
    id?: string;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    patient: Prisma.PatientCreateNestedOneWithoutAppointmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutAppointmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutAppointmentsInput;
    clinician?: Prisma.UserCreateNestedOneWithoutAppointmentsAsClinicianInput;
    encounter?: Prisma.EncounterCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutTenantInput = {
    id?: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    encounter?: Prisma.EncounterUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutTenantInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput>;
};
export type AppointmentCreateManyTenantInputEnvelope = {
    data: Prisma.AppointmentCreateManyTenantInput | Prisma.AppointmentCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutTenantInput, Prisma.AppointmentUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutTenantInput, Prisma.AppointmentUncheckedCreateWithoutTenantInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutTenantInput, Prisma.AppointmentUncheckedUpdateWithoutTenantInput>;
};
export type AppointmentUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutTenantInput>;
};
export type AppointmentCreateManyClinicianInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentCreateManyDepartmentInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    patientId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentCreateManyPatientInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentCreateManyTenantInput = {
    id?: string;
    patientId: string;
    locationId: string;
    departmentId?: string | null;
    clinicianId?: string | null;
    status?: $Enums.AppointmentStatus;
    reason?: string | null;
    scheduledAt: Date | string;
    durationMinutes?: number;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    queueNumber?: number | null;
    notes?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type AppointmentUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientUpdateOneRequiredWithoutAppointmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutAppointmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutAppointmentsNestedInput;
    clinician?: Prisma.UserUpdateOneWithoutAppointmentsAsClinicianNestedInput;
    encounter?: Prisma.EncounterUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    encounter?: Prisma.EncounterUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clinicianId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    scheduledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    durationMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueNumber?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AppointmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    clinicianId?: boolean;
    status?: boolean;
    reason?: boolean;
    scheduledAt?: boolean;
    durationMinutes?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    queueNumber?: boolean;
    notes?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.Appointment$departmentArgs<ExtArgs>;
    clinician?: boolean | Prisma.Appointment$clinicianArgs<ExtArgs>;
    encounter?: boolean | Prisma.Appointment$encounterArgs<ExtArgs>;
}, ExtArgs["result"]["appointment"]>;
export type AppointmentSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    patientId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    clinicianId?: boolean;
    status?: boolean;
    reason?: boolean;
    scheduledAt?: boolean;
    durationMinutes?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    queueNumber?: boolean;
    notes?: boolean;
    metadata?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type AppointmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "patientId" | "locationId" | "departmentId" | "clinicianId" | "status" | "reason" | "scheduledAt" | "durationMinutes" | "checkInAt" | "checkOutAt" | "queueNumber" | "notes" | "metadata" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["appointment"]>;
export type AppointmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.Appointment$departmentArgs<ExtArgs>;
    clinician?: boolean | Prisma.Appointment$clinicianArgs<ExtArgs>;
    encounter?: boolean | Prisma.Appointment$encounterArgs<ExtArgs>;
};
export type $AppointmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Appointment";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        patient: Prisma.$PatientPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs>;
        department: Prisma.$DepartmentPayload<ExtArgs> | null;
        clinician: Prisma.$UserPayload<ExtArgs> | null;
        encounter: Prisma.$EncounterPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        patientId: string;
        locationId: string;
        departmentId: string | null;
        clinicianId: string | null;
        status: $Enums.AppointmentStatus;
        reason: string | null;
        scheduledAt: Date;
        durationMinutes: number;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        queueNumber: number | null;
        notes: string | null;
        metadata: runtime.JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["appointment"]>;
    composites: {};
};
export type AppointmentGetPayload<S extends boolean | null | undefined | AppointmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AppointmentPayload, S>;
export type AppointmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AppointmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AppointmentCountAggregateInputType | true;
};
export interface AppointmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Appointment'];
        meta: {
            name: 'Appointment';
        };
    };
    /**
     * Find zero or one Appointment that matches the filter.
     * @param {AppointmentFindUniqueArgs} args - Arguments to find a Appointment
     * @example
     * // Get one Appointment
     * const appointment = await prisma.appointment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AppointmentFindUniqueArgs>(args: Prisma.SelectSubset<T, AppointmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Appointment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AppointmentFindUniqueOrThrowArgs} args - Arguments to find a Appointment
     * @example
     * // Get one Appointment
     * const appointment = await prisma.appointment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AppointmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AppointmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Appointment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentFindFirstArgs} args - Arguments to find a Appointment
     * @example
     * // Get one Appointment
     * const appointment = await prisma.appointment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AppointmentFindFirstArgs>(args?: Prisma.SelectSubset<T, AppointmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Appointment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentFindFirstOrThrowArgs} args - Arguments to find a Appointment
     * @example
     * // Get one Appointment
     * const appointment = await prisma.appointment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AppointmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AppointmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Appointments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Appointments
     * const appointments = await prisma.appointment.findMany()
     *
     * // Get first 10 Appointments
     * const appointments = await prisma.appointment.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const appointmentWithIdOnly = await prisma.appointment.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AppointmentFindManyArgs>(args?: Prisma.SelectSubset<T, AppointmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Appointment.
     * @param {AppointmentCreateArgs} args - Arguments to create a Appointment.
     * @example
     * // Create one Appointment
     * const Appointment = await prisma.appointment.create({
     *   data: {
     *     // ... data to create a Appointment
     *   }
     * })
     *
     */
    create<T extends AppointmentCreateArgs>(args: Prisma.SelectSubset<T, AppointmentCreateArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Appointments.
     * @param {AppointmentCreateManyArgs} args - Arguments to create many Appointments.
     * @example
     * // Create many Appointments
     * const appointment = await prisma.appointment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AppointmentCreateManyArgs>(args?: Prisma.SelectSubset<T, AppointmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Appointment.
     * @param {AppointmentDeleteArgs} args - Arguments to delete one Appointment.
     * @example
     * // Delete one Appointment
     * const Appointment = await prisma.appointment.delete({
     *   where: {
     *     // ... filter to delete one Appointment
     *   }
     * })
     *
     */
    delete<T extends AppointmentDeleteArgs>(args: Prisma.SelectSubset<T, AppointmentDeleteArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Appointment.
     * @param {AppointmentUpdateArgs} args - Arguments to update one Appointment.
     * @example
     * // Update one Appointment
     * const appointment = await prisma.appointment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AppointmentUpdateArgs>(args: Prisma.SelectSubset<T, AppointmentUpdateArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Appointments.
     * @param {AppointmentDeleteManyArgs} args - Arguments to filter Appointments to delete.
     * @example
     * // Delete a few Appointments
     * const { count } = await prisma.appointment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AppointmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, AppointmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Appointments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Appointments
     * const appointment = await prisma.appointment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AppointmentUpdateManyArgs>(args: Prisma.SelectSubset<T, AppointmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Appointment.
     * @param {AppointmentUpsertArgs} args - Arguments to update or create a Appointment.
     * @example
     * // Update or create a Appointment
     * const appointment = await prisma.appointment.upsert({
     *   create: {
     *     // ... data to create a Appointment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Appointment we want to update
     *   }
     * })
     */
    upsert<T extends AppointmentUpsertArgs>(args: Prisma.SelectSubset<T, AppointmentUpsertArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Appointments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentCountArgs} args - Arguments to filter Appointments to count.
     * @example
     * // Count the number of Appointments
     * const count = await prisma.appointment.count({
     *   where: {
     *     // ... the filter for the Appointments we want to count
     *   }
     * })
    **/
    count<T extends AppointmentCountArgs>(args?: Prisma.Subset<T, AppointmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AppointmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Appointment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AppointmentAggregateArgs>(args: Prisma.Subset<T, AppointmentAggregateArgs>): Prisma.PrismaPromise<GetAppointmentAggregateType<T>>;
    /**
     * Group by Appointment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppointmentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AppointmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AppointmentGroupByArgs['orderBy'];
    } : {
        orderBy?: AppointmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AppointmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAppointmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Appointment model
     */
    readonly fields: AppointmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Appointment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AppointmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.PatientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    department<T extends Prisma.Appointment$departmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Appointment$departmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    clinician<T extends Prisma.Appointment$clinicianArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Appointment$clinicianArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    encounter<T extends Prisma.Appointment$encounterArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Appointment$encounterArgs<ExtArgs>>): Prisma.Prisma__EncounterClient<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Appointment model
 */
export interface AppointmentFieldRefs {
    readonly id: Prisma.FieldRef<"Appointment", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly patientId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly locationId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly departmentId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly clinicianId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly status: Prisma.FieldRef<"Appointment", 'AppointmentStatus'>;
    readonly reason: Prisma.FieldRef<"Appointment", 'String'>;
    readonly scheduledAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly durationMinutes: Prisma.FieldRef<"Appointment", 'Int'>;
    readonly checkInAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly checkOutAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly queueNumber: Prisma.FieldRef<"Appointment", 'Int'>;
    readonly notes: Prisma.FieldRef<"Appointment", 'String'>;
    readonly metadata: Prisma.FieldRef<"Appointment", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
}
/**
 * Appointment findUnique
 */
export type AppointmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Appointment to fetch.
     */
    where: Prisma.AppointmentWhereUniqueInput;
};
/**
 * Appointment findUniqueOrThrow
 */
export type AppointmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Appointment to fetch.
     */
    where: Prisma.AppointmentWhereUniqueInput;
};
/**
 * Appointment findFirst
 */
export type AppointmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Appointment to fetch.
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Appointments to fetch.
     */
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Appointments.
     */
    cursor?: Prisma.AppointmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Appointments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Appointments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Appointments.
     */
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
/**
 * Appointment findFirstOrThrow
 */
export type AppointmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Appointment to fetch.
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Appointments to fetch.
     */
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Appointments.
     */
    cursor?: Prisma.AppointmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Appointments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Appointments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Appointments.
     */
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
/**
 * Appointment findMany
 */
export type AppointmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Appointments to fetch.
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Appointments to fetch.
     */
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Appointments.
     */
    cursor?: Prisma.AppointmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Appointments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Appointments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Appointments.
     */
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
/**
 * Appointment create
 */
export type AppointmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Appointment.
     */
    data: Prisma.XOR<Prisma.AppointmentCreateInput, Prisma.AppointmentUncheckedCreateInput>;
};
/**
 * Appointment createMany
 */
export type AppointmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Appointments.
     */
    data: Prisma.AppointmentCreateManyInput | Prisma.AppointmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Appointment update
 */
export type AppointmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Appointment.
     */
    data: Prisma.XOR<Prisma.AppointmentUpdateInput, Prisma.AppointmentUncheckedUpdateInput>;
    /**
     * Choose, which Appointment to update.
     */
    where: Prisma.AppointmentWhereUniqueInput;
};
/**
 * Appointment updateMany
 */
export type AppointmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Appointments.
     */
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyInput>;
    /**
     * Filter which Appointments to update
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * Limit how many Appointments to update.
     */
    limit?: number;
};
/**
 * Appointment upsert
 */
export type AppointmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Appointment to update in case it exists.
     */
    where: Prisma.AppointmentWhereUniqueInput;
    /**
     * In case the Appointment found by the `where` argument doesn't exist, create a new Appointment with this data.
     */
    create: Prisma.XOR<Prisma.AppointmentCreateInput, Prisma.AppointmentUncheckedCreateInput>;
    /**
     * In case the Appointment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AppointmentUpdateInput, Prisma.AppointmentUncheckedUpdateInput>;
};
/**
 * Appointment delete
 */
export type AppointmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Appointment to delete.
     */
    where: Prisma.AppointmentWhereUniqueInput;
};
/**
 * Appointment deleteMany
 */
export type AppointmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Appointments to delete
     */
    where?: Prisma.AppointmentWhereInput;
    /**
     * Limit how many Appointments to delete.
     */
    limit?: number;
};
/**
 * Appointment.department
 */
export type Appointment$departmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Appointment.clinician
 */
export type Appointment$clinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Appointment.encounter
 */
export type Appointment$encounterArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.EncounterWhereInput;
};
/**
 * Appointment without action
 */
export type AppointmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Appointment.d.ts.map