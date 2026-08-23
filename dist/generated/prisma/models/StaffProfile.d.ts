import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model StaffProfile
 *
 */
export type StaffProfileModel = runtime.Types.Result.DefaultSelection<Prisma.$StaffProfilePayload>;
export type AggregateStaffProfile = {
    _count: StaffProfileCountAggregateOutputType | null;
    _min: StaffProfileMinAggregateOutputType | null;
    _max: StaffProfileMaxAggregateOutputType | null;
};
export type StaffProfileMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    membershipId: string | null;
    employeeNo: string | null;
    locationId: string | null;
    departmentId: string | null;
    jobTitle: string | null;
    specialty: string | null;
    licenseNumber: string | null;
    employmentType: string | null;
    hireDate: Date | null;
    terminationDate: Date | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type StaffProfileMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    membershipId: string | null;
    employeeNo: string | null;
    locationId: string | null;
    departmentId: string | null;
    jobTitle: string | null;
    specialty: string | null;
    licenseNumber: string | null;
    employmentType: string | null;
    hireDate: Date | null;
    terminationDate: Date | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type StaffProfileCountAggregateOutputType = {
    id: number;
    tenantId: number;
    membershipId: number;
    employeeNo: number;
    locationId: number;
    departmentId: number;
    jobTitle: number;
    specialty: number;
    licenseNumber: number;
    employmentType: number;
    hireDate: number;
    terminationDate: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type StaffProfileMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    membershipId?: true;
    employeeNo?: true;
    locationId?: true;
    departmentId?: true;
    jobTitle?: true;
    specialty?: true;
    licenseNumber?: true;
    employmentType?: true;
    hireDate?: true;
    terminationDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type StaffProfileMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    membershipId?: true;
    employeeNo?: true;
    locationId?: true;
    departmentId?: true;
    jobTitle?: true;
    specialty?: true;
    licenseNumber?: true;
    employmentType?: true;
    hireDate?: true;
    terminationDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type StaffProfileCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    membershipId?: true;
    employeeNo?: true;
    locationId?: true;
    departmentId?: true;
    jobTitle?: true;
    specialty?: true;
    licenseNumber?: true;
    employmentType?: true;
    hireDate?: true;
    terminationDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type StaffProfileAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StaffProfile to aggregate.
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffProfiles to fetch.
     */
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned StaffProfiles
    **/
    _count?: true | StaffProfileCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: StaffProfileMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: StaffProfileMaxAggregateInputType;
};
export type GetStaffProfileAggregateType<T extends StaffProfileAggregateArgs> = {
    [P in keyof T & keyof AggregateStaffProfile]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStaffProfile[P]> : Prisma.GetScalarType<T[P], AggregateStaffProfile[P]>;
};
export type StaffProfileGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffProfileWhereInput;
    orderBy?: Prisma.StaffProfileOrderByWithAggregationInput | Prisma.StaffProfileOrderByWithAggregationInput[];
    by: Prisma.StaffProfileScalarFieldEnum[] | Prisma.StaffProfileScalarFieldEnum;
    having?: Prisma.StaffProfileScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StaffProfileCountAggregateInputType | true;
    _min?: StaffProfileMinAggregateInputType;
    _max?: StaffProfileMaxAggregateInputType;
};
export type StaffProfileGroupByOutputType = {
    id: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId: string | null;
    departmentId: string | null;
    jobTitle: string | null;
    specialty: string | null;
    licenseNumber: string | null;
    employmentType: string | null;
    hireDate: Date | null;
    terminationDate: Date | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: StaffProfileCountAggregateOutputType | null;
    _min: StaffProfileMinAggregateOutputType | null;
    _max: StaffProfileMaxAggregateOutputType | null;
};
export type GetStaffProfileGroupByPayload<T extends StaffProfileGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StaffProfileGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StaffProfileGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StaffProfileGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StaffProfileGroupByOutputType[P]>;
}>>;
export type StaffProfileWhereInput = {
    AND?: Prisma.StaffProfileWhereInput | Prisma.StaffProfileWhereInput[];
    OR?: Prisma.StaffProfileWhereInput[];
    NOT?: Prisma.StaffProfileWhereInput | Prisma.StaffProfileWhereInput[];
    id?: Prisma.StringFilter<"StaffProfile"> | string;
    tenantId?: Prisma.StringFilter<"StaffProfile"> | string;
    membershipId?: Prisma.StringFilter<"StaffProfile"> | string;
    employeeNo?: Prisma.StringFilter<"StaffProfile"> | string;
    locationId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    departmentId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    jobTitle?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    specialty?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    licenseNumber?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    employmentType?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    hireDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    terminationDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"StaffProfile"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    membership?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    assignments?: Prisma.StaffAssignmentListRelationFilter;
};
export type StaffProfileOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    employeeNo?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    jobTitle?: Prisma.SortOrderInput | Prisma.SortOrder;
    specialty?: Prisma.SortOrderInput | Prisma.SortOrder;
    licenseNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    employmentType?: Prisma.SortOrderInput | Prisma.SortOrder;
    hireDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    terminationDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    membership?: Prisma.MembershipOrderByWithRelationInput;
    location?: Prisma.LocationOrderByWithRelationInput;
    department?: Prisma.DepartmentOrderByWithRelationInput;
    assignments?: Prisma.StaffAssignmentOrderByRelationAggregateInput;
    _relevance?: Prisma.StaffProfileOrderByRelevanceInput;
};
export type StaffProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    membershipId?: string;
    tenantId_employeeNo?: Prisma.StaffProfileTenantIdEmployeeNoCompoundUniqueInput;
    AND?: Prisma.StaffProfileWhereInput | Prisma.StaffProfileWhereInput[];
    OR?: Prisma.StaffProfileWhereInput[];
    NOT?: Prisma.StaffProfileWhereInput | Prisma.StaffProfileWhereInput[];
    tenantId?: Prisma.StringFilter<"StaffProfile"> | string;
    employeeNo?: Prisma.StringFilter<"StaffProfile"> | string;
    locationId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    departmentId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    jobTitle?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    specialty?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    licenseNumber?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    employmentType?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    hireDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    terminationDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"StaffProfile"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    membership?: Prisma.XOR<Prisma.MembershipScalarRelationFilter, Prisma.MembershipWhereInput>;
    location?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    assignments?: Prisma.StaffAssignmentListRelationFilter;
}, "id" | "membershipId" | "tenantId_employeeNo">;
export type StaffProfileOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    employeeNo?: Prisma.SortOrder;
    locationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    jobTitle?: Prisma.SortOrderInput | Prisma.SortOrder;
    specialty?: Prisma.SortOrderInput | Prisma.SortOrder;
    licenseNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    employmentType?: Prisma.SortOrderInput | Prisma.SortOrder;
    hireDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    terminationDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.StaffProfileCountOrderByAggregateInput;
    _max?: Prisma.StaffProfileMaxOrderByAggregateInput;
    _min?: Prisma.StaffProfileMinOrderByAggregateInput;
};
export type StaffProfileScalarWhereWithAggregatesInput = {
    AND?: Prisma.StaffProfileScalarWhereWithAggregatesInput | Prisma.StaffProfileScalarWhereWithAggregatesInput[];
    OR?: Prisma.StaffProfileScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StaffProfileScalarWhereWithAggregatesInput | Prisma.StaffProfileScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"StaffProfile"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"StaffProfile"> | string;
    membershipId?: Prisma.StringWithAggregatesFilter<"StaffProfile"> | string;
    employeeNo?: Prisma.StringWithAggregatesFilter<"StaffProfile"> | string;
    locationId?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    departmentId?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    jobTitle?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    specialty?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    licenseNumber?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    employmentType?: Prisma.StringNullableWithAggregatesFilter<"StaffProfile"> | string | null;
    hireDate?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffProfile"> | Date | string | null;
    terminationDate?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffProfile"> | Date | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"StaffProfile"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StaffProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"StaffProfile"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffProfile"> | Date | string | null;
};
export type StaffProfileCreateInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffProfilesInput;
    membership: Prisma.MembershipCreateNestedOneWithoutStaffProfileInput;
    location?: Prisma.LocationCreateNestedOneWithoutStaffProfilesInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffProfilesInput;
    assignments?: Prisma.StaffAssignmentCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffProfilesNestedInput;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutStaffProfileNestedInput;
    location?: Prisma.LocationUpdateOneWithoutStaffProfilesNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffProfilesNestedInput;
    assignments?: Prisma.StaffAssignmentUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileCreateManyInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffProfileUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffProfileUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffProfileNullableScalarRelationFilter = {
    is?: Prisma.StaffProfileWhereInput | null;
    isNot?: Prisma.StaffProfileWhereInput | null;
};
export type StaffProfileListRelationFilter = {
    every?: Prisma.StaffProfileWhereInput;
    some?: Prisma.StaffProfileWhereInput;
    none?: Prisma.StaffProfileWhereInput;
};
export type StaffProfileOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StaffProfileOrderByRelevanceInput = {
    fields: Prisma.StaffProfileOrderByRelevanceFieldEnum | Prisma.StaffProfileOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type StaffProfileTenantIdEmployeeNoCompoundUniqueInput = {
    tenantId: string;
    employeeNo: string;
};
export type StaffProfileCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    employeeNo?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    jobTitle?: Prisma.SortOrder;
    specialty?: Prisma.SortOrder;
    licenseNumber?: Prisma.SortOrder;
    employmentType?: Prisma.SortOrder;
    hireDate?: Prisma.SortOrder;
    terminationDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffProfileMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    employeeNo?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    jobTitle?: Prisma.SortOrder;
    specialty?: Prisma.SortOrder;
    licenseNumber?: Prisma.SortOrder;
    employmentType?: Prisma.SortOrder;
    hireDate?: Prisma.SortOrder;
    terminationDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffProfileMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    employeeNo?: Prisma.SortOrder;
    locationId?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    jobTitle?: Prisma.SortOrder;
    specialty?: Prisma.SortOrder;
    licenseNumber?: Prisma.SortOrder;
    employmentType?: Prisma.SortOrder;
    hireDate?: Prisma.SortOrder;
    terminationDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type StaffProfileScalarRelationFilter = {
    is?: Prisma.StaffProfileWhereInput;
    isNot?: Prisma.StaffProfileWhereInput;
};
export type StaffProfileCreateNestedOneWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutMembershipInput;
    connect?: Prisma.StaffProfileWhereUniqueInput;
};
export type StaffProfileUncheckedCreateNestedOneWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutMembershipInput;
    connect?: Prisma.StaffProfileWhereUniqueInput;
};
export type StaffProfileUpdateOneWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutMembershipInput;
    upsert?: Prisma.StaffProfileUpsertWithoutMembershipInput;
    disconnect?: Prisma.StaffProfileWhereInput | boolean;
    delete?: Prisma.StaffProfileWhereInput | boolean;
    connect?: Prisma.StaffProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffProfileUpdateToOneWithWhereWithoutMembershipInput, Prisma.StaffProfileUpdateWithoutMembershipInput>, Prisma.StaffProfileUncheckedUpdateWithoutMembershipInput>;
};
export type StaffProfileUncheckedUpdateOneWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutMembershipInput;
    upsert?: Prisma.StaffProfileUpsertWithoutMembershipInput;
    disconnect?: Prisma.StaffProfileWhereInput | boolean;
    delete?: Prisma.StaffProfileWhereInput | boolean;
    connect?: Prisma.StaffProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffProfileUpdateToOneWithWhereWithoutMembershipInput, Prisma.StaffProfileUpdateWithoutMembershipInput>, Prisma.StaffProfileUncheckedUpdateWithoutMembershipInput>;
};
export type StaffProfileCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput> | Prisma.StaffProfileCreateWithoutDepartmentInput[] | Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput | Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.StaffProfileCreateManyDepartmentInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput> | Prisma.StaffProfileCreateWithoutDepartmentInput[] | Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput | Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.StaffProfileCreateManyDepartmentInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput> | Prisma.StaffProfileCreateWithoutDepartmentInput[] | Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput | Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.StaffProfileCreateManyDepartmentInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutDepartmentInput | Prisma.StaffProfileUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput> | Prisma.StaffProfileCreateWithoutDepartmentInput[] | Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput | Prisma.StaffProfileCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.StaffProfileCreateManyDepartmentInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutDepartmentInput | Prisma.StaffProfileUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput> | Prisma.StaffProfileCreateWithoutLocationInput[] | Prisma.StaffProfileUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutLocationInput | Prisma.StaffProfileCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.StaffProfileCreateManyLocationInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUncheckedCreateNestedManyWithoutLocationInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput> | Prisma.StaffProfileCreateWithoutLocationInput[] | Prisma.StaffProfileUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutLocationInput | Prisma.StaffProfileCreateOrConnectWithoutLocationInput[];
    createMany?: Prisma.StaffProfileCreateManyLocationInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput> | Prisma.StaffProfileCreateWithoutLocationInput[] | Prisma.StaffProfileUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutLocationInput | Prisma.StaffProfileCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutLocationInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.StaffProfileCreateManyLocationInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutLocationInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutLocationInput | Prisma.StaffProfileUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput> | Prisma.StaffProfileCreateWithoutLocationInput[] | Prisma.StaffProfileUncheckedCreateWithoutLocationInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutLocationInput | Prisma.StaffProfileCreateOrConnectWithoutLocationInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutLocationInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutLocationInput[];
    createMany?: Prisma.StaffProfileCreateManyLocationInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutLocationInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutLocationInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutLocationInput | Prisma.StaffProfileUpdateManyWithWhereWithoutLocationInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileCreateNestedOneWithoutAssignmentsInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedCreateWithoutAssignmentsInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutAssignmentsInput;
    connect?: Prisma.StaffProfileWhereUniqueInput;
};
export type StaffProfileUpdateOneRequiredWithoutAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedCreateWithoutAssignmentsInput>;
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutAssignmentsInput;
    upsert?: Prisma.StaffProfileUpsertWithoutAssignmentsInput;
    connect?: Prisma.StaffProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffProfileUpdateToOneWithWhereWithoutAssignmentsInput, Prisma.StaffProfileUpdateWithoutAssignmentsInput>, Prisma.StaffProfileUncheckedUpdateWithoutAssignmentsInput>;
};
export type StaffProfileCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput> | Prisma.StaffProfileCreateWithoutTenantInput[] | Prisma.StaffProfileUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutTenantInput | Prisma.StaffProfileCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.StaffProfileCreateManyTenantInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput> | Prisma.StaffProfileCreateWithoutTenantInput[] | Prisma.StaffProfileUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutTenantInput | Prisma.StaffProfileCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.StaffProfileCreateManyTenantInputEnvelope;
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
};
export type StaffProfileUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput> | Prisma.StaffProfileCreateWithoutTenantInput[] | Prisma.StaffProfileUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutTenantInput | Prisma.StaffProfileCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutTenantInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.StaffProfileCreateManyTenantInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutTenantInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutTenantInput | Prisma.StaffProfileUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput> | Prisma.StaffProfileCreateWithoutTenantInput[] | Prisma.StaffProfileUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.StaffProfileCreateOrConnectWithoutTenantInput | Prisma.StaffProfileCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.StaffProfileUpsertWithWhereUniqueWithoutTenantInput | Prisma.StaffProfileUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.StaffProfileCreateManyTenantInputEnvelope;
    set?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    disconnect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    delete?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    connect?: Prisma.StaffProfileWhereUniqueInput | Prisma.StaffProfileWhereUniqueInput[];
    update?: Prisma.StaffProfileUpdateWithWhereUniqueWithoutTenantInput | Prisma.StaffProfileUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.StaffProfileUpdateManyWithWhereWithoutTenantInput | Prisma.StaffProfileUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
};
export type StaffProfileCreateWithoutMembershipInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffProfilesInput;
    location?: Prisma.LocationCreateNestedOneWithoutStaffProfilesInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffProfilesInput;
    assignments?: Prisma.StaffAssignmentCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUncheckedCreateWithoutMembershipInput = {
    id?: string;
    tenantId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileCreateOrConnectWithoutMembershipInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
};
export type StaffProfileUpsertWithoutMembershipInput = {
    update: Prisma.XOR<Prisma.StaffProfileUpdateWithoutMembershipInput, Prisma.StaffProfileUncheckedUpdateWithoutMembershipInput>;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutMembershipInput, Prisma.StaffProfileUncheckedCreateWithoutMembershipInput>;
    where?: Prisma.StaffProfileWhereInput;
};
export type StaffProfileUpdateToOneWithWhereWithoutMembershipInput = {
    where?: Prisma.StaffProfileWhereInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateWithoutMembershipInput, Prisma.StaffProfileUncheckedUpdateWithoutMembershipInput>;
};
export type StaffProfileUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffProfilesNestedInput;
    location?: Prisma.LocationUpdateOneWithoutStaffProfilesNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffProfilesNestedInput;
    assignments?: Prisma.StaffAssignmentUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileCreateWithoutDepartmentInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffProfilesInput;
    membership: Prisma.MembershipCreateNestedOneWithoutStaffProfileInput;
    location?: Prisma.LocationCreateNestedOneWithoutStaffProfilesInput;
    assignments?: Prisma.StaffAssignmentCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUncheckedCreateWithoutDepartmentInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileCreateOrConnectWithoutDepartmentInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput>;
};
export type StaffProfileCreateManyDepartmentInputEnvelope = {
    data: Prisma.StaffProfileCreateManyDepartmentInput | Prisma.StaffProfileCreateManyDepartmentInput[];
    skipDuplicates?: boolean;
};
export type StaffProfileUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffProfileUpdateWithoutDepartmentInput, Prisma.StaffProfileUncheckedUpdateWithoutDepartmentInput>;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutDepartmentInput, Prisma.StaffProfileUncheckedCreateWithoutDepartmentInput>;
};
export type StaffProfileUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateWithoutDepartmentInput, Prisma.StaffProfileUncheckedUpdateWithoutDepartmentInput>;
};
export type StaffProfileUpdateManyWithWhereWithoutDepartmentInput = {
    where: Prisma.StaffProfileScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateManyMutationInput, Prisma.StaffProfileUncheckedUpdateManyWithoutDepartmentInput>;
};
export type StaffProfileScalarWhereInput = {
    AND?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
    OR?: Prisma.StaffProfileScalarWhereInput[];
    NOT?: Prisma.StaffProfileScalarWhereInput | Prisma.StaffProfileScalarWhereInput[];
    id?: Prisma.StringFilter<"StaffProfile"> | string;
    tenantId?: Prisma.StringFilter<"StaffProfile"> | string;
    membershipId?: Prisma.StringFilter<"StaffProfile"> | string;
    employeeNo?: Prisma.StringFilter<"StaffProfile"> | string;
    locationId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    departmentId?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    jobTitle?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    specialty?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    licenseNumber?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    employmentType?: Prisma.StringNullableFilter<"StaffProfile"> | string | null;
    hireDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    terminationDate?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"StaffProfile"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffProfile"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"StaffProfile"> | Date | string | null;
};
export type StaffProfileCreateWithoutLocationInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffProfilesInput;
    membership: Prisma.MembershipCreateNestedOneWithoutStaffProfileInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffProfilesInput;
    assignments?: Prisma.StaffAssignmentCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUncheckedCreateWithoutLocationInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileCreateOrConnectWithoutLocationInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput>;
};
export type StaffProfileCreateManyLocationInputEnvelope = {
    data: Prisma.StaffProfileCreateManyLocationInput | Prisma.StaffProfileCreateManyLocationInput[];
    skipDuplicates?: boolean;
};
export type StaffProfileUpsertWithWhereUniqueWithoutLocationInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffProfileUpdateWithoutLocationInput, Prisma.StaffProfileUncheckedUpdateWithoutLocationInput>;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutLocationInput, Prisma.StaffProfileUncheckedCreateWithoutLocationInput>;
};
export type StaffProfileUpdateWithWhereUniqueWithoutLocationInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateWithoutLocationInput, Prisma.StaffProfileUncheckedUpdateWithoutLocationInput>;
};
export type StaffProfileUpdateManyWithWhereWithoutLocationInput = {
    where: Prisma.StaffProfileScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateManyMutationInput, Prisma.StaffProfileUncheckedUpdateManyWithoutLocationInput>;
};
export type StaffProfileCreateWithoutAssignmentsInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutStaffProfilesInput;
    membership: Prisma.MembershipCreateNestedOneWithoutStaffProfileInput;
    location?: Prisma.LocationCreateNestedOneWithoutStaffProfilesInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffProfilesInput;
};
export type StaffProfileUncheckedCreateWithoutAssignmentsInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffProfileCreateOrConnectWithoutAssignmentsInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedCreateWithoutAssignmentsInput>;
};
export type StaffProfileUpsertWithoutAssignmentsInput = {
    update: Prisma.XOR<Prisma.StaffProfileUpdateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedUpdateWithoutAssignmentsInput>;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedCreateWithoutAssignmentsInput>;
    where?: Prisma.StaffProfileWhereInput;
};
export type StaffProfileUpdateToOneWithWhereWithoutAssignmentsInput = {
    where?: Prisma.StaffProfileWhereInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateWithoutAssignmentsInput, Prisma.StaffProfileUncheckedUpdateWithoutAssignmentsInput>;
};
export type StaffProfileUpdateWithoutAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffProfilesNestedInput;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutStaffProfileNestedInput;
    location?: Prisma.LocationUpdateOneWithoutStaffProfilesNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffProfilesNestedInput;
};
export type StaffProfileUncheckedUpdateWithoutAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffProfileCreateWithoutTenantInput = {
    id?: string;
    employeeNo: string;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    membership: Prisma.MembershipCreateNestedOneWithoutStaffProfileInput;
    location?: Prisma.LocationCreateNestedOneWithoutStaffProfilesInput;
    department?: Prisma.DepartmentCreateNestedOneWithoutStaffProfilesInput;
    assignments?: Prisma.StaffAssignmentCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileUncheckedCreateWithoutTenantInput = {
    id?: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedCreateNestedManyWithoutStaffProfileInput;
};
export type StaffProfileCreateOrConnectWithoutTenantInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput>;
};
export type StaffProfileCreateManyTenantInputEnvelope = {
    data: Prisma.StaffProfileCreateManyTenantInput | Prisma.StaffProfileCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type StaffProfileUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffProfileUpdateWithoutTenantInput, Prisma.StaffProfileUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.StaffProfileCreateWithoutTenantInput, Prisma.StaffProfileUncheckedCreateWithoutTenantInput>;
};
export type StaffProfileUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.StaffProfileWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateWithoutTenantInput, Prisma.StaffProfileUncheckedUpdateWithoutTenantInput>;
};
export type StaffProfileUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.StaffProfileScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffProfileUpdateManyMutationInput, Prisma.StaffProfileUncheckedUpdateManyWithoutTenantInput>;
};
export type StaffProfileCreateManyDepartmentInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffProfileUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffProfilesNestedInput;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutStaffProfileNestedInput;
    location?: Prisma.LocationUpdateOneWithoutStaffProfilesNestedInput;
    assignments?: Prisma.StaffAssignmentUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateManyWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffProfileCreateManyLocationInput = {
    id?: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffProfileUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutStaffProfilesNestedInput;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutStaffProfileNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffProfilesNestedInput;
    assignments?: Prisma.StaffAssignmentUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateManyWithoutLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type StaffProfileCreateManyTenantInput = {
    id?: string;
    membershipId: string;
    employeeNo: string;
    locationId?: string | null;
    departmentId?: string | null;
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    hireDate?: Date | string | null;
    terminationDate?: Date | string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type StaffProfileUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    membership?: Prisma.MembershipUpdateOneRequiredWithoutStaffProfileNestedInput;
    location?: Prisma.LocationUpdateOneWithoutStaffProfilesNestedInput;
    department?: Prisma.DepartmentUpdateOneWithoutStaffProfilesNestedInput;
    assignments?: Prisma.StaffAssignmentUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignments?: Prisma.StaffAssignmentUncheckedUpdateManyWithoutStaffProfileNestedInput;
};
export type StaffProfileUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeNo?: Prisma.StringFieldUpdateOperationsInput | string;
    locationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    jobTitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    specialty?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    licenseNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employmentType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hireDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    terminationDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type StaffProfileCountOutputType
 */
export type StaffProfileCountOutputType = {
    assignments: number;
};
export type StaffProfileCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignments?: boolean | StaffProfileCountOutputTypeCountAssignmentsArgs;
};
/**
 * StaffProfileCountOutputType without action
 */
