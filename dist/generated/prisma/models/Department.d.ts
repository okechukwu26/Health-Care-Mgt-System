import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Department
 *
 */
export type DepartmentModel = runtime.Types.Result.DefaultSelection<Prisma.$DepartmentPayload>;
export type AggregateDepartment = {
    _count: DepartmentCountAggregateOutputType | null;
    _min: DepartmentMinAggregateOutputType | null;
    _max: DepartmentMaxAggregateOutputType | null;
};
export type DepartmentMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type DepartmentMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    locationId: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type DepartmentCountAggregateOutputType = {
    id: number;
    tenantId: number;
    locationId: number;
    code: number;
    name: number;
    description: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type DepartmentMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type DepartmentMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type DepartmentCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    locationId?: true;
    code?: true;
    name?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type DepartmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Department to aggregate.
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Departments to fetch.
     */
    orderBy?: Prisma.DepartmentOrderByWithRelationInput | Prisma.DepartmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.DepartmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Departments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Departments
    **/
    _count?: true | DepartmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentMaxAggregateInputType;
};
export type GetDepartmentAggregateType<T extends DepartmentAggregateArgs> = {
    [P in keyof T & keyof AggregateDepartment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDepartment[P]> : Prisma.GetScalarType<T[P], AggregateDepartment[P]>;
};
export type DepartmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DepartmentWhereInput;
    orderBy?: Prisma.DepartmentOrderByWithAggregationInput | Prisma.DepartmentOrderByWithAggregationInput[];
    by: Prisma.DepartmentScalarFieldEnum[] | Prisma.DepartmentScalarFieldEnum;
    having?: Prisma.DepartmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DepartmentCountAggregateInputType | true;
    _min?: DepartmentMinAggregateInputType;
    _max?: DepartmentMaxAggregateInputType;
};
export type DepartmentGroupByOutputType = {
    id: string;
    tenantId: string;
    locationId: string | null;
    code: string;
    name: string;
    description: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: DepartmentCountAggregateOutputType | null;
    _min: DepartmentMinAggregateOutputType | null;
    _max: DepartmentMaxAggregateOutputType | null;
};
export type GetDepartmentGroupByPayload<T extends DepartmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DepartmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DepartmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DepartmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DepartmentGroupByOutputType[P]>;
}>>;
export type DepartmentWhereInput = {
    AND?: Prisma.DepartmentWhereInput | Prisma.DepartmentWhereInput[];
    OR?: Prisma.DepartmentWhereInput[];
    NOT?: Prisma.DepartmentWhereInput | Prisma.DepartmentWhereInput[];
    id?: Prisma.StringFilter<"Department"> | string;
    tenantId?: Prisma.StringFilter<"Department"> | string;
    locationId?: Prisma.StringNullableFilter<"Department"> | string | null;
    code?: Prisma.StringFilter<"Department"> | string;
    name?: Prisma.StringFilter<"Department"> | string;
    description?: Prisma.StringNullableFilter<"Department"> | string | null;
    isActive?: Prisma.BoolFilter<"Department"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Department"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    primaryMemberships?: Prisma.MembershipListRelationFilter;
    primaryInvites?: Prisma.MembershipInviteListRelationFilter;
};
export type DepartmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    staffProfiles?: Prisma.StaffProfileOrderByRelationAggregateInput;
    staffAssignments?: Prisma.StaffAssignmentOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    encounters?: Prisma.EncounterOrderByRelationAggregateInput;
    primaryMemberships?: Prisma.MembershipOrderByRelationAggregateInput;
    primaryInvites?: Prisma.MembershipInviteOrderByRelationAggregateInput;
    _relevance?: Prisma.DepartmentOrderByRelevanceInput;
};
export type DepartmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_code?: Prisma.DepartmentTenantIdCodeCompoundUniqueInput;
    AND?: Prisma.DepartmentWhereInput | Prisma.DepartmentWhereInput[];
    OR?: Prisma.DepartmentWhereInput[];
    NOT?: Prisma.DepartmentWhereInput | Prisma.DepartmentWhereInput[];
    tenantId?: Prisma.StringFilter<"Department"> | string;
    locationId?: Prisma.StringNullableFilter<"Department"> | string | null;
    code?: Prisma.StringFilter<"Department"> | string;
    name?: Prisma.StringFilter<"Department"> | string;
    description?: Prisma.StringNullableFilter<"Department"> | string | null;
    isActive?: Prisma.BoolFilter<"Department"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Department"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    staffProfiles?: Prisma.StaffProfileListRelationFilter;
    staffAssignments?: Prisma.StaffAssignmentListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    primaryMemberships?: Prisma.MembershipListRelationFilter;
    primaryInvites?: Prisma.MembershipInviteListRelationFilter;
}, "id" | "tenantId_code">;
export type DepartmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DepartmentCountOrderByAggregateInput;
    _max?: Prisma.DepartmentMaxOrderByAggregateInput;
    _min?: Prisma.DepartmentMinOrderByAggregateInput;
};
export type DepartmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.DepartmentScalarWhereWithAggregatesInput | Prisma.DepartmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.DepartmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DepartmentScalarWhereWithAggregatesInput | Prisma.DepartmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Department"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Department"> | string;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"Department"> | string | null;
    code?: Prisma.StringWithAggregatesFilter<"Department"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Department"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Department"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"Department"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Department"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Department"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Department"> | Date | string | null;
};
export type DepartmentCreateInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateManyInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DepartmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DepartmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DepartmentNullableScalarRelationFilter = {
    is?: Prisma.DepartmentWhereInput | null;
    isNot?: Prisma.DepartmentWhereInput | null;
};
export type DepartmentOrderByRelevanceInput = {
    fields: Prisma.DepartmentOrderByRelevanceFieldEnum | Prisma.DepartmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DepartmentTenantIdCodeCompoundUniqueInput = {
    tenantId: string;
    code: string;
};
export type DepartmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DepartmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DepartmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type DepartmentListRelationFilter = {
    every?: Prisma.DepartmentWhereInput;
    some?: Prisma.DepartmentWhereInput;
    none?: Prisma.DepartmentWhereInput;
};
export type DepartmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DepartmentCreateNestedOneWithoutPrimaryMembershipsInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryMembershipsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutPrimaryMembershipsInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutPrimaryMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryMembershipsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutPrimaryMembershipsInput;
    upsert?: Prisma.DepartmentUpsertWithoutPrimaryMembershipsInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutPrimaryMembershipsInput, Prisma.DepartmentUpdateWithoutPrimaryMembershipsInput>, Prisma.DepartmentUncheckedUpdateWithoutPrimaryMembershipsInput>;
};
export type DepartmentCreateNestedOneWithoutPrimaryInvitesInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryInvitesInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutPrimaryInvitesInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutPrimaryInvitesNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryInvitesInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutPrimaryInvitesInput;
    upsert?: Prisma.DepartmentUpsertWithoutPrimaryInvitesInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutPrimaryInvitesInput, Prisma.DepartmentUpdateWithoutPrimaryInvitesInput>, Prisma.DepartmentUncheckedUpdateWithoutPrimaryInvitesInput>;
};
export type DepartmentCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutAppointmentsInput, Prisma.DepartmentUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutAppointmentsInput, Prisma.DepartmentUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.DepartmentUpsertWithoutAppointmentsInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.DepartmentUpdateWithoutAppointmentsInput>, Prisma.DepartmentUncheckedUpdateWithoutAppointmentsInput>;
};
export type DepartmentCreateNestedOneWithoutEncountersInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutEncountersInput, Prisma.DepartmentUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutEncountersInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutEncountersNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutEncountersInput, Prisma.DepartmentUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutEncountersInput;
    upsert?: Prisma.DepartmentUpsertWithoutEncountersInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutEncountersInput, Prisma.DepartmentUpdateWithoutEncountersInput>, Prisma.DepartmentUncheckedUpdateWithoutEncountersInput>;
};
export type DepartmentCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput> | Prisma.DepartmentCreateWithoutLocationInput[] | Prisma.DepartmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutLocationInput | Prisma.DepartmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.DepartmentCreateManyLocationInputEnvelope;
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
};
export type DepartmentUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput> | Prisma.DepartmentCreateWithoutLocationInput[] | Prisma.DepartmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutLocationInput | Prisma.DepartmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.DepartmentCreateManyLocationInputEnvelope;
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
};
export type DepartmentUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput> | Prisma.DepartmentCreateWithoutLocationInput[] | Prisma.DepartmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutLocationInput | Prisma.DepartmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.DepartmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.DepartmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.DepartmentCreateManyLocationInputEnvelope;
    set?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    disconnect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    delete?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    update?: Prisma.DepartmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.DepartmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.DepartmentUpdateManyWithWhereWithoutLocationInput | Prisma.DepartmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
};
export type DepartmentUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput> | Prisma.DepartmentCreateWithoutLocationInput[] | Prisma.DepartmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutLocationInput | Prisma.DepartmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.DepartmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.DepartmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.DepartmentCreateManyLocationInputEnvelope;
    set?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    disconnect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    delete?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    update?: Prisma.DepartmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.DepartmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.DepartmentUpdateManyWithWhereWithoutLocationInput | Prisma.DepartmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
};
export type DepartmentCreateNestedOneWithoutStaffProfilesInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutStaffProfilesInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutStaffProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedCreateWithoutStaffProfilesInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutStaffProfilesInput;
    upsert?: Prisma.DepartmentUpsertWithoutStaffProfilesInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutStaffProfilesInput, Prisma.DepartmentUpdateWithoutStaffProfilesInput>, Prisma.DepartmentUncheckedUpdateWithoutStaffProfilesInput>;
};
export type DepartmentCreateNestedOneWithoutStaffAssignmentsInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutStaffAssignmentsInput;
    connect?: Prisma.DepartmentWhereUniqueInput;
};
export type DepartmentUpdateOneWithoutStaffAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedCreateWithoutStaffAssignmentsInput>;
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutStaffAssignmentsInput;
    upsert?: Prisma.DepartmentUpsertWithoutStaffAssignmentsInput;
    disconnect?: Prisma.DepartmentWhereInput | boolean;
    delete?: Prisma.DepartmentWhereInput | boolean;
    connect?: Prisma.DepartmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DepartmentUpdateToOneWithWhereWithoutStaffAssignmentsInput, Prisma.DepartmentUpdateWithoutStaffAssignmentsInput>, Prisma.DepartmentUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type DepartmentCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput> | Prisma.DepartmentCreateWithoutTenantInput[] | Prisma.DepartmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutTenantInput | Prisma.DepartmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DepartmentCreateManyTenantInputEnvelope;
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
};
export type DepartmentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput> | Prisma.DepartmentCreateWithoutTenantInput[] | Prisma.DepartmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutTenantInput | Prisma.DepartmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.DepartmentCreateManyTenantInputEnvelope;
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
};
export type DepartmentUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput> | Prisma.DepartmentCreateWithoutTenantInput[] | Prisma.DepartmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutTenantInput | Prisma.DepartmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DepartmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.DepartmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DepartmentCreateManyTenantInputEnvelope;
    set?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    disconnect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    delete?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    update?: Prisma.DepartmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.DepartmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DepartmentUpdateManyWithWhereWithoutTenantInput | Prisma.DepartmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
};
export type DepartmentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput> | Prisma.DepartmentCreateWithoutTenantInput[] | Prisma.DepartmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.DepartmentCreateOrConnectWithoutTenantInput | Prisma.DepartmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.DepartmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.DepartmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.DepartmentCreateManyTenantInputEnvelope;
    set?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    disconnect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    delete?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    connect?: Prisma.DepartmentWhereUniqueInput | Prisma.DepartmentWhereUniqueInput[];
    update?: Prisma.DepartmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.DepartmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.DepartmentUpdateManyWithWhereWithoutTenantInput | Prisma.DepartmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
};
export type DepartmentCreateWithoutPrimaryMembershipsInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutPrimaryMembershipsInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutPrimaryMembershipsInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryMembershipsInput>;
};
export type DepartmentUpsertWithoutPrimaryMembershipsInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedUpdateWithoutPrimaryMembershipsInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryMembershipsInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutPrimaryMembershipsInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutPrimaryMembershipsInput, Prisma.DepartmentUncheckedUpdateWithoutPrimaryMembershipsInput>;
};
export type DepartmentUpdateWithoutPrimaryMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutPrimaryMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutPrimaryInvitesInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutPrimaryInvitesInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutPrimaryInvitesInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryInvitesInput>;
};
export type DepartmentUpsertWithoutPrimaryInvitesInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedUpdateWithoutPrimaryInvitesInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedCreateWithoutPrimaryInvitesInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutPrimaryInvitesInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutPrimaryInvitesInput, Prisma.DepartmentUncheckedUpdateWithoutPrimaryInvitesInput>;
};
export type DepartmentUpdateWithoutPrimaryInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutPrimaryInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutAppointmentsInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutAppointmentsInput, Prisma.DepartmentUncheckedCreateWithoutAppointmentsInput>;
};
export type DepartmentUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutAppointmentsInput, Prisma.DepartmentUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutAppointmentsInput, Prisma.DepartmentUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutAppointmentsInput, Prisma.DepartmentUncheckedUpdateWithoutAppointmentsInput>;
};
export type DepartmentUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutEncountersInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutEncountersInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutEncountersInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutEncountersInput, Prisma.DepartmentUncheckedCreateWithoutEncountersInput>;
};
export type DepartmentUpsertWithoutEncountersInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutEncountersInput, Prisma.DepartmentUncheckedUpdateWithoutEncountersInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutEncountersInput, Prisma.DepartmentUncheckedCreateWithoutEncountersInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutEncountersInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutEncountersInput, Prisma.DepartmentUncheckedUpdateWithoutEncountersInput>;
};
export type DepartmentUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutLocationInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutLocationInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput>;
};
export type DepartmentCreateManyLocationInputEnvelope = {
    data: Prisma.DepartmentCreateManyLocationInput | Prisma.DepartmentCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type DepartmentUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutLocationInput, Prisma.DepartmentUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutLocationInput, Prisma.DepartmentUncheckedCreateWithoutLocationInput>;
};
export type DepartmentUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutLocationInput, Prisma.DepartmentUncheckedUpdateWithoutLocationInput>;
};
export type DepartmentUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.DepartmentScalarWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateManyMutationInput, Prisma.DepartmentUncheckedUpdateManyWithoutLocationInput>;
};
export type DepartmentScalarWhereInput = {
    AND?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
    OR?: Prisma.DepartmentScalarWhereInput[];
    NOT?: Prisma.DepartmentScalarWhereInput | Prisma.DepartmentScalarWhereInput[];
    id?: Prisma.StringFilter<"Department"> | string;
    tenantId?: Prisma.StringFilter<"Department"> | string;
    locationId?: Prisma.StringNullableFilter<"Department"> | string | null;
    code?: Prisma.StringFilter<"Department"> | string;
    name?: Prisma.StringFilter<"Department"> | string;
    description?: Prisma.StringNullableFilter<"Department"> | string | null;
    isActive?: Prisma.BoolFilter<"Department"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Department"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Department"> | Date | string | null;
};
export type DepartmentCreateWithoutStaffProfilesInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutStaffProfilesInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutStaffProfilesInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedCreateWithoutStaffProfilesInput>;
};
export type DepartmentUpsertWithoutStaffProfilesInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedUpdateWithoutStaffProfilesInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedCreateWithoutStaffProfilesInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutStaffProfilesInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutStaffProfilesInput, Prisma.DepartmentUncheckedUpdateWithoutStaffProfilesInput>;
};
export type DepartmentUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutStaffProfilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutStaffAssignmentsInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutDepartmentsInput;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutStaffAssignmentsInput = {
    id?: string;
    tenantId: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutStaffAssignmentsInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedCreateWithoutStaffAssignmentsInput>;
};
export type DepartmentUpsertWithoutStaffAssignmentsInput = {
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedUpdateWithoutStaffAssignmentsInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedCreateWithoutStaffAssignmentsInput>;
    where?: Prisma.DepartmentWhereInput;
};
export type DepartmentUpdateToOneWithWhereWithoutStaffAssignmentsInput = {
    where?: Prisma.DepartmentWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutStaffAssignmentsInput, Prisma.DepartmentUncheckedUpdateWithoutStaffAssignmentsInput>;
};
export type DepartmentUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutStaffAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentCreateWithoutTenantInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    location?: Prisma.LocationCreateNestedOneWithoutDepartmentsInput;
    staffProfiles?: Prisma.StaffProfileCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentUncheckedCreateWithoutTenantInput = {
    id?: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutDepartmentInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutDepartmentInput;
    primaryMemberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutPrimaryDepartmentInput;
};
export type DepartmentCreateOrConnectWithoutTenantInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput>;
};
export type DepartmentCreateManyTenantInputEnvelope = {
    data: Prisma.DepartmentCreateManyTenantInput | Prisma.DepartmentCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type DepartmentUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.DepartmentUpdateWithoutTenantInput, Prisma.DepartmentUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.DepartmentCreateWithoutTenantInput, Prisma.DepartmentUncheckedCreateWithoutTenantInput>;
};
export type DepartmentUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.DepartmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateWithoutTenantInput, Prisma.DepartmentUncheckedUpdateWithoutTenantInput>;
};
export type DepartmentUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.DepartmentScalarWhereInput;
    data: Prisma.XOR<Prisma.DepartmentUpdateManyMutationInput, Prisma.DepartmentUncheckedUpdateManyWithoutTenantInput>;
};
export type DepartmentCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DepartmentUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type DepartmentCreateManyTenantInput = {
    id?: string;
    locationId?: string | null;
    code: string;
    name: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type DepartmentUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    location?: Prisma.LocationUpdateOneWithoutDepartmentsNestedInput;
    staffProfiles?: Prisma.StaffProfileUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfiles?: Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput;
    staffAssignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutDepartmentNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutDepartmentNestedInput;
    primaryMemberships?: Prisma.MembershipUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
    primaryInvites?: Prisma.MembershipInviteUncheckedUpdateManyWithoutPrimaryDepartmentNestedInput;
};
export type DepartmentUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type DepartmentCountOutputType
 */
