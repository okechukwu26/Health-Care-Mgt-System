import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Patient
 *
 */
export type PatientModel = runtime.Types.Result.DefaultSelection<Prisma.$PatientPayload>;
export type AggregatePatient = {
    _count: PatientCountAggregateOutputType | null;
    _min: PatientMinAggregateOutputType | null;
    _max: PatientMaxAggregateOutputType | null;
};
export type PatientMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    medicalRecordNo: string | null;
    firstName: string | null;
    lastName: string | null;
    otherNames: string | null;
    dateOfBirth: Date | null;
    sex: $Enums.Sex | null;
    gender: $Enums.Gender | null;
    maritalStatus: string | null;
    bloodGroup: string | null;
    genotype: string | null;
    status: $Enums.PatientStatus | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    country: string | null;
    stateProvince: string | null;
    city: string | null;
    postalCode: string | null;
    nationality: string | null;
    language: string | null;
    religion: string | null;
    registeredByMembershipId: string | null;
    primaryLocationId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PatientMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    medicalRecordNo: string | null;
    firstName: string | null;
    lastName: string | null;
    otherNames: string | null;
    dateOfBirth: Date | null;
    sex: $Enums.Sex | null;
    gender: $Enums.Gender | null;
    maritalStatus: string | null;
    bloodGroup: string | null;
    genotype: string | null;
    status: $Enums.PatientStatus | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    country: string | null;
    stateProvince: string | null;
    city: string | null;
    postalCode: string | null;
    nationality: string | null;
    language: string | null;
    religion: string | null;
    registeredByMembershipId: string | null;
    primaryLocationId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PatientCountAggregateOutputType = {
    id: number;
    tenantId: number;
    medicalRecordNo: number;
    firstName: number;
    lastName: number;
    otherNames: number;
    dateOfBirth: number;
    sex: number;
    gender: number;
    maritalStatus: number;
    bloodGroup: number;
    genotype: number;
    status: number;
    email: number;
    phone: number;
    address: number;
    country: number;
    stateProvince: number;
    city: number;
    postalCode: number;
    nationality: number;
    language: number;
    religion: number;
    registeredByMembershipId: number;
    primaryLocationId: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type PatientMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    medicalRecordNo?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    dateOfBirth?: true;
    sex?: true;
    gender?: true;
    maritalStatus?: true;
    bloodGroup?: true;
    genotype?: true;
    status?: true;
    email?: true;
    phone?: true;
    address?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    postalCode?: true;
    nationality?: true;
    language?: true;
    religion?: true;
    registeredByMembershipId?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PatientMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    medicalRecordNo?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    dateOfBirth?: true;
    sex?: true;
    gender?: true;
    maritalStatus?: true;
    bloodGroup?: true;
    genotype?: true;
    status?: true;
    email?: true;
    phone?: true;
    address?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    postalCode?: true;
    nationality?: true;
    language?: true;
    religion?: true;
    registeredByMembershipId?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PatientCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    medicalRecordNo?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    dateOfBirth?: true;
    sex?: true;
    gender?: true;
    maritalStatus?: true;
    bloodGroup?: true;
    genotype?: true;
    status?: true;
    email?: true;
    phone?: true;
    address?: true;
    country?: true;
    stateProvince?: true;
    city?: true;
    postalCode?: true;
    nationality?: true;
    language?: true;
    religion?: true;
    registeredByMembershipId?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type PatientAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Patient to aggregate.
     */
    where?: Prisma.PatientWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Patients to fetch.
     */
    orderBy?: Prisma.PatientOrderByWithRelationInput | Prisma.PatientOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PatientWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Patients.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Patients
    **/
    _count?: true | PatientCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PatientMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PatientMaxAggregateInputType;
};
export type GetPatientAggregateType<T extends PatientAggregateArgs> = {
    [P in keyof T & keyof AggregatePatient]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePatient[P]> : Prisma.GetScalarType<T[P], AggregatePatient[P]>;
};
export type PatientGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientWhereInput;
    orderBy?: Prisma.PatientOrderByWithAggregationInput | Prisma.PatientOrderByWithAggregationInput[];
    by: Prisma.PatientScalarFieldEnum[] | Prisma.PatientScalarFieldEnum;
    having?: Prisma.PatientScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PatientCountAggregateInputType | true;
    _min?: PatientMinAggregateInputType;
    _max?: PatientMaxAggregateInputType;
};
export type PatientGroupByOutputType = {
    id: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames: string | null;
    dateOfBirth: Date | null;
    sex: $Enums.Sex;
    gender: $Enums.Gender;
    maritalStatus: string | null;
    bloodGroup: string | null;
    genotype: string | null;
    status: $Enums.PatientStatus;
    email: string | null;
    phone: string | null;
    address: string | null;
    country: string | null;
    stateProvince: string | null;
    city: string | null;
    postalCode: string | null;
    nationality: string | null;
    language: string | null;
    religion: string | null;
    registeredByMembershipId: string | null;
    primaryLocationId: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: PatientCountAggregateOutputType | null;
    _min: PatientMinAggregateOutputType | null;
    _max: PatientMaxAggregateOutputType | null;
};
export type GetPatientGroupByPayload<T extends PatientGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PatientGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PatientGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PatientGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PatientGroupByOutputType[P]>;
}>>;
export type PatientWhereInput = {
    AND?: Prisma.PatientWhereInput | Prisma.PatientWhereInput[];
    OR?: Prisma.PatientWhereInput[];
    NOT?: Prisma.PatientWhereInput | Prisma.PatientWhereInput[];
    id?: Prisma.StringFilter<"Patient"> | string;
    tenantId?: Prisma.StringFilter<"Patient"> | string;
    medicalRecordNo?: Prisma.StringFilter<"Patient"> | string;
    firstName?: Prisma.StringFilter<"Patient"> | string;
    lastName?: Prisma.StringFilter<"Patient"> | string;
    otherNames?: Prisma.StringNullableFilter<"Patient"> | string | null;
    dateOfBirth?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
    sex?: Prisma.EnumSexFilter<"Patient"> | $Enums.Sex;
    gender?: Prisma.EnumGenderFilter<"Patient"> | $Enums.Gender;
    maritalStatus?: Prisma.StringNullableFilter<"Patient"> | string | null;
    bloodGroup?: Prisma.StringNullableFilter<"Patient"> | string | null;
    genotype?: Prisma.StringNullableFilter<"Patient"> | string | null;
    status?: Prisma.EnumPatientStatusFilter<"Patient"> | $Enums.PatientStatus;
    email?: Prisma.StringNullableFilter<"Patient"> | string | null;
    phone?: Prisma.StringNullableFilter<"Patient"> | string | null;
    address?: Prisma.StringNullableFilter<"Patient"> | string | null;
    country?: Prisma.StringNullableFilter<"Patient"> | string | null;
    stateProvince?: Prisma.StringNullableFilter<"Patient"> | string | null;
    city?: Prisma.StringNullableFilter<"Patient"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Patient"> | string | null;
    nationality?: Prisma.StringNullableFilter<"Patient"> | string | null;
    language?: Prisma.StringNullableFilter<"Patient"> | string | null;
    religion?: Prisma.StringNullableFilter<"Patient"> | string | null;
    registeredByMembershipId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    emergencyContacts?: Prisma.EmergencyContactListRelationFilter;
    insurancePolicies?: Prisma.InsurancePolicyListRelationFilter;
    allergies?: Prisma.AllergyListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    admissions?: Prisma.AdmissionListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    registeredByMembership?: Prisma.XOR<Prisma.MembershipNullableScalarRelationFilter, Prisma.MembershipWhereInput> | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
};
export type PatientOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    medicalRecordNo?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrderInput | Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrderInput | Prisma.SortOrder;
    sex?: Prisma.SortOrder;
    gender?: Prisma.SortOrder;
    maritalStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    bloodGroup?: Prisma.SortOrderInput | Prisma.SortOrder;
    genotype?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    country?: Prisma.SortOrderInput | Prisma.SortOrder;
    stateProvince?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrderInput | Prisma.SortOrder;
    postalCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    nationality?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrderInput | Prisma.SortOrder;
    religion?: Prisma.SortOrderInput | Prisma.SortOrder;
    registeredByMembershipId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    emergencyContacts?: Prisma.EmergencyContactOrderByRelationAggregateInput;
    insurancePolicies?: Prisma.InsurancePolicyOrderByRelationAggregateInput;
    allergies?: Prisma.AllergyOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    encounters?: Prisma.EncounterOrderByRelationAggregateInput;
    admissions?: Prisma.AdmissionOrderByRelationAggregateInput;
    invoices?: Prisma.InvoiceOrderByRelationAggregateInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    vitalSigns?: Prisma.VitalSignOrderByRelationAggregateInput;
    diagnoses?: Prisma.DiagnosesOrderByRelationAggregateInput;
    registeredByMembership?: Prisma.MembershipOrderByWithRelationInput;
    primaryLocation?: Prisma.LocationOrderByWithRelationInput;
    _relevance?: Prisma.PatientOrderByRelevanceInput;
};
export type PatientWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tenantId_medicalRecordNo?: Prisma.PatientTenantIdMedicalRecordNoCompoundUniqueInput;
    AND?: Prisma.PatientWhereInput | Prisma.PatientWhereInput[];
    OR?: Prisma.PatientWhereInput[];
    NOT?: Prisma.PatientWhereInput | Prisma.PatientWhereInput[];
    tenantId?: Prisma.StringFilter<"Patient"> | string;
    medicalRecordNo?: Prisma.StringFilter<"Patient"> | string;
    firstName?: Prisma.StringFilter<"Patient"> | string;
    lastName?: Prisma.StringFilter<"Patient"> | string;
    otherNames?: Prisma.StringNullableFilter<"Patient"> | string | null;
    dateOfBirth?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
    sex?: Prisma.EnumSexFilter<"Patient"> | $Enums.Sex;
    gender?: Prisma.EnumGenderFilter<"Patient"> | $Enums.Gender;
    maritalStatus?: Prisma.StringNullableFilter<"Patient"> | string | null;
    bloodGroup?: Prisma.StringNullableFilter<"Patient"> | string | null;
    genotype?: Prisma.StringNullableFilter<"Patient"> | string | null;
    status?: Prisma.EnumPatientStatusFilter<"Patient"> | $Enums.PatientStatus;
    email?: Prisma.StringNullableFilter<"Patient"> | string | null;
    phone?: Prisma.StringNullableFilter<"Patient"> | string | null;
    address?: Prisma.StringNullableFilter<"Patient"> | string | null;
    country?: Prisma.StringNullableFilter<"Patient"> | string | null;
    stateProvince?: Prisma.StringNullableFilter<"Patient"> | string | null;
    city?: Prisma.StringNullableFilter<"Patient"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Patient"> | string | null;
    nationality?: Prisma.StringNullableFilter<"Patient"> | string | null;
    language?: Prisma.StringNullableFilter<"Patient"> | string | null;
    religion?: Prisma.StringNullableFilter<"Patient"> | string | null;
    registeredByMembershipId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    emergencyContacts?: Prisma.EmergencyContactListRelationFilter;
    insurancePolicies?: Prisma.InsurancePolicyListRelationFilter;
    allergies?: Prisma.AllergyListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    encounters?: Prisma.EncounterListRelationFilter;
    admissions?: Prisma.AdmissionListRelationFilter;
    invoices?: Prisma.InvoiceListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
    vitalSigns?: Prisma.VitalSignListRelationFilter;
    diagnoses?: Prisma.DiagnosesListRelationFilter;
    registeredByMembership?: Prisma.XOR<Prisma.MembershipNullableScalarRelationFilter, Prisma.MembershipWhereInput> | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
}, "id" | "tenantId_medicalRecordNo">;
export type PatientOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    medicalRecordNo?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrderInput | Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrderInput | Prisma.SortOrder;
    sex?: Prisma.SortOrder;
    gender?: Prisma.SortOrder;
    maritalStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    bloodGroup?: Prisma.SortOrderInput | Prisma.SortOrder;
    genotype?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    country?: Prisma.SortOrderInput | Prisma.SortOrder;
    stateProvince?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrderInput | Prisma.SortOrder;
    postalCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    nationality?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrderInput | Prisma.SortOrder;
    religion?: Prisma.SortOrderInput | Prisma.SortOrder;
    registeredByMembershipId?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PatientCountOrderByAggregateInput;
    _max?: Prisma.PatientMaxOrderByAggregateInput;
    _min?: Prisma.PatientMinOrderByAggregateInput;
};
export type PatientScalarWhereWithAggregatesInput = {
    AND?: Prisma.PatientScalarWhereWithAggregatesInput | Prisma.PatientScalarWhereWithAggregatesInput[];
    OR?: Prisma.PatientScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PatientScalarWhereWithAggregatesInput | Prisma.PatientScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Patient"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"Patient"> | string;
    medicalRecordNo?: Prisma.StringWithAggregatesFilter<"Patient"> | string;
    firstName?: Prisma.StringWithAggregatesFilter<"Patient"> | string;
    lastName?: Prisma.StringWithAggregatesFilter<"Patient"> | string;
    otherNames?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    dateOfBirth?: Prisma.DateTimeNullableWithAggregatesFilter<"Patient"> | Date | string | null;
    sex?: Prisma.EnumSexWithAggregatesFilter<"Patient"> | $Enums.Sex;
    gender?: Prisma.EnumGenderWithAggregatesFilter<"Patient"> | $Enums.Gender;
    maritalStatus?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    bloodGroup?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    genotype?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    status?: Prisma.EnumPatientStatusWithAggregatesFilter<"Patient"> | $Enums.PatientStatus;
    email?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    address?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    country?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    stateProvince?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    city?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    postalCode?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    nationality?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    language?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    religion?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    registeredByMembershipId?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    primaryLocationId?: Prisma.StringNullableWithAggregatesFilter<"Patient"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Patient"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Patient"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Patient"> | Date | string | null;
};
export type PatientCreateInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateManyInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PatientUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientListRelationFilter = {
    every?: Prisma.PatientWhereInput;
    some?: Prisma.PatientWhereInput;
    none?: Prisma.PatientWhereInput;
};
export type PatientOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PatientScalarRelationFilter = {
    is?: Prisma.PatientWhereInput;
    isNot?: Prisma.PatientWhereInput;
};
export type PatientNullableScalarRelationFilter = {
    is?: Prisma.PatientWhereInput | null;
    isNot?: Prisma.PatientWhereInput | null;
};
export type PatientOrderByRelevanceInput = {
    fields: Prisma.PatientOrderByRelevanceFieldEnum | Prisma.PatientOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PatientTenantIdMedicalRecordNoCompoundUniqueInput = {
    tenantId: string;
    medicalRecordNo: string;
};
export type PatientCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    medicalRecordNo?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
    sex?: Prisma.SortOrder;
    gender?: Prisma.SortOrder;
    maritalStatus?: Prisma.SortOrder;
    bloodGroup?: Prisma.SortOrder;
    genotype?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    nationality?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    registeredByMembershipId?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PatientMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    medicalRecordNo?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
    sex?: Prisma.SortOrder;
    gender?: Prisma.SortOrder;
    maritalStatus?: Prisma.SortOrder;
    bloodGroup?: Prisma.SortOrder;
    genotype?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    nationality?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    registeredByMembershipId?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PatientMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    medicalRecordNo?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
    sex?: Prisma.SortOrder;
    gender?: Prisma.SortOrder;
    maritalStatus?: Prisma.SortOrder;
    bloodGroup?: Prisma.SortOrder;
    genotype?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    country?: Prisma.SortOrder;
    stateProvince?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    postalCode?: Prisma.SortOrder;
    nationality?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    registeredByMembershipId?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PatientCreateNestedManyWithoutRegisteredByMembershipInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput> | Prisma.PatientCreateWithoutRegisteredByMembershipInput[] | Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput | Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput[];
    createMany?: Prisma.PatientCreateManyRegisteredByMembershipInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUncheckedCreateNestedManyWithoutRegisteredByMembershipInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput> | Prisma.PatientCreateWithoutRegisteredByMembershipInput[] | Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput | Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput[];
    createMany?: Prisma.PatientCreateManyRegisteredByMembershipInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUpdateManyWithoutRegisteredByMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput> | Prisma.PatientCreateWithoutRegisteredByMembershipInput[] | Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput | Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutRegisteredByMembershipInput | Prisma.PatientUpsertWithWhereUniqueWithoutRegisteredByMembershipInput[];
    createMany?: Prisma.PatientCreateManyRegisteredByMembershipInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutRegisteredByMembershipInput | Prisma.PatientUpdateWithWhereUniqueWithoutRegisteredByMembershipInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutRegisteredByMembershipInput | Prisma.PatientUpdateManyWithWhereWithoutRegisteredByMembershipInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientUncheckedUpdateManyWithoutRegisteredByMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput> | Prisma.PatientCreateWithoutRegisteredByMembershipInput[] | Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput | Prisma.PatientCreateOrConnectWithoutRegisteredByMembershipInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutRegisteredByMembershipInput | Prisma.PatientUpsertWithWhereUniqueWithoutRegisteredByMembershipInput[];
    createMany?: Prisma.PatientCreateManyRegisteredByMembershipInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutRegisteredByMembershipInput | Prisma.PatientUpdateWithWhereUniqueWithoutRegisteredByMembershipInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutRegisteredByMembershipInput | Prisma.PatientUpdateManyWithWhereWithoutRegisteredByMembershipInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientCreateNestedOneWithoutAdmissionsInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAdmissionsInput, Prisma.PatientUncheckedCreateWithoutAdmissionsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAdmissionsInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutAdmissionsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAdmissionsInput, Prisma.PatientUncheckedCreateWithoutAdmissionsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAdmissionsInput;
    upsert?: Prisma.PatientUpsertWithoutAdmissionsInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutAdmissionsInput, Prisma.PatientUpdateWithoutAdmissionsInput>, Prisma.PatientUncheckedUpdateWithoutAdmissionsInput>;
};
export type PatientCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAppointmentsInput, Prisma.PatientUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAppointmentsInput, Prisma.PatientUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.PatientUpsertWithoutAppointmentsInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.PatientUpdateWithoutAppointmentsInput>, Prisma.PatientUncheckedUpdateWithoutAppointmentsInput>;
};
export type PatientCreateNestedOneWithoutDiagnosesInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutDiagnosesInput, Prisma.PatientUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutDiagnosesInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutDiagnosesNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutDiagnosesInput, Prisma.PatientUncheckedCreateWithoutDiagnosesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutDiagnosesInput;
    upsert?: Prisma.PatientUpsertWithoutDiagnosesInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutDiagnosesInput, Prisma.PatientUpdateWithoutDiagnosesInput>, Prisma.PatientUncheckedUpdateWithoutDiagnosesInput>;
};
export type PatientCreateNestedOneWithoutEncountersInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutEncountersInput, Prisma.PatientUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutEncountersInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutEncountersNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutEncountersInput, Prisma.PatientUncheckedCreateWithoutEncountersInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutEncountersInput;
    upsert?: Prisma.PatientUpsertWithoutEncountersInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutEncountersInput, Prisma.PatientUpdateWithoutEncountersInput>, Prisma.PatientUncheckedUpdateWithoutEncountersInput>;
};
export type PatientCreateNestedOneWithoutVitalSignsInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutVitalSignsInput, Prisma.PatientUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutVitalSignsInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutVitalSignsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutVitalSignsInput, Prisma.PatientUncheckedCreateWithoutVitalSignsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutVitalSignsInput;
    upsert?: Prisma.PatientUpsertWithoutVitalSignsInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutVitalSignsInput, Prisma.PatientUpdateWithoutVitalSignsInput>, Prisma.PatientUncheckedUpdateWithoutVitalSignsInput>;
};
export type PatientCreateNestedOneWithoutInvoicesInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutInvoicesInput, Prisma.PatientUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutInvoicesInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneWithoutInvoicesNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutInvoicesInput, Prisma.PatientUncheckedCreateWithoutInvoicesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutInvoicesInput;
    upsert?: Prisma.PatientUpsertWithoutInvoicesInput;
    disconnect?: Prisma.PatientWhereInput | boolean;
    delete?: Prisma.PatientWhereInput | boolean;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutInvoicesInput, Prisma.PatientUpdateWithoutInvoicesInput>, Prisma.PatientUncheckedUpdateWithoutInvoicesInput>;
};
export type PatientCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPaymentsInput, Prisma.PatientUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPaymentsInput, Prisma.PatientUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.PatientUpsertWithoutPaymentsInput;
    disconnect?: Prisma.PatientWhereInput | boolean;
    delete?: Prisma.PatientWhereInput | boolean;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutPaymentsInput, Prisma.PatientUpdateWithoutPaymentsInput>, Prisma.PatientUncheckedUpdateWithoutPaymentsInput>;
};
export type PatientCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput> | Prisma.PatientCreateWithoutPrimaryLocationInput[] | Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput | Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.PatientCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUncheckedCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput> | Prisma.PatientCreateWithoutPrimaryLocationInput[] | Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput | Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.PatientCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput> | Prisma.PatientCreateWithoutPrimaryLocationInput[] | Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput | Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.PatientUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.PatientCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.PatientUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.PatientUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientUncheckedUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput> | Prisma.PatientCreateWithoutPrimaryLocationInput[] | Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput | Prisma.PatientCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.PatientUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.PatientCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.PatientUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.PatientUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientCreateNestedOneWithoutAllergiesInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAllergiesInput, Prisma.PatientUncheckedCreateWithoutAllergiesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAllergiesInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutAllergiesNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutAllergiesInput, Prisma.PatientUncheckedCreateWithoutAllergiesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutAllergiesInput;
    upsert?: Prisma.PatientUpsertWithoutAllergiesInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutAllergiesInput, Prisma.PatientUpdateWithoutAllergiesInput>, Prisma.PatientUncheckedUpdateWithoutAllergiesInput>;
};
export type PatientCreateNestedOneWithoutEmergencyContactsInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutEmergencyContactsInput, Prisma.PatientUncheckedCreateWithoutEmergencyContactsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutEmergencyContactsInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutEmergencyContactsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutEmergencyContactsInput, Prisma.PatientUncheckedCreateWithoutEmergencyContactsInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutEmergencyContactsInput;
    upsert?: Prisma.PatientUpsertWithoutEmergencyContactsInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutEmergencyContactsInput, Prisma.PatientUpdateWithoutEmergencyContactsInput>, Prisma.PatientUncheckedUpdateWithoutEmergencyContactsInput>;
};
export type PatientCreateNestedOneWithoutInsurancePoliciesInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedCreateWithoutInsurancePoliciesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutInsurancePoliciesInput;
    connect?: Prisma.PatientWhereUniqueInput;
};
export type PatientUpdateOneRequiredWithoutInsurancePoliciesNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedCreateWithoutInsurancePoliciesInput>;
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutInsurancePoliciesInput;
    upsert?: Prisma.PatientUpsertWithoutInsurancePoliciesInput;
    connect?: Prisma.PatientWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientUpdateToOneWithWhereWithoutInsurancePoliciesInput, Prisma.PatientUpdateWithoutInsurancePoliciesInput>, Prisma.PatientUncheckedUpdateWithoutInsurancePoliciesInput>;
};
export type EnumSexFieldUpdateOperationsInput = {
    set?: $Enums.Sex;
};
export type EnumGenderFieldUpdateOperationsInput = {
    set?: $Enums.Gender;
};
export type EnumPatientStatusFieldUpdateOperationsInput = {
    set?: $Enums.PatientStatus;
};
export type PatientCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput> | Prisma.PatientCreateWithoutTenantInput[] | Prisma.PatientUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutTenantInput | Prisma.PatientCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PatientCreateManyTenantInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput> | Prisma.PatientCreateWithoutTenantInput[] | Prisma.PatientUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutTenantInput | Prisma.PatientCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.PatientCreateManyTenantInputEnvelope;
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
};
export type PatientUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput> | Prisma.PatientCreateWithoutTenantInput[] | Prisma.PatientUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutTenantInput | Prisma.PatientCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutTenantInput | Prisma.PatientUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PatientCreateManyTenantInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutTenantInput | Prisma.PatientUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutTenantInput | Prisma.PatientUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput> | Prisma.PatientCreateWithoutTenantInput[] | Prisma.PatientUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.PatientCreateOrConnectWithoutTenantInput | Prisma.PatientCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.PatientUpsertWithWhereUniqueWithoutTenantInput | Prisma.PatientUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.PatientCreateManyTenantInputEnvelope;
    set?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    disconnect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    delete?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    connect?: Prisma.PatientWhereUniqueInput | Prisma.PatientWhereUniqueInput[];
    update?: Prisma.PatientUpdateWithWhereUniqueWithoutTenantInput | Prisma.PatientUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.PatientUpdateManyWithWhereWithoutTenantInput | Prisma.PatientUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
};
export type PatientCreateWithoutRegisteredByMembershipInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutRegisteredByMembershipInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutRegisteredByMembershipInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput>;
};
export type PatientCreateManyRegisteredByMembershipInputEnvelope = {
    data: Prisma.PatientCreateManyRegisteredByMembershipInput | Prisma.PatientCreateManyRegisteredByMembershipInput[];
    skipDuplicates?: boolean;
};
export type PatientUpsertWithWhereUniqueWithoutRegisteredByMembershipInput = {
    where: Prisma.PatientWhereUniqueInput;
    update: Prisma.XOR<Prisma.PatientUpdateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedUpdateWithoutRegisteredByMembershipInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedCreateWithoutRegisteredByMembershipInput>;
};
export type PatientUpdateWithWhereUniqueWithoutRegisteredByMembershipInput = {
    where: Prisma.PatientWhereUniqueInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutRegisteredByMembershipInput, Prisma.PatientUncheckedUpdateWithoutRegisteredByMembershipInput>;
};
export type PatientUpdateManyWithWhereWithoutRegisteredByMembershipInput = {
    where: Prisma.PatientScalarWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateManyMutationInput, Prisma.PatientUncheckedUpdateManyWithoutRegisteredByMembershipInput>;
};
export type PatientScalarWhereInput = {
    AND?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
    OR?: Prisma.PatientScalarWhereInput[];
    NOT?: Prisma.PatientScalarWhereInput | Prisma.PatientScalarWhereInput[];
    id?: Prisma.StringFilter<"Patient"> | string;
    tenantId?: Prisma.StringFilter<"Patient"> | string;
    medicalRecordNo?: Prisma.StringFilter<"Patient"> | string;
    firstName?: Prisma.StringFilter<"Patient"> | string;
    lastName?: Prisma.StringFilter<"Patient"> | string;
    otherNames?: Prisma.StringNullableFilter<"Patient"> | string | null;
    dateOfBirth?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
    sex?: Prisma.EnumSexFilter<"Patient"> | $Enums.Sex;
    gender?: Prisma.EnumGenderFilter<"Patient"> | $Enums.Gender;
    maritalStatus?: Prisma.StringNullableFilter<"Patient"> | string | null;
    bloodGroup?: Prisma.StringNullableFilter<"Patient"> | string | null;
    genotype?: Prisma.StringNullableFilter<"Patient"> | string | null;
    status?: Prisma.EnumPatientStatusFilter<"Patient"> | $Enums.PatientStatus;
    email?: Prisma.StringNullableFilter<"Patient"> | string | null;
    phone?: Prisma.StringNullableFilter<"Patient"> | string | null;
    address?: Prisma.StringNullableFilter<"Patient"> | string | null;
    country?: Prisma.StringNullableFilter<"Patient"> | string | null;
    stateProvince?: Prisma.StringNullableFilter<"Patient"> | string | null;
    city?: Prisma.StringNullableFilter<"Patient"> | string | null;
    postalCode?: Prisma.StringNullableFilter<"Patient"> | string | null;
    nationality?: Prisma.StringNullableFilter<"Patient"> | string | null;
    language?: Prisma.StringNullableFilter<"Patient"> | string | null;
    religion?: Prisma.StringNullableFilter<"Patient"> | string | null;
    registeredByMembershipId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"Patient"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Patient"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Patient"> | Date | string | null;
};
export type PatientCreateWithoutAdmissionsInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutAdmissionsInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutAdmissionsInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAdmissionsInput, Prisma.PatientUncheckedCreateWithoutAdmissionsInput>;
};
export type PatientUpsertWithoutAdmissionsInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutAdmissionsInput, Prisma.PatientUncheckedUpdateWithoutAdmissionsInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAdmissionsInput, Prisma.PatientUncheckedCreateWithoutAdmissionsInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutAdmissionsInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutAdmissionsInput, Prisma.PatientUncheckedUpdateWithoutAdmissionsInput>;
};
export type PatientUpdateWithoutAdmissionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutAdmissionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutAppointmentsInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAppointmentsInput, Prisma.PatientUncheckedCreateWithoutAppointmentsInput>;
};
export type PatientUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutAppointmentsInput, Prisma.PatientUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAppointmentsInput, Prisma.PatientUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutAppointmentsInput, Prisma.PatientUncheckedUpdateWithoutAppointmentsInput>;
};
export type PatientUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutDiagnosesInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutDiagnosesInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutDiagnosesInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutDiagnosesInput, Prisma.PatientUncheckedCreateWithoutDiagnosesInput>;
};
export type PatientUpsertWithoutDiagnosesInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutDiagnosesInput, Prisma.PatientUncheckedUpdateWithoutDiagnosesInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutDiagnosesInput, Prisma.PatientUncheckedCreateWithoutDiagnosesInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutDiagnosesInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutDiagnosesInput, Prisma.PatientUncheckedUpdateWithoutDiagnosesInput>;
};
export type PatientUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutDiagnosesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutEncountersInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutEncountersInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutEncountersInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutEncountersInput, Prisma.PatientUncheckedCreateWithoutEncountersInput>;
};
export type PatientUpsertWithoutEncountersInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutEncountersInput, Prisma.PatientUncheckedUpdateWithoutEncountersInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutEncountersInput, Prisma.PatientUncheckedCreateWithoutEncountersInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutEncountersInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutEncountersInput, Prisma.PatientUncheckedUpdateWithoutEncountersInput>;
};
export type PatientUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutEncountersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutVitalSignsInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutVitalSignsInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutVitalSignsInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutVitalSignsInput, Prisma.PatientUncheckedCreateWithoutVitalSignsInput>;
};
export type PatientUpsertWithoutVitalSignsInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutVitalSignsInput, Prisma.PatientUncheckedUpdateWithoutVitalSignsInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutVitalSignsInput, Prisma.PatientUncheckedCreateWithoutVitalSignsInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutVitalSignsInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutVitalSignsInput, Prisma.PatientUncheckedUpdateWithoutVitalSignsInput>;
};
export type PatientUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutVitalSignsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutInvoicesInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutInvoicesInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutInvoicesInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutInvoicesInput, Prisma.PatientUncheckedCreateWithoutInvoicesInput>;
};
export type PatientUpsertWithoutInvoicesInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutInvoicesInput, Prisma.PatientUncheckedUpdateWithoutInvoicesInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutInvoicesInput, Prisma.PatientUncheckedCreateWithoutInvoicesInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutInvoicesInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutInvoicesInput, Prisma.PatientUncheckedUpdateWithoutInvoicesInput>;
};
export type PatientUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutPaymentsInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutPaymentsInput, Prisma.PatientUncheckedCreateWithoutPaymentsInput>;
};
export type PatientUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutPaymentsInput, Prisma.PatientUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutPaymentsInput, Prisma.PatientUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutPaymentsInput, Prisma.PatientUncheckedUpdateWithoutPaymentsInput>;
};
export type PatientUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutPrimaryLocationInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutPrimaryLocationInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutPrimaryLocationInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput>;
};
export type PatientCreateManyPrimaryLocationInputEnvelope = {
    data: Prisma.PatientCreateManyPrimaryLocationInput | Prisma.PatientCreateManyPrimaryLocationInput[];
    skipDuplicates?: boolean;
};
export type PatientUpsertWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.PatientWhereUniqueInput;
    update: Prisma.XOR<Prisma.PatientUpdateWithoutPrimaryLocationInput, Prisma.PatientUncheckedUpdateWithoutPrimaryLocationInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutPrimaryLocationInput, Prisma.PatientUncheckedCreateWithoutPrimaryLocationInput>;
};
export type PatientUpdateWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.PatientWhereUniqueInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutPrimaryLocationInput, Prisma.PatientUncheckedUpdateWithoutPrimaryLocationInput>;
};
export type PatientUpdateManyWithWhereWithoutPrimaryLocationInput = {
    where: Prisma.PatientScalarWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateManyMutationInput, Prisma.PatientUncheckedUpdateManyWithoutPrimaryLocationInput>;
};
export type PatientCreateWithoutAllergiesInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutAllergiesInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutAllergiesInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAllergiesInput, Prisma.PatientUncheckedCreateWithoutAllergiesInput>;
};
export type PatientUpsertWithoutAllergiesInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutAllergiesInput, Prisma.PatientUncheckedUpdateWithoutAllergiesInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutAllergiesInput, Prisma.PatientUncheckedCreateWithoutAllergiesInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutAllergiesInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutAllergiesInput, Prisma.PatientUncheckedUpdateWithoutAllergiesInput>;
};
export type PatientUpdateWithoutAllergiesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutAllergiesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutEmergencyContactsInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutEmergencyContactsInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutEmergencyContactsInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutEmergencyContactsInput, Prisma.PatientUncheckedCreateWithoutEmergencyContactsInput>;
};
export type PatientUpsertWithoutEmergencyContactsInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutEmergencyContactsInput, Prisma.PatientUncheckedUpdateWithoutEmergencyContactsInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutEmergencyContactsInput, Prisma.PatientUncheckedCreateWithoutEmergencyContactsInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutEmergencyContactsInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutEmergencyContactsInput, Prisma.PatientUncheckedUpdateWithoutEmergencyContactsInput>;
};
export type PatientUpdateWithoutEmergencyContactsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutEmergencyContactsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutInsurancePoliciesInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutPatientsInput;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutInsurancePoliciesInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutInsurancePoliciesInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedCreateWithoutInsurancePoliciesInput>;
};
export type PatientUpsertWithoutInsurancePoliciesInput = {
    update: Prisma.XOR<Prisma.PatientUpdateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedUpdateWithoutInsurancePoliciesInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedCreateWithoutInsurancePoliciesInput>;
    where?: Prisma.PatientWhereInput;
};
export type PatientUpdateToOneWithWhereWithoutInsurancePoliciesInput = {
    where?: Prisma.PatientWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutInsurancePoliciesInput, Prisma.PatientUncheckedUpdateWithoutInsurancePoliciesInput>;
};
export type PatientUpdateWithoutInsurancePoliciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutInsurancePoliciesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientCreateWithoutTenantInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesCreateNestedManyWithoutPatientInput;
    registeredByMembership?: Prisma.MembershipCreateNestedOneWithoutPatientsInput;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPatientsInput;
};
export type PatientUncheckedCreateWithoutTenantInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedCreateNestedManyWithoutPatientInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedCreateNestedManyWithoutPatientInput;
    allergies?: Prisma.AllergyUncheckedCreateNestedManyWithoutPatientInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    encounters?: Prisma.EncounterUncheckedCreateNestedManyWithoutPatientInput;
    admissions?: Prisma.AdmissionUncheckedCreateNestedManyWithoutPatientInput;
    invoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutPatientInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutPatientInput;
    vitalSigns?: Prisma.VitalSignUncheckedCreateNestedManyWithoutPatientInput;
    diagnoses?: Prisma.DiagnosesUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientCreateOrConnectWithoutTenantInput = {
    where: Prisma.PatientWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput>;
};
export type PatientCreateManyTenantInputEnvelope = {
    data: Prisma.PatientCreateManyTenantInput | Prisma.PatientCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type PatientUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PatientWhereUniqueInput;
    update: Prisma.XOR<Prisma.PatientUpdateWithoutTenantInput, Prisma.PatientUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.PatientCreateWithoutTenantInput, Prisma.PatientUncheckedCreateWithoutTenantInput>;
};
export type PatientUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.PatientWhereUniqueInput;
    data: Prisma.XOR<Prisma.PatientUpdateWithoutTenantInput, Prisma.PatientUncheckedUpdateWithoutTenantInput>;
};
export type PatientUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.PatientScalarWhereInput;
    data: Prisma.XOR<Prisma.PatientUpdateManyMutationInput, Prisma.PatientUncheckedUpdateManyWithoutTenantInput>;
};
export type PatientCreateManyRegisteredByMembershipInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PatientUpdateWithoutRegisteredByMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutRegisteredByMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientUncheckedUpdateManyWithoutRegisteredByMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientCreateManyPrimaryLocationInput = {
    id?: string;
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PatientUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutPatientsNestedInput;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientUncheckedUpdateManyWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientCreateManyTenantInput = {
    id?: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    dateOfBirth?: Date | string | null;
    sex?: $Enums.Sex;
    gender?: $Enums.Gender;
    maritalStatus?: string | null;
    bloodGroup?: string | null;
    genotype?: string | null;
    status?: $Enums.PatientStatus;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    country?: string | null;
    stateProvince?: string | null;
    city?: string | null;
    postalCode?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    registeredByMembershipId?: string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PatientUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUpdateManyWithoutPatientNestedInput;
    registeredByMembership?: Prisma.MembershipUpdateOneWithoutPatientsNestedInput;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPatientsNestedInput;
};
export type PatientUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    emergencyContacts?: Prisma.EmergencyContactUncheckedUpdateManyWithoutPatientNestedInput;
    insurancePolicies?: Prisma.InsurancePolicyUncheckedUpdateManyWithoutPatientNestedInput;
    allergies?: Prisma.AllergyUncheckedUpdateManyWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    encounters?: Prisma.EncounterUncheckedUpdateManyWithoutPatientNestedInput;
    admissions?: Prisma.AdmissionUncheckedUpdateManyWithoutPatientNestedInput;
    invoices?: Prisma.InvoiceUncheckedUpdateManyWithoutPatientNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutPatientNestedInput;
    vitalSigns?: Prisma.VitalSignUncheckedUpdateManyWithoutPatientNestedInput;
    diagnoses?: Prisma.DiagnosesUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    medicalRecordNo?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sex?: Prisma.EnumSexFieldUpdateOperationsInput | $Enums.Sex;
    gender?: Prisma.EnumGenderFieldUpdateOperationsInput | $Enums.Gender;
    maritalStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bloodGroup?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    genotype?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumPatientStatusFieldUpdateOperationsInput | $Enums.PatientStatus;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    stateProvince?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    postalCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nationality?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    registeredByMembershipId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type PatientCountOutputType
 */
export type PatientCountOutputType = {
    emergencyContacts: number;
    insurancePolicies: number;
    allergies: number;
    appointments: number;
    encounters: number;
    admissions: number;
    invoices: number;
    payments: number;
    vitalSigns: number;
    diagnoses: number;
};
export type PatientCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    emergencyContacts?: boolean | PatientCountOutputTypeCountEmergencyContactsArgs;
    insurancePolicies?: boolean | PatientCountOutputTypeCountInsurancePoliciesArgs;
    allergies?: boolean | PatientCountOutputTypeCountAllergiesArgs;
    appointments?: boolean | PatientCountOutputTypeCountAppointmentsArgs;
    encounters?: boolean | PatientCountOutputTypeCountEncountersArgs;
    admissions?: boolean | PatientCountOutputTypeCountAdmissionsArgs;
    invoices?: boolean | PatientCountOutputTypeCountInvoicesArgs;
    payments?: boolean | PatientCountOutputTypeCountPaymentsArgs;
    vitalSigns?: boolean | PatientCountOutputTypeCountVitalSignsArgs;
    diagnoses?: boolean | PatientCountOutputTypeCountDiagnosesArgs;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PatientCountOutputType
     */
    select?: Prisma.PatientCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountEmergencyContactsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmergencyContactWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountInsurancePoliciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InsurancePolicyWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountAllergiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AllergyWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountEncountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountAdmissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdmissionWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountInvoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountVitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VitalSignWhereInput;
};
/**
 * PatientCountOutputType without action
 */
export type PatientCountOutputTypeCountDiagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DiagnosesWhereInput;
};
export type PatientSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    medicalRecordNo?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    otherNames?: boolean;
    dateOfBirth?: boolean;
    sex?: boolean;
    gender?: boolean;
    maritalStatus?: boolean;
    bloodGroup?: boolean;
    genotype?: boolean;
    status?: boolean;
    email?: boolean;
    phone?: boolean;
    address?: boolean;
    country?: boolean;
    stateProvince?: boolean;
    city?: boolean;
    postalCode?: boolean;
    nationality?: boolean;
    language?: boolean;
    religion?: boolean;
    registeredByMembershipId?: boolean;
    primaryLocationId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    emergencyContacts?: boolean | Prisma.Patient$emergencyContactsArgs<ExtArgs>;
    insurancePolicies?: boolean | Prisma.Patient$insurancePoliciesArgs<ExtArgs>;
    allergies?: boolean | Prisma.Patient$allergiesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Patient$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Patient$encountersArgs<ExtArgs>;
    admissions?: boolean | Prisma.Patient$admissionsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Patient$invoicesArgs<ExtArgs>;
    payments?: boolean | Prisma.Patient$paymentsArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Patient$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Patient$diagnosesArgs<ExtArgs>;
    registeredByMembership?: boolean | Prisma.Patient$registeredByMembershipArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.Patient$primaryLocationArgs<ExtArgs>;
    _count?: boolean | Prisma.PatientCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["patient"]>;