export type StaffProfileCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffProfileCountOutputType
     */
    select?: Prisma.StaffProfileCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * StaffProfileCountOutputType without action
 */
export type StaffProfileCountOutputTypeCountAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAssignmentWhereInput;
};
export type StaffProfileSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    membershipId?: boolean;
    employeeNo?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    jobTitle?: boolean;
    specialty?: boolean;
    licenseNumber?: boolean;
    employmentType?: boolean;
    hireDate?: boolean;
    terminationDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    membership?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.StaffProfile$locationArgs<ExtArgs>;
    department?: boolean | Prisma.StaffProfile$departmentArgs<ExtArgs>;
    assignments?: boolean | Prisma.StaffProfile$assignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StaffProfileCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staffProfile"]>;
export type StaffProfileSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    membershipId?: boolean;
    employeeNo?: boolean;
    locationId?: boolean;
    departmentId?: boolean;
    jobTitle?: boolean;
    specialty?: boolean;
    licenseNumber?: boolean;
    employmentType?: boolean;
    hireDate?: boolean;
    terminationDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type StaffProfileOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "membershipId" | "employeeNo" | "locationId" | "departmentId" | "jobTitle" | "specialty" | "licenseNumber" | "employmentType" | "hireDate" | "terminationDate" | "isActive" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["staffProfile"]>;