export type DepartmentCountOutputType = {
    staffProfiles: number;
    staffAssignments: number;
    appointments: number;
    encounters: number;
    primaryMemberships: number;
    primaryInvites: number;
};
export type DepartmentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staffProfiles?: boolean | DepartmentCountOutputTypeCountStaffProfilesArgs;
    staffAssignments?: boolean | DepartmentCountOutputTypeCountStaffAssignmentsArgs;
    appointments?: boolean | DepartmentCountOutputTypeCountAppointmentsArgs;
    encounters?: boolean | DepartmentCountOutputTypeCountEncountersArgs;
    primaryMemberships?: boolean | DepartmentCountOutputTypeCountPrimaryMembershipsArgs;
    primaryInvites?: boolean | DepartmentCountOutputTypeCountPrimaryInvitesArgs;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentCountOutputType
     */
    select?: Prisma.DepartmentCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountStaffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffProfileWhereInput;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountStaffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAssignmentWhereInput;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountEncountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountPrimaryMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipWhereInput;
};
/**
 * DepartmentCountOutputType without action
 */
export type DepartmentCountOutputTypeCountPrimaryInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
};
export type DepartmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.Department$locationArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Department$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Department$staffAssignmentsArgs<ExtArgs>;
    appointments?: boolean | Prisma.Department$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Department$encountersArgs<ExtArgs>;
    primaryMemberships?: boolean | Prisma.Department$primaryMembershipsArgs<ExtArgs>;
    primaryInvites?: boolean | Prisma.Department$primaryInvitesArgs<ExtArgs>;
    _count?: boolean | Prisma.DepartmentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["department"]>;