export type PatientSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    medicalRecordNo?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    otherNames?: boolean;
    dateOfBirth?: boolean;
    sex?: boolean;
    gender?: boolean;
    maritalStatus?: boolean;
    bloodGroup?: boolean;
    genotype?: boolean;
    status?: boolean;
    email?: boolean;
    phone?: boolean;
    address?: boolean;
    country?: boolean;
    stateProvince?: boolean;
    city?: boolean;
    postalCode?: boolean;
    nationality?: boolean;
    language?: boolean;
    religion?: boolean;
    registeredByMembershipId?: boolean;
    primaryLocationId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type PatientOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "medicalRecordNo" | "firstName" | "lastName" | "otherNames" | "dateOfBirth" | "sex" | "gender" | "maritalStatus" | "bloodGroup" | "genotype" | "status" | "email" | "phone" | "address" | "country" | "stateProvince" | "city" | "postalCode" | "nationality" | "language" | "religion" | "registeredByMembershipId" | "primaryLocationId" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["patient"]>;
export type PatientInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    emergencyContacts?: boolean | Prisma.Patient$emergencyContactsArgs<ExtArgs>;
    insurancePolicies?: boolean | Prisma.Patient$insurancePoliciesArgs<ExtArgs>;
    allergies?: boolean | Prisma.Patient$allergiesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Patient$appointmentsArgs<ExtArgs>;
    encounters?: boolean | Prisma.Patient$encountersArgs<ExtArgs>;
    admissions?: boolean | Prisma.Patient$admissionsArgs<ExtArgs>;
    invoices?: boolean | Prisma.Patient$invoicesArgs<ExtArgs>;
    payments?: boolean | Prisma.Patient$paymentsArgs<ExtArgs>;
    vitalSigns?: boolean | Prisma.Patient$vitalSignsArgs<ExtArgs>;
    diagnoses?: boolean | Prisma.Patient$diagnosesArgs<ExtArgs>;
    registeredByMembership?: boolean | Prisma.Patient$registeredByMembershipArgs<ExtArgs>;
    primaryLocation?: boolean | Prisma.Patient$primaryLocationArgs<ExtArgs>;
    _count?: boolean | Prisma.PatientCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $PatientPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Patient";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        emergencyContacts: Prisma.$EmergencyContactPayload<ExtArgs>[];
        insurancePolicies: Prisma.$InsurancePolicyPayload<ExtArgs>[];
        allergies: Prisma.$AllergyPayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        encounters: Prisma.$EncounterPayload<ExtArgs>[];
        admissions: Prisma.$AdmissionPayload<ExtArgs>[];
        invoices: Prisma.$InvoicePayload<ExtArgs>[];
        payments: Prisma.$PaymentPayload<ExtArgs>[];
        vitalSigns: Prisma.$VitalSignPayload<ExtArgs>[];
        diagnoses: Prisma.$DiagnosesPayload<ExtArgs>[];
        registeredByMembership: Prisma.$MembershipPayload<ExtArgs> | null;
        primaryLocation: Prisma.$LocationPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        medicalRecordNo: string;
        firstName: string;
        lastName: string;
        otherNames: string | null;
        dateOfBirth: Date | null;
        sex: $Enums.Sex;
        gender: $Enums.Gender;
        maritalStatus: string | null;
        bloodGroup: string | null;
        genotype: string | null;
        status: $Enums.PatientStatus;
        email: string | null;
        phone: string | null;
        address: string | null;
        country: string | null;
        stateProvince: string | null;
        city: string | null;
        postalCode: string | null;
        nationality: string | null;
        language: string | null;
        religion: string | null;
        registeredByMembershipId: string | null;
        primaryLocationId: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["patient"]>;
    composites: {};
};
export type PatientGetPayload<S extends boolean | null | undefined | PatientDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PatientPayload, S>;
export type PatientCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PatientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PatientCountAggregateInputType | true;
};
export interface PatientDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Patient'];
        meta: {
            name: 'Patient';
        };
    };
    /**
     * Find zero or one Patient that matches the filter.
     * @param {PatientFindUniqueArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PatientFindUniqueArgs>(args: Prisma.SelectSubset<T, PatientFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Patient that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PatientFindUniqueOrThrowArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PatientFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PatientFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Patient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindFirstArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PatientFindFirstArgs>(args?: Prisma.SelectSubset<T, PatientFindFirstArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Patient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindFirstOrThrowArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PatientFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PatientFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Patients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Patients
     * const patients = await prisma.patient.findMany()
     *
     * // Get first 10 Patients
     * const patients = await prisma.patient.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const patientWithIdOnly = await prisma.patient.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PatientFindManyArgs>(args?: Prisma.SelectSubset<T, PatientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Patient.
     * @param {PatientCreateArgs} args - Arguments to create a Patient.
     * @example
     * // Create one Patient
     * const Patient = await prisma.patient.create({
     *   data: {
     *     // ... data to create a Patient
     *   }
     * })
     *
     */
    create<T extends PatientCreateArgs>(args: Prisma.SelectSubset<T, PatientCreateArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Patients.
     * @param {PatientCreateManyArgs} args - Arguments to create many Patients.
     * @example
     * // Create many Patients
     * const patient = await prisma.patient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PatientCreateManyArgs>(args?: Prisma.SelectSubset<T, PatientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Patient.
     * @param {PatientDeleteArgs} args - Arguments to delete one Patient.
     * @example
     * // Delete one Patient
     * const Patient = await prisma.patient.delete({
     *   where: {
     *     // ... filter to delete one Patient
     *   }
     * })
     *
     */
    delete<T extends PatientDeleteArgs>(args: Prisma.SelectSubset<T, PatientDeleteArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Patient.
     * @param {PatientUpdateArgs} args - Arguments to update one Patient.
     * @example
     * // Update one Patient
     * const patient = await prisma.patient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PatientUpdateArgs>(args: Prisma.SelectSubset<T, PatientUpdateArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Patients.
     * @param {PatientDeleteManyArgs} args - Arguments to filter Patients to delete.
     * @example
     * // Delete a few Patients
     * const { count } = await prisma.patient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PatientDeleteManyArgs>(args?: Prisma.SelectSubset<T, PatientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Patients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Patients
     * const patient = await prisma.patient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PatientUpdateManyArgs>(args: Prisma.SelectSubset<T, PatientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Patient.
     * @param {PatientUpsertArgs} args - Arguments to update or create a Patient.
     * @example
     * // Update or create a Patient
     * const patient = await prisma.patient.upsert({
     *   create: {
     *     // ... data to create a Patient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Patient we want to update
     *   }
     * })
     */
    upsert<T extends PatientUpsertArgs>(args: Prisma.SelectSubset<T, PatientUpsertArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Patients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientCountArgs} args - Arguments to filter Patients to count.
     * @example
     * // Count the number of Patients
     * const count = await prisma.patient.count({
     *   where: {
     *     // ... the filter for the Patients we want to count
     *   }
     * })
    **/
    count<T extends PatientCountArgs>(args?: Prisma.Subset<T, PatientCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PatientCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Patient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PatientAggregateArgs>(args: Prisma.Subset<T, PatientAggregateArgs>): Prisma.PrismaPromise<GetPatientAggregateType<T>>;
    /**
     * Group by Patient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PatientGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PatientGroupByArgs['orderBy'];
    } : {
        orderBy?: PatientGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PatientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPatientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Patient model
     */
    readonly fields: PatientFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Patient.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PatientClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    emergencyContacts<T extends Prisma.Patient$emergencyContactsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$emergencyContactsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmergencyContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    insurancePolicies<T extends Prisma.Patient$insurancePoliciesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$insurancePoliciesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InsurancePolicyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    allergies<T extends Prisma.Patient$allergiesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$allergiesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AllergyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Patient$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    encounters<T extends Prisma.Patient$encountersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$encountersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    admissions<T extends Prisma.Patient$admissionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$admissionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invoices<T extends Prisma.Patient$invoicesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$invoicesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payments<T extends Prisma.Patient$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    vitalSigns<T extends Prisma.Patient$vitalSignsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$vitalSignsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VitalSignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    diagnoses<T extends Prisma.Patient$diagnosesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$diagnosesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DiagnosesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    registeredByMembership<T extends Prisma.Patient$registeredByMembershipArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$registeredByMembershipArgs<ExtArgs>>): Prisma.Prisma__MembershipClient<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    primaryLocation<T extends Prisma.Patient$primaryLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Patient$primaryLocationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Patient model
 */
export interface PatientFieldRefs {
    readonly id: Prisma.FieldRef<"Patient", 'String'>;
    readonly tenantId: Prisma.FieldRef<"Patient", 'String'>;
    readonly medicalRecordNo: Prisma.FieldRef<"Patient", 'String'>;
    readonly firstName: Prisma.FieldRef<"Patient", 'String'>;
    readonly lastName: Prisma.FieldRef<"Patient", 'String'>;
    readonly otherNames: Prisma.FieldRef<"Patient", 'String'>;
    readonly dateOfBirth: Prisma.FieldRef<"Patient", 'DateTime'>;
    readonly sex: Prisma.FieldRef<"Patient", 'Sex'>;
    readonly gender: Prisma.FieldRef<"Patient", 'Gender'>;
    readonly maritalStatus: Prisma.FieldRef<"Patient", 'String'>;
    readonly bloodGroup: Prisma.FieldRef<"Patient", 'String'>;
    readonly genotype: Prisma.FieldRef<"Patient", 'String'>;
    readonly status: Prisma.FieldRef<"Patient", 'PatientStatus'>;
    readonly email: Prisma.FieldRef<"Patient", 'String'>;
    readonly phone: Prisma.FieldRef<"Patient", 'String'>;
    readonly address: Prisma.FieldRef<"Patient", 'String'>;
    readonly country: Prisma.FieldRef<"Patient", 'String'>;
    readonly stateProvince: Prisma.FieldRef<"Patient", 'String'>;
    readonly city: Prisma.FieldRef<"Patient", 'String'>;
    readonly postalCode: Prisma.FieldRef<"Patient", 'String'>;
    readonly nationality: Prisma.FieldRef<"Patient", 'String'>;
    readonly language: Prisma.FieldRef<"Patient", 'String'>;
    readonly religion: Prisma.FieldRef<"Patient", 'String'>;
    readonly registeredByMembershipId: Prisma.FieldRef<"Patient", 'String'>;
    readonly primaryLocationId: Prisma.FieldRef<"Patient", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Patient", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Patient", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Patient", 'DateTime'>;
}
/**
 * Patient findUnique
 */
export type PatientFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Patient to fetch.
     */
    where: Prisma.PatientWhereUniqueInput;
};
/**
 * Patient findUniqueOrThrow
 */
export type PatientFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Patient to fetch.
     */
    where: Prisma.PatientWhereUniqueInput;
};
/**
 * Patient findFirst
 */
export type PatientFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Patient to fetch.
     */
    where?: Prisma.PatientWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Patients to fetch.
     */
    orderBy?: Prisma.PatientOrderByWithRelationInput | Prisma.PatientOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Patients.
     */
    cursor?: Prisma.PatientWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Patients.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Patients.
     */
    distinct?: Prisma.PatientScalarFieldEnum | Prisma.PatientScalarFieldEnum[];
};
/**
 * Patient findFirstOrThrow
 */
export type PatientFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Patient to fetch.
     */
    where?: Prisma.PatientWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Patients to fetch.
     */
    orderBy?: Prisma.PatientOrderByWithRelationInput | Prisma.PatientOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Patients.
     */
    cursor?: Prisma.PatientWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Patients.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Patients.
     */
    distinct?: Prisma.PatientScalarFieldEnum | Prisma.PatientScalarFieldEnum[];
};
/**
 * Patient findMany
 */
export type PatientFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Patients to fetch.
     */
    where?: Prisma.PatientWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Patients to fetch.
     */
    orderBy?: Prisma.PatientOrderByWithRelationInput | Prisma.PatientOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Patients.
     */
    cursor?: Prisma.PatientWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Patients.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Patients.
     */
    distinct?: Prisma.PatientScalarFieldEnum | Prisma.PatientScalarFieldEnum[];
};
/**
 * Patient create
 */
export type PatientCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Patient.
     */
    data: Prisma.XOR<Prisma.PatientCreateInput, Prisma.PatientUncheckedCreateInput>;
};
/**
 * Patient createMany
 */
