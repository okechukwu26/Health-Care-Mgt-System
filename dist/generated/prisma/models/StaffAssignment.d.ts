import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model StaffAssignment
 *
 */
export type StaffAssignmentModel = runtime.Types.Result.DefaultSelection<Prisma.$StaffAssignmentPayload>;
export type AggregateStaffAssignment = {
    _count: StaffAssignmentCountAggregateOutputType | null;
    _min: StaffAssignmentMinAggregateOutputType | null;
    _max: StaffAssignmentMaxAggregateOutputType | null;
};
export type StaffAssignmentMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    staffProfileId: string | null;
    locationId: string | null;
    departmentId: string | null;
    isPrimary: boolean | null;
    isActive: boolean | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type StaffAssignmentMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    staffProfileId: string | null;
    locationId: string | null;
    departmentId: string | null;
    isPrimary: boolean | null;
    isActive: boolean | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type StaffAssignmentCountAggregateOutputType = {
    id: number;
    tenantId: number;
    staffProfileId: number;
    locationId: number;
    departmentId: number;
    isPrimary: number;
    isActive: number;
    startDate: number;
    endDate: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type StaffAssignmentMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    staffProfileId?: true;
    locationId?: true;
    departmentId?: true;
    isPrimary?: true;
    isActive?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type StaffAssignmentMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    staffProfileId?: true;
    locationId?: true;
    departmentId?: true;
    isPrimary?: true;
    isActive?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type StaffAssignmentCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    staffProfileId?: true;
    locationId?: true;
    departmentId?: true;
    isPrimary?: true;
    isActive?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type StaffAssignmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StaffAssignment to aggregate.
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffAssignments to fetch.
     */
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned StaffAssignments
    **/
    _count?: true | StaffAssignmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: StaffAssignmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: StaffAssignmentMaxAggregateInputType;
};
export type GetStaffAssignmentAggregateType<T extends StaffAssignmentAggregateArgs> = {
    [P in keyof T & keyof AggregateStaffAssignment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStaffAssignment[P]> : Prisma.GetScalarType<T[P], AggregateStaffAssignment[P]>;
};
export type StaffAssignmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAssignmentWhereInput;
    orderBy?: Prisma.StaffAssignmentOrderByWithAggregationInput | Prisma.StaffAssignmentOrderByWithAggregationInput[];
    by: Prisma.StaffAssignmentScalarFieldEnum[] | Prisma.StaffAssignmentScalarFieldEnum;
    having?: Prisma.StaffAssignmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StaffAssignmentCountAggregateInputType | true;
    _min?: StaffAssignmentMinAggregateInputType;
    _max?: StaffAssignmentMaxAggregateInputType;
};
export type StaffAssignmentGroupByOutputType = {
    id: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId: string | null;
    isPrimary: boolean;
    isActive: boolean;
    startDate: Date;
    endDate: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: StaffAssignmentCountAggregateOutputType | null;
    _min: StaffAssignmentMinAggregateOutputType | null;
    _max: StaffAssignmentMaxAggregateOutputType | null;
};
export type GetStaffAssignmentGroupByPayload<T extends StaffAssignmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StaffAssignmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StaffAssignmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StaffAssignmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StaffAssignmentGroupByOutputType[P]>;
}>>;
export type StaffAssignmentWhereInput = {
    AND?: Prisma.StaffAssignmentWhereInput | Prisma.StaffAssignmentWhereInput[];
    OR?: Prisma.StaffAssignmentWhereInput[];
    NOT?: Prisma.StaffAssignmentWhereInput | Prisma.StaffAssignmentWhereInput[];
    id?: Prisma.StringFilter<"StaffAssignment"> | string;
    tenantId?: Prisma.StringFilter<"StaffAssignment"> | string;
    staffProfileId?: Prisma.StringFilter<"StaffAssignment"> | string;
    locationId?: Prisma.StringFilter<"StaffAssignment"> | string;
    departmentId?: Prisma.StringNullableFilter<"StaffAssignment"> | string | null;
    isPrimary?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    isActive?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    startDate?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    endDate?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    staffProfile?: Prisma.XOR<Prisma.StaffProfileScalarRelationFilter, Prisma.StaffProfileWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
};
export type StaffAssignmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    staffProfileId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    staffProfile?: Prisma.StaffProfileOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    department?: Prisma.DepartmentOrderByWithRelationInput;
    _relevance?: Prisma.StaffAssignmentOrderByRelevanceInput;
};
export type StaffAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.StaffAssignmentWhereInput | Prisma.StaffAssignmentWhereInput[];
    OR?: Prisma.StaffAssignmentWhereInput[];
    NOT?: Prisma.StaffAssignmentWhereInput | Prisma.StaffAssignmentWhereInput[];
    tenantId?: Prisma.StringFilter<"StaffAssignment"> | string;
    staffProfileId?: Prisma.StringFilter<"StaffAssignment"> | string;
    locationId?: Prisma.StringFilter<"StaffAssignment"> | string;
    departmentId?: Prisma.StringNullableFilter<"StaffAssignment"> | string | null;
    isPrimary?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    isActive?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    startDate?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    endDate?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    staffProfile?: Prisma.XOR<Prisma.StaffProfileScalarRelationFilter, Prisma.StaffProfileWhereInput>;
    location?: Prisma.XOR<Prisma.LocationScalarRelationFilter, Prisma.LocationWhereInput>;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
}, "id">;
export type StaffAssignmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    staffProfileId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.StaffAssignmentCountOrderByAggregateInput;
    _max?: Prisma.StaffAssignmentMaxOrderByAggregateInput;
    _min?: Prisma.StaffAssignmentMinOrderByAggregateInput;
};
export type StaffAssignmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.StaffAssignmentScalarWhereWithAggregatesInput | Prisma.StaffAssignmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.StaffAssignmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StaffAssignmentScalarWhereWithAggregatesInput | Prisma.StaffAssignmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"StaffAssignment"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"StaffAssignment"> | string;
    staffProfileId?: Prisma.StringWithAggregatesFilter<"StaffAssignment"> | string;
    locationId?: Prisma.StringWithAggregatesFilter<"StaffAssignment"> | string;
    departmentId?: Prisma.StringNullableWithAggregatesFilter<"StaffAssignment"> | string | null;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"StaffAssignment"> | boolean;
    isActive?: Prisma.BoolWithAggregatesFilter<"StaffAssignment"> | boolean;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"StaffAssignment"> | Date | string;
    endDate?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffAssignment"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StaffAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"StaffAssignment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffAssignment"> | Date | string | null;
};
export type StaffAssignmentCreateInput = {
    id?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffAssignmentsInput;
    staffProfile: Prisma.StaffProfileCreateNestedOneWithoutAssignmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutStaffAssignmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffAssignmentsInput;
};
export type StaffAssignmentUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneRequiredWithoutAssignmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffAssignmentsNestedInput;
};
export type StaffAssignmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentCreateManyInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentListRelationFilter = {
    every?: Prisma.StaffAssignmentWhereInput;
    some?: Prisma.StaffAssignmentWhereInput;
    none?: Prisma.StaffAssignmentWhereInput;
};
export type StaffAssignmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StaffAssignmentOrderByRelevanceInput = {
    fields: Prisma.StaffAssignmentOrderByRelevanceFieldEnum | Prisma.StaffAssignmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type StaffAssignmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    staffProfileId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffAssignmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    staffProfileId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffAssignmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    staffProfileId?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffAssignmentCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput> | Prisma.StaffAssignmentCreateWithoutDepartmentInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput | Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.StaffAssignmentCreateManyDepartmentInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput> | Prisma.StaffAssignmentCreateWithoutDepartmentInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput | Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.StaffAssignmentCreateManyDepartmentInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput> | Prisma.StaffAssignmentCreateWithoutDepartmentInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput | Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.StaffAssignmentCreateManyDepartmentInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutDepartmentInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput> | Prisma.StaffAssignmentCreateWithoutDepartmentInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput | Prisma.StaffAssignmentCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.StaffAssignmentCreateManyDepartmentInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutDepartmentInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput> | Prisma.StaffAssignmentCreateWithoutLocationInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput | Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.StaffAssignmentCreateManyLocationInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput> | Prisma.StaffAssignmentCreateWithoutLocationInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput | Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.StaffAssignmentCreateManyLocationInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput> | Prisma.StaffAssignmentCreateWithoutLocationInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput | Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.StaffAssignmentCreateManyLocationInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutLocationInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput> | Prisma.StaffAssignmentCreateWithoutLocationInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput | Prisma.StaffAssignmentCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutLocationInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.StaffAssignmentCreateManyLocationInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutLocationInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutLocationInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentCreateNestedManyWithoutStaffProfileInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput> | Prisma.StaffAssignmentCreateWithoutStaffProfileInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput | Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput[];
    createMany?: Prisma.StaffAssignmentCreateManyStaffProfileInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput> | Prisma.StaffAssignmentCreateWithoutStaffProfileInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput | Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput[];
    createMany?: Prisma.StaffAssignmentCreateManyStaffProfileInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUpdateManyWithoutStaffProfileNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput> | Prisma.StaffAssignmentCreateWithoutStaffProfileInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput | Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutStaffProfileInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutStaffProfileInput[];
    createMany?: Prisma.StaffAssignmentCreateManyStaffProfileInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutStaffProfileInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutStaffProfileInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutStaffProfileInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutStaffProfileInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput> | Prisma.StaffAssignmentCreateWithoutStaffProfileInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput | Prisma.StaffAssignmentCreateOrConnectWithoutStaffProfileInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutStaffProfileInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutStaffProfileInput[];
    createMany?: Prisma.StaffAssignmentCreateManyStaffProfileInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutStaffProfileInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutStaffProfileInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutStaffProfileInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutStaffProfileInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput> | Prisma.StaffAssignmentCreateWithoutTenantInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput | Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.StaffAssignmentCreateManyTenantInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput> | Prisma.StaffAssignmentCreateWithoutTenantInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput | Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.StaffAssignmentCreateManyTenantInputEnvelope;
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
};
export type StaffAssignmentUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput> | Prisma.StaffAssignmentCreateWithoutTenantInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput | Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.StaffAssignmentCreateManyTenantInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutTenantInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput> | Prisma.StaffAssignmentCreateWithoutTenantInput[] | Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput | Prisma.StaffAssignmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.StaffAssignmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.StaffAssignmentCreateManyTenantInputEnvelope;
    set?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    disconnect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    delete?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    connect?: Prisma.StaffAssignmentWhereUniqueInput | Prisma.StaffAssignmentWhereUniqueInput[];
    update?: Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.StaffAssignmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.StaffAssignmentUpdateManyWithWhereWithoutTenantInput | Prisma.StaffAssignmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
};
export type StaffAssignmentCreateWithoutDepartmentInput = {
    id?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffAssignmentsInput;
    staffProfile: Prisma.StaffProfileCreateNestedOneWithoutAssignmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutStaffAssignmentsInput;
};
export type StaffAssignmentUncheckedCreateWithoutDepartmentInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentCreateOrConnectWithoutDepartmentInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput>;
};
export type StaffAssignmentCreateManyDepartmentInputEnvelope = {
    data: Prisma.StaffAssignmentCreateManyDepartmentInput | Prisma.StaffAssignmentCreateManyDepartmentInput[];
    skipDuplicates?: boolean;
};
export type StaffAssignmentUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedUpdateWithoutDepartmentInput>;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedCreateWithoutDepartmentInput>;
};
export type StaffAssignmentUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutDepartmentInput, Prisma.StaffAssignmentUncheckedUpdateWithoutDepartmentInput>;
};
export type StaffAssignmentUpdateManyWithWhereWithoutDepartmentInput = {
    where: Prisma.StaffAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateManyMutationInput, Prisma.StaffAssignmentUncheckedUpdateManyWithoutDepartmentInput>;
};
export type StaffAssignmentScalarWhereInput = {
    AND?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
    OR?: Prisma.StaffAssignmentScalarWhereInput[];
    NOT?: Prisma.StaffAssignmentScalarWhereInput | Prisma.StaffAssignmentScalarWhereInput[];
    id?: Prisma.StringFilter<"StaffAssignment"> | string;
    tenantId?: Prisma.StringFilter<"StaffAssignment"> | string;
    staffProfileId?: Prisma.StringFilter<"StaffAssignment"> | string;
    locationId?: Prisma.StringFilter<"StaffAssignment"> | string;
    departmentId?: Prisma.StringNullableFilter<"StaffAssignment"> | string | null;
    isPrimary?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    isActive?: Prisma.BoolFilter<"StaffAssignment"> | boolean;
    startDate?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    endDate?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAssignment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffAssignment"> | Date | string | null;
};
export type StaffAssignmentCreateWithoutLocationInput = {
    id?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffAssignmentsInput;
    staffProfile: Prisma.StaffProfileCreateNestedOneWithoutAssignmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffAssignmentsInput;
};
export type StaffAssignmentUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentCreateOrConnectWithoutLocationInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput>;
};
export type StaffAssignmentCreateManyLocationInputEnvelope = {
    data: Prisma.StaffAssignmentCreateManyLocationInput | Prisma.StaffAssignmentCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type StaffAssignmentUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutLocationInput, Prisma.StaffAssignmentUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutLocationInput, Prisma.StaffAssignmentUncheckedCreateWithoutLocationInput>;
};
export type StaffAssignmentUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutLocationInput, Prisma.StaffAssignmentUncheckedUpdateWithoutLocationInput>;
};
export type StaffAssignmentUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.StaffAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateManyMutationInput, Prisma.StaffAssignmentUncheckedUpdateManyWithoutLocationInput>;
};
export type StaffAssignmentCreateWithoutStaffProfileInput = {
    id?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffAssignmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutStaffAssignmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffAssignmentsInput;
};
export type StaffAssignmentUncheckedCreateWithoutStaffProfileInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentCreateOrConnectWithoutStaffProfileInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput>;
};
export type StaffAssignmentCreateManyStaffProfileInputEnvelope = {
    data: Prisma.StaffAssignmentCreateManyStaffProfileInput | Prisma.StaffAssignmentCreateManyStaffProfileInput[];
    skipDuplicates?: boolean;
};
export type StaffAssignmentUpsertWithWhereUniqueWithoutStaffProfileInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedUpdateWithoutStaffProfileInput>;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedCreateWithoutStaffProfileInput>;
};
export type StaffAssignmentUpdateWithWhereUniqueWithoutStaffProfileInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutStaffProfileInput, Prisma.StaffAssignmentUncheckedUpdateWithoutStaffProfileInput>;
};
export type StaffAssignmentUpdateManyWithWhereWithoutStaffProfileInput = {
    where: Prisma.StaffAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateManyMutationInput, Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileInput>;
};
export type StaffAssignmentCreateWithoutTenantInput = {
    id?: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    staffProfile: Prisma.StaffProfileCreateNestedOneWithoutAssignmentsInput;
    location: Prisma.LocationCreateNestedOneWithoutStaffAssignmentsInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffAssignmentsInput;
};
export type StaffAssignmentUncheckedCreateWithoutTenantInput = {
    id?: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentCreateOrConnectWithoutTenantInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput>;
};
export type StaffAssignmentCreateManyTenantInputEnvelope = {
    data: Prisma.StaffAssignmentCreateManyTenantInput | Prisma.StaffAssignmentCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type StaffAssignmentUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutTenantInput, Prisma.StaffAssignmentUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.StaffAssignmentCreateWithoutTenantInput, Prisma.StaffAssignmentUncheckedCreateWithoutTenantInput>;
};
export type StaffAssignmentUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.StaffAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateWithoutTenantInput, Prisma.StaffAssignmentUncheckedUpdateWithoutTenantInput>;
};
export type StaffAssignmentUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.StaffAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateManyMutationInput, Prisma.StaffAssignmentUncheckedUpdateManyWithoutTenantInput>;
};
export type StaffAssignmentCreateManyDepartmentInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneRequiredWithoutAssignmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
};
export type StaffAssignmentUncheckedUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentUncheckedUpdateManyWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    staffProfileId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    staffProfile?: Prisma.StaffProfileUpdateOneRequiredWithoutAssignmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffAssignmentsNestedInput;
};
export type StaffAssignmentUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentCreateManyStaffProfileInput = {
    id?: string;
    tenantId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateWithoutStaffProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffAssignmentsNestedInput;
};
export type StaffAssignmentUncheckedUpdateWithoutStaffProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentUncheckedUpdateManyWithoutStaffProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentCreateManyTenantInput = {
    id?: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string | null;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: Date | string;
    endDate?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffAssignmentUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    staffProfile?: Prisma.StaffProfileUpdateOneRequiredWithoutAssignmentsNestedInput;
    location?: Prisma.LocationUpdateOneRequiredWithoutStaffAssignmentsNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffAssignmentsNestedInput;
};
export type StaffAssignmentUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffProfileId?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffAssignmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    staffProfileId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    staffProfile?: boolean | Prisma.StaffProfileDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.StaffAssignment$departmentArgs<ExtArgs>;
}, ExtArgs["result"]["staffAssignment"]>;
export type StaffAssignmentSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    staffProfileId?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    isPrimary?: boolean;
    isActive?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type StaffAssignmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "staffProfileId" | "locationId" | "departmentId" | "isPrimary" | "isActive" | "startDate" | "endDate" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["staffAssignment"]>;