export type DepartmentSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    locationId?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type DepartmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "locationId" | "code" | "name" | "description" | "isActive" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["department"]>;
export type DepartmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.Department$locationArgs<ExtArgs>;
    staffProfiles?: boolean | Prisma.Department$staffProfilesArgs<ExtArgs>;
    staffAssignments?: boolean | Prisma.Department$staffAssignmentsArgs<ExtArgs>;
    appointments?: boolean | Prisma.Department$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Department$encountersArgs<ExtArgs>;
    primaryMemberships?: boolean | Prisma.Department$primaryMembershipsArgs<ExtArgs>;
    primaryInvites?: boolean | Prisma.Department$primaryInvitesArgs<ExtArgs>;
    _count?: boolean | Prisma.DepartmentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $DepartmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Department";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs> | null;
        staffProfiles: Prisma.$StaffProfilePayload<ExtArgs>[];
        staffAssignments: Prisma.$StaffAssignmentPayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        encounters: Prisma.$EncounterPayload<ExtArgs>[];
        primaryMemberships: Prisma.$MembershipPayload<ExtArgs>[];
        primaryInvites: Prisma.$MembershipInvitePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        locationId: string | null;
        code: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["department"]>;
    composites: {};
};
export type DepartmentGetPayload<S extends boolean | null | undefined | DepartmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DepartmentPayload, S>;
export type DepartmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DepartmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DepartmentCountAggregateInputType | true;
};
export interface DepartmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Department'];
        meta: {
            name: 'Department';
        };
    };
    /**
     * Find zero or one Department that matches the filter.
     * @param {DepartmentFindUniqueArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentFindUniqueArgs>(args: Prisma.SelectSubset<T, DepartmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Department that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentFindUniqueOrThrowArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DepartmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Department that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindFirstArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentFindFirstArgs>(args?: Prisma.SelectSubset<T, DepartmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Department that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindFirstOrThrowArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DepartmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Departments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Departments
     * const departments = await prisma.department.findMany()
     *
     * // Get first 10 Departments
     * const departments = await prisma.department.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const departmentWithIdOnly = await prisma.department.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DepartmentFindManyArgs>(args?: Prisma.SelectSubset<T, DepartmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Department.
     * @param {DepartmentCreateArgs} args - Arguments to create a Department.
     * @example
     * // Create one Department
     * const Department = await prisma.department.create({
     *   data: {
     *     // ... data to create a Department
     *   }
     * })
     *
     */
    create<T extends DepartmentCreateArgs>(args: Prisma.SelectSubset<T, DepartmentCreateArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Departments.
     * @param {DepartmentCreateManyArgs} args - Arguments to create many Departments.
     * @example
     * // Create many Departments
     * const department = await prisma.department.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DepartmentCreateManyArgs>(args?: Prisma.SelectSubset<T, DepartmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Department.
     * @param {DepartmentDeleteArgs} args - Arguments to delete one Department.
     * @example
     * // Delete one Department
     * const Department = await prisma.department.delete({
     *   where: {
     *     // ... filter to delete one Department
     *   }
     * })
     *
     */
    delete<T extends DepartmentDeleteArgs>(args: Prisma.SelectSubset<T, DepartmentDeleteArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Department.
     * @param {DepartmentUpdateArgs} args - Arguments to update one Department.
     * @example
     * // Update one Department
     * const department = await prisma.department.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DepartmentUpdateArgs>(args: Prisma.SelectSubset<T, DepartmentUpdateArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Departments.
     * @param {DepartmentDeleteManyArgs} args - Arguments to filter Departments to delete.
     * @example
     * // Delete a few Departments
     * const { count } = await prisma.department.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DepartmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, DepartmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Departments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Departments
     * const department = await prisma.department.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DepartmentUpdateManyArgs>(args: Prisma.SelectSubset<T, DepartmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Department.
     * @param {DepartmentUpsertArgs} args - Arguments to update or create a Department.
     * @example
     * // Update or create a Department
     * const department = await prisma.department.upsert({
     *   create: {
     *     // ... data to create a Department
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Department we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentUpsertArgs>(args: Prisma.SelectSubset<T, DepartmentUpsertArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Departments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentCountArgs} args - Arguments to filter Departments to count.
     * @example
     * // Count the number of Departments
     * const count = await prisma.department.count({
     *   where: {
     *     // ... the filter for the Departments we want to count
     *   }
     * })
    **/
    count<T extends DepartmentCountArgs>(args?: Prisma.Subset<T, DepartmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DepartmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Department.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentAggregateArgs>(args: Prisma.Subset<T, DepartmentAggregateArgs>): Prisma.PrismaPromise<GetDepartmentAggregateType<T>>;
    /**
     * Group by Department.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends DepartmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DepartmentGroupByArgs['orderBy'];
    } : {
        orderBy?: DepartmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DepartmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Department model
     */
    readonly fields: DepartmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Department.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__DepartmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.Department$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    staffProfiles<T extends Prisma.Department$staffProfilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$staffProfilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    staffAssignments<T extends Prisma.Department$staffAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$staffAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Department$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    encounters<T extends Prisma.Department$encountersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$encountersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryMemberships<T extends Prisma.Department$primaryMembershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$primaryMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    primaryInvites<T extends Prisma.Department$primaryInvitesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Department$primaryInvitesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Department model
 */
export interface DepartmentFieldRefs {
    readonly id: Prisma.FieldRef<"Department", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Department", 'String'>;
    readonly locationId: Prisma.FieldRef<"Department", 'String'>;
    readonly code: Prisma.FieldRef<"Department", 'String'>;
    readonly name: Prisma.FieldRef<"Department", 'String'>;
    readonly description: Prisma.FieldRef<"Department", 'String'>;
    readonly isActive: Prisma.FieldRef<"Department", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Department", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Department", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Department", 'DateTime'>;
}
/**
 * Department findUnique
 */
export type DepartmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Department to fetch.
     */
    where: Prisma.DepartmentWhereUniqueInput;
};
/**
 * Department findUniqueOrThrow
 */
export type DepartmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Department to fetch.
     */
    where: Prisma.DepartmentWhereUniqueInput;
};
/**
 * Department findFirst
 */
export type DepartmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Department to fetch.
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Departments to fetch.
     */
    orderBy?: Prisma.DepartmentOrderByWithRelationInput | Prisma.DepartmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Departments.
     */
    cursor?: Prisma.DepartmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Departments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Departments.
     */
    distinct?: Prisma.DepartmentScalarFieldEnum | Prisma.DepartmentScalarFieldEnum[];
};
/**
 * Department findFirstOrThrow
 */
export type DepartmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Department to fetch.
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Departments to fetch.
     */
    orderBy?: Prisma.DepartmentOrderByWithRelationInput | Prisma.DepartmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Departments.
     */
    cursor?: Prisma.DepartmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Departments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Departments.
     */
    distinct?: Prisma.DepartmentScalarFieldEnum | Prisma.DepartmentScalarFieldEnum[];
};
/**
 * Department findMany
 */
export type DepartmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Departments to fetch.
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Departments to fetch.
     */
    orderBy?: Prisma.DepartmentOrderByWithRelationInput | Prisma.DepartmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Departments.
     */
    cursor?: Prisma.DepartmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Departments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Departments.
     */
    distinct?: Prisma.DepartmentScalarFieldEnum | Prisma.DepartmentScalarFieldEnum[];
};
/**
 * Department create
 */
export type DepartmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Department.
     */
    data: Prisma.XOR<Prisma.DepartmentCreateInput, Prisma.DepartmentUncheckedCreateInput>;
};
/**
 * Department createMany
 */
export type DepartmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Departments.
     */
    data: Prisma.DepartmentCreateManyInput | Prisma.DepartmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Department update
 */
export type DepartmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Department.
     */
    data: Prisma.XOR<Prisma.DepartmentUpdateInput, Prisma.DepartmentUncheckedUpdateInput>;
    /**
     * Choose, which Department to update.
     */
    where: Prisma.DepartmentWhereUniqueInput;
};
/**
 * Department updateMany
 */
export type DepartmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Departments.
     */
    data: Prisma.XOR<Prisma.DepartmentUpdateManyMutationInput, Prisma.DepartmentUncheckedUpdateManyInput>;
    /**
     * Filter which Departments to update
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * Limit how many Departments to update.
     */
    limit?: number;
};
/**
 * Department upsert
 */
export type DepartmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Department to update in case it exists.
     */
    where: Prisma.DepartmentWhereUniqueInput;
    /**
     * In case the Department found by the `where` argument doesn't exist, create a new Department with this data.
     */
    create: Prisma.XOR<Prisma.DepartmentCreateInput, Prisma.DepartmentUncheckedCreateInput>;
    /**
     * In case the Department was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.DepartmentUpdateInput, Prisma.DepartmentUncheckedUpdateInput>;
};
/**
 * Department delete
 */
export type DepartmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Department to delete.
     */
    where: Prisma.DepartmentWhereUniqueInput;
};
/**
 * Department deleteMany
 */