export type PatientCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Patients.
     */
    data: Prisma.PatientCreateManyInput | Prisma.PatientCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Patient update
 */
export type PatientUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Patient.
     */
    data: Prisma.XOR<Prisma.PatientUpdateInput, Prisma.PatientUncheckedUpdateInput>;
    /**
     * Choose, which Patient to update.
     */
    where: Prisma.PatientWhereUniqueInput;
};
/**
 * Patient updateMany
 */
export type PatientUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Patients.
     */
    data: Prisma.XOR<Prisma.PatientUpdateManyMutationInput, Prisma.PatientUncheckedUpdateManyInput>;
    /**
     * Filter which Patients to update
     */
    where?: Prisma.PatientWhereInput;
    /**
     * Limit how many Patients to update.
     */
    limit?: number;
};
/**
 * Patient upsert
 */
export type PatientUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Patient to update in case it exists.
     */
    where: Prisma.PatientWhereUniqueInput;
    /**
     * In case the Patient found by the `where` argument doesn't exist, create a new Patient with this data.
     */
    create: Prisma.XOR<Prisma.PatientCreateInput, Prisma.PatientUncheckedCreateInput>;
    /**
     * In case the Patient was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PatientUpdateInput, Prisma.PatientUncheckedUpdateInput>;
};
/**
 * Patient delete
 */