export type StaffAssignmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    staffProfile?: boolean | Prisma.StaffProfileDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.LocationDefaultArgs<ExtArgs>;
    department?: boolean | Prisma.StaffAssignment$departmentArgs<ExtArgs>;
};
export type $StaffAssignmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StaffAssignment";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        staffProfile: Prisma.$StaffProfilePayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs>;
        department: Prisma.$DepartmentPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        staffProfileId: string;
        locationId: string;
        departmentId: string | null;
        isPrimary: boolean;
        isActive: boolean;
        startDate: Date;
        endDate: Date | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["staffAssignment"]>;
    composites: {};
};
export type StaffAssignmentGetPayload<S extends boolean | null | undefined | StaffAssignmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload, S>;
export type StaffAssignmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StaffAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StaffAssignmentCountAggregateInputType | true;
};
export interface StaffAssignmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StaffAssignment'];
        meta: {
            name: 'StaffAssignment';
        };
    };
    /**
     * Find zero or one StaffAssignment that matches the filter.
     * @param {StaffAssignmentFindUniqueArgs} args - Arguments to find a StaffAssignment
     * @example
     * // Get one StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StaffAssignmentFindUniqueArgs>(args: Prisma.SelectSubset<T, StaffAssignmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one StaffAssignment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StaffAssignmentFindUniqueOrThrowArgs} args - Arguments to find a StaffAssignment
     * @example
     * // Get one StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StaffAssignmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StaffAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StaffAssignment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentFindFirstArgs} args - Arguments to find a StaffAssignment
     * @example
     * // Get one StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StaffAssignmentFindFirstArgs>(args?: Prisma.SelectSubset<T, StaffAssignmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StaffAssignment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentFindFirstOrThrowArgs} args - Arguments to find a StaffAssignment
     * @example
     * // Get one StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StaffAssignmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StaffAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more StaffAssignments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StaffAssignments
     * const staffAssignments = await prisma.staffAssignment.findMany()
     *
     * // Get first 10 StaffAssignments
     * const staffAssignments = await prisma.staffAssignment.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const staffAssignmentWithIdOnly = await prisma.staffAssignment.findMany({ select: { id: true } })
     *
     */
    findMany<T extends StaffAssignmentFindManyArgs>(args?: Prisma.SelectSubset<T, StaffAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a StaffAssignment.
     * @param {StaffAssignmentCreateArgs} args - Arguments to create a StaffAssignment.
     * @example
     * // Create one StaffAssignment
     * const StaffAssignment = await prisma.staffAssignment.create({
     *   data: {
     *     // ... data to create a StaffAssignment
     *   }
     * })
     *
     */
    create<T extends StaffAssignmentCreateArgs>(args: Prisma.SelectSubset<T, StaffAssignmentCreateArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many StaffAssignments.
     * @param {StaffAssignmentCreateManyArgs} args - Arguments to create many StaffAssignments.
     * @example
     * // Create many StaffAssignments
     * const staffAssignment = await prisma.staffAssignment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends StaffAssignmentCreateManyArgs>(args?: Prisma.SelectSubset<T, StaffAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a StaffAssignment.
     * @param {StaffAssignmentDeleteArgs} args - Arguments to delete one StaffAssignment.
     * @example
     * // Delete one StaffAssignment
     * const StaffAssignment = await prisma.staffAssignment.delete({
     *   where: {
     *     // ... filter to delete one StaffAssignment
     *   }
     * })
     *
     */
    delete<T extends StaffAssignmentDeleteArgs>(args: Prisma.SelectSubset<T, StaffAssignmentDeleteArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one StaffAssignment.
     * @param {StaffAssignmentUpdateArgs} args - Arguments to update one StaffAssignment.
     * @example
     * // Update one StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends StaffAssignmentUpdateArgs>(args: Prisma.SelectSubset<T, StaffAssignmentUpdateArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more StaffAssignments.
     * @param {StaffAssignmentDeleteManyArgs} args - Arguments to filter StaffAssignments to delete.
     * @example
     * // Delete a few StaffAssignments
     * const { count } = await prisma.staffAssignment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends StaffAssignmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, StaffAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more StaffAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StaffAssignments
     * const staffAssignment = await prisma.staffAssignment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends StaffAssignmentUpdateManyArgs>(args: Prisma.SelectSubset<T, StaffAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one StaffAssignment.
     * @param {StaffAssignmentUpsertArgs} args - Arguments to update or create a StaffAssignment.
     * @example
     * // Update or create a StaffAssignment
     * const staffAssignment = await prisma.staffAssignment.upsert({
     *   create: {
     *     // ... data to create a StaffAssignment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StaffAssignment we want to update
     *   }
     * })
     */
    upsert<T extends StaffAssignmentUpsertArgs>(args: Prisma.SelectSubset<T, StaffAssignmentUpsertArgs<ExtArgs>>): Prisma.Prisma__StaffAssignmentClient<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of StaffAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentCountArgs} args - Arguments to filter StaffAssignments to count.
     * @example
     * // Count the number of StaffAssignments
     * const count = await prisma.staffAssignment.count({
     *   where: {
     *     // ... the filter for the StaffAssignments we want to count
     *   }
     * })
    **/
    count<T extends StaffAssignmentCountArgs>(args?: Prisma.Subset<T, StaffAssignmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StaffAssignmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a StaffAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StaffAssignmentAggregateArgs>(args: Prisma.Subset<T, StaffAssignmentAggregateArgs>): Prisma.PrismaPromise<GetStaffAssignmentAggregateType<T>>;
    /**
     * Group by StaffAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAssignmentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends StaffAssignmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StaffAssignmentGroupByArgs['orderBy'];
    } : {
        orderBy?: StaffAssignmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StaffAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the StaffAssignment model
     */
    readonly fields: StaffAssignmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for StaffAssignment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__StaffAssignmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    staffProfile<T extends Prisma.StaffProfileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffProfileDefaultArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.LocationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LocationDefaultArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    department<T extends Prisma.StaffAssignment$departmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffAssignment$departmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the StaffAssignment model
 */
export interface StaffAssignmentFieldRefs {
    readonly id: Prisma.FieldRef<"StaffAssignment", 'String'>;
    readonly tenantId: Prisma.FieldRef<"StaffAssignment", 'String'>;
    readonly staffProfileId: Prisma.FieldRef<"StaffAssignment", 'String'>;
    readonly locationId: Prisma.FieldRef<"StaffAssignment", 'String'>;
    readonly departmentId: Prisma.FieldRef<"StaffAssignment", 'String'>;
    readonly isPrimary: Prisma.FieldRef<"StaffAssignment", 'Boolean'>;
    readonly isActive: Prisma.FieldRef<"StaffAssignment", 'Boolean'>;
    readonly startDate: Prisma.FieldRef<"StaffAssignment", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"StaffAssignment", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"StaffAssignment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"StaffAssignment", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"StaffAssignment", 'DateTime'>;
}
/**
 * StaffAssignment findUnique
 */
export type StaffAssignmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffAssignment to fetch.
     */
    where: Prisma.StaffAssignmentWhereUniqueInput;
};
/**
 * StaffAssignment findUniqueOrThrow
 */
export type StaffAssignmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffAssignment to fetch.
     */
    where: Prisma.StaffAssignmentWhereUniqueInput;
};
/**
 * StaffAssignment findFirst
 */
export type StaffAssignmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffAssignment to fetch.
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffAssignments to fetch.
     */
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StaffAssignments.
     */
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffAssignments.
     */
    distinct?: Prisma.StaffAssignmentScalarFieldEnum | Prisma.StaffAssignmentScalarFieldEnum[];
};
/**
 * StaffAssignment findFirstOrThrow
 */
export type StaffAssignmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffAssignment to fetch.
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffAssignments to fetch.
     */
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StaffAssignments.
     */
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffAssignments.
     */
    distinct?: Prisma.StaffAssignmentScalarFieldEnum | Prisma.StaffAssignmentScalarFieldEnum[];
};
/**
 * StaffAssignment findMany
 */
export type StaffAssignmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffAssignments to fetch.
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffAssignments to fetch.
     */
    orderBy?: Prisma.StaffAssignmentOrderByWithRelationInput | Prisma.StaffAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing StaffAssignments.
     */
    cursor?: Prisma.StaffAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffAssignments.
     */
    distinct?: Prisma.StaffAssignmentScalarFieldEnum | Prisma.StaffAssignmentScalarFieldEnum[];
};
/**
 * StaffAssignment create
 */