export type DepartmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Departments to delete
     */
    where?: Prisma.DepartmentWhereInput;
    /**
     * Limit how many Departments to delete.
     */
    limit?: number;
};
/**
 * Department.location
 */
export type Department$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Department.staffProfiles
 */
export type Department$staffProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffProfile
     */
    select?: Prisma.StaffProfileSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StaffProfile
     */
    omit?: Prisma.StaffProfileOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StaffProfileInclude<ExtArgs> | null;
    where?: Prisma.StaffProfileWhereInput;
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffProfileScalarFieldEnum | Prisma.StaffProfileScalarFieldEnum[];
};
/**
 * Department.staffAssignments
 */
export type Department$staffAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffAssignment
     */
    select?: Prisma.StaffAssignmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StaffAssignment
     */
    omit?: Prisma.StaffAssignmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StaffAssignmentInclude<ExtArgs> | null;
    where?: Prisma.StaffAssignmentWhereInput;
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffAssignmentScalarFieldEnum | Prisma.StaffAssignmentScalarFieldEnum[];
};
/**
 * Department.appointments
 */
export type Department$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    cursor?: Prisma.AppointmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
/**
 * Department.encounters
 */
export type Department$encountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.EncounterOrderByWithRelationInput | Prisma.EncounterOrderByWithRelationInput[];
    cursor?: Prisma.EncounterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EncounterScalarFieldEnum | Prisma.EncounterScalarFieldEnum[];
};
/**
 * Department.primaryMemberships
 */
export type Department$primaryMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Membership
     */
    select?: Prisma.MembershipSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Membership
     */
    omit?: Prisma.MembershipOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipInclude<ExtArgs> | null;
    where?: Prisma.MembershipWhereInput;
    orderBy?: Prisma.MembershipOrderByWithRelationInput | Prisma.MembershipOrderByWithRelationInput[];
    cursor?: Prisma.MembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipScalarFieldEnum | Prisma.MembershipScalarFieldEnum[];
};
/**
 * Department.primaryInvites
 */
export type Department$primaryInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipInvite
     */
    select?: Prisma.MembershipInviteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MembershipInvite
     */
    omit?: Prisma.MembershipInviteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MembershipInviteInclude<ExtArgs> | null;
    where?: Prisma.MembershipInviteWhereInput;
    orderBy?: Prisma.MembershipInviteOrderByWithRelationInput | Prisma.MembershipInviteOrderByWithRelationInput[];
    cursor?: Prisma.MembershipInviteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipInviteScalarFieldEnum | Prisma.MembershipInviteScalarFieldEnum[];
};
/**
 * Department without action
 */
export type DepartmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Department.d.ts.map