export type PatientDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Patient to delete.
     */
    where: Prisma.PatientWhereUniqueInput;
};
/**
 * Patient deleteMany
 */
export type PatientDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Patients to delete
     */
    where?: Prisma.PatientWhereInput;
    /**
     * Limit how many Patients to delete.
     */
    limit?: number;
};
/**
 * Patient.emergencyContacts
 */
export type Patient$emergencyContactsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmergencyContact
     */
    select?: Prisma.EmergencyContactSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the EmergencyContact
     */
    omit?: Prisma.EmergencyContactOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EmergencyContactInclude<ExtArgs> | null;
    where?: Prisma.EmergencyContactWhereInput;
    orderBy?: Prisma.EmergencyContactOrderByWithRelationInput | Prisma.EmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmergencyContactScalarFieldEnum | Prisma.EmergencyContactScalarFieldEnum[];
};
/**
 * Patient.insurancePolicies
 */
export type Patient$insurancePoliciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.InsurancePolicyWhereInput;
    orderBy?: Prisma.InsurancePolicyOrderByWithRelationInput | Prisma.InsurancePolicyOrderByWithRelationInput[];
    cursor?: Prisma.InsurancePolicyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InsurancePolicyScalarFieldEnum | Prisma.InsurancePolicyScalarFieldEnum[];
};
/**
 * Patient.allergies
 */