export type StaffAssignmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a StaffAssignment.
     */
    data: Prisma.XOR<Prisma.StaffAssignmentCreateInput, Prisma.StaffAssignmentUncheckedCreateInput>;
};
/**
 * StaffAssignment createMany
 */
export type StaffAssignmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many StaffAssignments.
     */
    data: Prisma.StaffAssignmentCreateManyInput | Prisma.StaffAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * StaffAssignment update
 */
export type StaffAssignmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a StaffAssignment.
     */
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateInput, Prisma.StaffAssignmentUncheckedUpdateInput>;
    /**
     * Choose, which StaffAssignment to update.
     */
    where: Prisma.StaffAssignmentWhereUniqueInput;
};
/**
 * StaffAssignment updateMany
 */
export type StaffAssignmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update StaffAssignments.
     */
    data: Prisma.XOR<Prisma.StaffAssignmentUpdateManyMutationInput, Prisma.StaffAssignmentUncheckedUpdateManyInput>;
    /**
     * Filter which StaffAssignments to update
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * Limit how many StaffAssignments to update.
     */
    limit?: number;
};
/**
 * StaffAssignment upsert
 */
export type StaffAssignmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the StaffAssignment to update in case it exists.
     */
    where: Prisma.StaffAssignmentWhereUniqueInput;
    /**
     * In case the StaffAssignment found by the `where` argument doesn't exist, create a new StaffAssignment with this data.
     */
    create: Prisma.XOR<Prisma.StaffAssignmentCreateInput, Prisma.StaffAssignmentUncheckedCreateInput>;
    /**
     * In case the StaffAssignment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.StaffAssignmentUpdateInput, Prisma.StaffAssignmentUncheckedUpdateInput>;
};
/**
 * StaffAssignment delete
 */
export type StaffAssignmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which StaffAssignment to delete.
     */
    where: Prisma.StaffAssignmentWhereUniqueInput;
};
/**
 * StaffAssignment deleteMany
 */
export type StaffAssignmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StaffAssignments to delete
     */
    where?: Prisma.StaffAssignmentWhereInput;
    /**
     * Limit how many StaffAssignments to delete.
     */
    limit?: number;
};
/**
 * StaffAssignment.department
 */
export type StaffAssignment$departmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * StaffAssignment without action
 */
export type StaffAssignmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=StaffAssignment.d.ts.map