export type StaffProfileInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    membership?: boolean | Prisma.MembershipDefaultArgs<ExtArgs>;
    location?: boolean | Prisma.StaffProfile$locationArgs<ExtArgs>;
    department?: boolean | Prisma.StaffProfile$departmentArgs<ExtArgs>;
    assignments?: boolean | Prisma.StaffProfile$assignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StaffProfileCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $StaffProfilePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StaffProfile";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        membership: Prisma.$MembershipPayload<ExtArgs>;
        location: Prisma.$LocationPayload<ExtArgs> | null;
        department: Prisma.$DepartmentPayload<ExtArgs> | null;
        assignments: Prisma.$StaffAssignmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        membershipId: string;
        employeeNo: string;
        locationId: string | null;
        departmentId: string | null;
        jobTitle: string | null;
        specialty: string | null;
        licenseNumber: string | null;
        employmentType: string | null;
        hireDate: Date | null;
        terminationDate: Date | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["staffProfile"]>;
    composites: {};
};
export type StaffProfileGetPayload<S extends boolean | null | undefined | StaffProfileDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload, S>;
export type StaffProfileCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StaffProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StaffProfileCountAggregateInputType | true;
};
export interface StaffProfileDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StaffProfile'];
        meta: {
            name: 'StaffProfile';
        };
    };
    /**
     * Find zero or one StaffProfile that matches the filter.
     * @param {StaffProfileFindUniqueArgs} args - Arguments to find a StaffProfile
     * @example
     * // Get one StaffProfile
     * const staffProfile = await prisma.staffProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StaffProfileFindUniqueArgs>(args: Prisma.SelectSubset<T, StaffProfileFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one StaffProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StaffProfileFindUniqueOrThrowArgs} args - Arguments to find a StaffProfile
     * @example
     * // Get one StaffProfile
     * const staffProfile = await prisma.staffProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StaffProfileFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StaffProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StaffProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileFindFirstArgs} args - Arguments to find a StaffProfile
     * @example
     * // Get one StaffProfile
     * const staffProfile = await prisma.staffProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StaffProfileFindFirstArgs>(args?: Prisma.SelectSubset<T, StaffProfileFindFirstArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StaffProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileFindFirstOrThrowArgs} args - Arguments to find a StaffProfile
     * @example
     * // Get one StaffProfile
     * const staffProfile = await prisma.staffProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StaffProfileFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StaffProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more StaffProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StaffProfiles
     * const staffProfiles = await prisma.staffProfile.findMany()
     *
     * // Get first 10 StaffProfiles
     * const staffProfiles = await prisma.staffProfile.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const staffProfileWithIdOnly = await prisma.staffProfile.findMany({ select: { id: true } })
     *
     */
    findMany<T extends StaffProfileFindManyArgs>(args?: Prisma.SelectSubset<T, StaffProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a StaffProfile.
     * @param {StaffProfileCreateArgs} args - Arguments to create a StaffProfile.
     * @example
     * // Create one StaffProfile
     * const StaffProfile = await prisma.staffProfile.create({
     *   data: {
     *     // ... data to create a StaffProfile
     *   }
     * })
     *
     */
    create<T extends StaffProfileCreateArgs>(args: Prisma.SelectSubset<T, StaffProfileCreateArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many StaffProfiles.
     * @param {StaffProfileCreateManyArgs} args - Arguments to create many StaffProfiles.
     * @example
     * // Create many StaffProfiles
     * const staffProfile = await prisma.staffProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends StaffProfileCreateManyArgs>(args?: Prisma.SelectSubset<T, StaffProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a StaffProfile.
     * @param {StaffProfileDeleteArgs} args - Arguments to delete one StaffProfile.
     * @example
     * // Delete one StaffProfile
     * const StaffProfile = await prisma.staffProfile.delete({
     *   where: {
     *     // ... filter to delete one StaffProfile
     *   }
     * })
     *
     */
    delete<T extends StaffProfileDeleteArgs>(args: Prisma.SelectSubset<T, StaffProfileDeleteArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one StaffProfile.
     * @param {StaffProfileUpdateArgs} args - Arguments to update one StaffProfile.
     * @example
     * // Update one StaffProfile
     * const staffProfile = await prisma.staffProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends StaffProfileUpdateArgs>(args: Prisma.SelectSubset<T, StaffProfileUpdateArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more StaffProfiles.
     * @param {StaffProfileDeleteManyArgs} args - Arguments to filter StaffProfiles to delete.
     * @example
     * // Delete a few StaffProfiles
     * const { count } = await prisma.staffProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends StaffProfileDeleteManyArgs>(args?: Prisma.SelectSubset<T, StaffProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more StaffProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StaffProfiles
     * const staffProfile = await prisma.staffProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends StaffProfileUpdateManyArgs>(args: Prisma.SelectSubset<T, StaffProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one StaffProfile.
     * @param {StaffProfileUpsertArgs} args - Arguments to update or create a StaffProfile.
     * @example
     * // Update or create a StaffProfile
     * const staffProfile = await prisma.staffProfile.upsert({
     *   create: {
     *     // ... data to create a StaffProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StaffProfile we want to update
     *   }
     * })
     */
    upsert<T extends StaffProfileUpsertArgs>(args: Prisma.SelectSubset<T, StaffProfileUpsertArgs<ExtArgs>>): Prisma.Prisma__StaffProfileClient<runtime.Types.Result.GetResult<Prisma.$StaffProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of StaffProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileCountArgs} args - Arguments to filter StaffProfiles to count.
     * @example
     * // Count the number of StaffProfiles
     * const count = await prisma.staffProfile.count({
     *   where: {
     *     // ... the filter for the StaffProfiles we want to count
     *   }
     * })
    **/
    count<T extends StaffProfileCountArgs>(args?: Prisma.Subset<T, StaffProfileCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StaffProfileCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a StaffProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StaffProfileAggregateArgs>(args: Prisma.Subset<T, StaffProfileAggregateArgs>): Prisma.PrismaPromise<GetStaffProfileAggregateType<T>>;
    /**
     * Group by StaffProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffProfileGroupByArgs} args - Group by arguments.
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
    groupBy<T extends StaffProfileGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StaffProfileGroupByArgs['orderBy'];
    } : {
        orderBy?: StaffProfileGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StaffProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the StaffProfile model
     */
    readonly fields: StaffProfileFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for StaffProfile.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__StaffProfileClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    membership<T extends Prisma.MembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    location<T extends Prisma.StaffProfile$locationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffProfile$locationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    department<T extends Prisma.StaffProfile$departmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffProfile$departmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    assignments<T extends Prisma.StaffProfile$assignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffProfile$assignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the StaffProfile model
 */
export interface StaffProfileFieldRefs {
    readonly id: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly tenantId: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly membershipId: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly employeeNo: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly locationId: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly departmentId: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly jobTitle: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly specialty: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly licenseNumber: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly employmentType: Prisma.FieldRef<"StaffProfile", 'String'>;
    readonly hireDate: Prisma.FieldRef<"StaffProfile", 'DateTime'>;
    readonly terminationDate: Prisma.FieldRef<"StaffProfile", 'DateTime'>;
    readonly isActive: Prisma.FieldRef<"StaffProfile", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"StaffProfile", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"StaffProfile", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"StaffProfile", 'DateTime'>;
}
/**
 * StaffProfile findUnique
 */
export type StaffProfileFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffProfile to fetch.
     */
    where: Prisma.StaffProfileWhereUniqueInput;
};
/**
 * StaffProfile findUniqueOrThrow
 */
export type StaffProfileFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffProfile to fetch.
     */
    where: Prisma.StaffProfileWhereUniqueInput;
};
/**
 * StaffProfile findFirst
 */
export type StaffProfileFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffProfile to fetch.
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffProfiles to fetch.
     */
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StaffProfiles.
     */
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffProfiles.
     */
    distinct?: Prisma.StaffProfileScalarFieldEnum | Prisma.StaffProfileScalarFieldEnum[];
};
/**
 * StaffProfile findFirstOrThrow
 */
export type StaffProfileFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffProfile to fetch.
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffProfiles to fetch.
     */
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StaffProfiles.
     */
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffProfiles.
     */
    distinct?: Prisma.StaffProfileScalarFieldEnum | Prisma.StaffProfileScalarFieldEnum[];
};
/**
 * StaffProfile findMany
 */
export type StaffProfileFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which StaffProfiles to fetch.
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StaffProfiles to fetch.
     */
    orderBy?: Prisma.StaffProfileOrderByWithRelationInput | Prisma.StaffProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing StaffProfiles.
     */
    cursor?: Prisma.StaffProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StaffProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StaffProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StaffProfiles.
     */
    distinct?: Prisma.StaffProfileScalarFieldEnum | Prisma.StaffProfileScalarFieldEnum[];
};
/**
 * StaffProfile create
 */
export type StaffProfileCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a StaffProfile.
     */
    data: Prisma.XOR<Prisma.StaffProfileCreateInput, Prisma.StaffProfileUncheckedCreateInput>;
};
/**
 * StaffProfile createMany
 */
export type StaffProfileCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many StaffProfiles.
     */
    data: Prisma.StaffProfileCreateManyInput | Prisma.StaffProfileCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * StaffProfile update
 */
export type StaffProfileUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a StaffProfile.
     */
    data: Prisma.XOR<Prisma.StaffProfileUpdateInput, Prisma.StaffProfileUncheckedUpdateInput>;
    /**
     * Choose, which StaffProfile to update.
     */
    where: Prisma.StaffProfileWhereUniqueInput;
};
/**
 * StaffProfile updateMany
 */