export type Patient$allergiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allergy
     */
    select?: Prisma.AllergySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Allergy
     */
    omit?: Prisma.AllergyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AllergyInclude<ExtArgs> | null;
    where?: Prisma.AllergyWhereInput;
    orderBy?: Prisma.AllergyOrderByWithRelationInput | Prisma.AllergyOrderByWithRelationInput[];
    cursor?: Prisma.AllergyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AllergyScalarFieldEnum | Prisma.AllergyScalarFieldEnum[];
};
/**
 * Patient.appointments
 */
export type Patient$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Patient.encounters
 */
export type Patient$encountersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Patient.admissions
 */
export type Patient$admissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.AdmissionOrderByWithRelationInput | Prisma.AdmissionOrderByWithRelationInput[];
    cursor?: Prisma.AdmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdmissionScalarFieldEnum | Prisma.AdmissionScalarFieldEnum[];
};
/**
 * Patient.invoices
 */
export type Patient$invoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.InvoiceOrderByWithRelationInput | Prisma.InvoiceOrderByWithRelationInput[];
    cursor?: Prisma.InvoiceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InvoiceScalarFieldEnum | Prisma.InvoiceScalarFieldEnum[];
};
/**
 * Patient.payments
 */
export type Patient$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    cursor?: Prisma.PaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Patient.vitalSigns
 */
export type Patient$vitalSignsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Patient.diagnoses
 */
export type Patient$diagnosesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Patient.registeredByMembership
 */
export type Patient$registeredByMembershipArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Patient.primaryLocation
 */
export type Patient$primaryLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Patient without action
 */
export type PatientDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Patient.d.ts.map