export type StaffProfileUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update StaffProfiles.
     */
    data: Prisma.XOR<Prisma.StaffProfileUpdateManyMutationInput, Prisma.StaffProfileUncheckedUpdateManyInput>;
    /**
     * Filter which StaffProfiles to update
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * Limit how many StaffProfiles to update.
     */
    limit?: number;
};
/**
 * StaffProfile upsert
 */
export type StaffProfileUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the StaffProfile to update in case it exists.
     */
    where: Prisma.StaffProfileWhereUniqueInput;
    /**
     * In case the StaffProfile found by the `where` argument doesn't exist, create a new StaffProfile with this data.
     */
    create: Prisma.XOR<Prisma.StaffProfileCreateInput, Prisma.StaffProfileUncheckedCreateInput>;
    /**
     * In case the StaffProfile was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.StaffProfileUpdateInput, Prisma.StaffProfileUncheckedUpdateInput>;
};
/**
 * StaffProfile delete
 */
export type StaffProfileDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which StaffProfile to delete.
     */
    where: Prisma.StaffProfileWhereUniqueInput;
};
/**
 * StaffProfile deleteMany
 */
export type StaffProfileDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StaffProfiles to delete
     */
    where?: Prisma.StaffProfileWhereInput;
    /**
     * Limit how many StaffProfiles to delete.
     */
    limit?: number;
};
/**
 * StaffProfile.location
 */
export type StaffProfile$locationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * StaffProfile.department
 */
export type StaffProfile$departmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * StaffProfile.assignments
 */
export type StaffProfile$assignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * StaffProfile without action
 */
export type StaffProfileDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=StaffProfile.d.ts.map