import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model User
 *
 */
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    firstName: string | null;
    lastName: string | null;
    otherNames: string | null;
    email: string | null;
    phone: string | null;
    passwordHash: string | null;
    hasPassword: boolean | null;
    status: $Enums.UserStatus | null;
    lastLoginAt: Date | null;
    primaryLocationId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    firstName: string | null;
    lastName: string | null;
    otherNames: string | null;
    email: string | null;
    phone: string | null;
    passwordHash: string | null;
    hasPassword: boolean | null;
    status: $Enums.UserStatus | null;
    lastLoginAt: Date | null;
    primaryLocationId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    firstName: number;
    lastName: number;
    otherNames: number;
    email: number;
    phone: number;
    passwordHash: number;
    hasPassword: number;
    status: number;
    lastLoginAt: number;
    primaryLocationId: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    email?: true;
    phone?: true;
    passwordHash?: true;
    hasPassword?: true;
    status?: true;
    lastLoginAt?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    email?: true;
    phone?: true;
    passwordHash?: true;
    hasPassword?: true;
    status?: true;
    lastLoginAt?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    otherNames?: true;
    email?: true;
    phone?: true;
    passwordHash?: true;
    hasPassword?: true;
    status?: true;
    lastLoginAt?: true;
    primaryLocationId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    firstName: string;
    lastName: string;
    otherNames: string | null;
    email: string;
    phone: string | null;
    passwordHash: string | null;
    hasPassword: boolean;
    status: $Enums.UserStatus;
    lastLoginAt: Date | null;
    primaryLocationId: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    firstName?: Prisma.StringFilter<"User"> | string;
    lastName?: Prisma.StringFilter<"User"> | string;
    otherNames?: Prisma.StringNullableFilter<"User"> | string | null;
    email?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    hasPassword?: Prisma.BoolFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    otp?: Prisma.XOR<Prisma.OtpNullableScalarRelationFilter, Prisma.OtpWhereInput> | null;
    sessions?: Prisma.SessionListRelationFilter;
    memberships?: Prisma.MembershipListRelationFilter;
    invitesSent?: Prisma.MembershipInviteListRelationFilter;
    invitesAccepted?: Prisma.MembershipInviteListRelationFilter;
    appointmentsAsClinician?: Prisma.AppointmentListRelationFilter;
    encountersAsClinician?: Prisma.EncounterListRelationFilter;
    prescriptionsWritten?: Prisma.PrescriptionListRelationFilter;
    labOrdersOrdered?: Prisma.LabOrderListRelationFilter;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderListRelationFilter;
    admissionsAdmitted?: Prisma.AdmissionListRelationFilter;
    admissionsDischarged?: Prisma.AdmissionListRelationFilter;
    dispenseRecordsHandled?: Prisma.DispenseRecordListRelationFilter;
    stockMovementsCreated?: Prisma.StockMovementListRelationFilter;
    createdInvoices?: Prisma.InvoiceListRelationFilter;
    createdPayments?: Prisma.PaymentListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    uploadedFiles?: Prisma.FileAttachmentListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    hasPassword?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryLocation?: Prisma.LocationOrderByWithRelationInput;
    otp?: Prisma.OtpOrderByWithRelationInput;
    sessions?: Prisma.SessionOrderByRelationAggregateInput;
    memberships?: Prisma.MembershipOrderByRelationAggregateInput;
    invitesSent?: Prisma.MembershipInviteOrderByRelationAggregateInput;
    invitesAccepted?: Prisma.MembershipInviteOrderByRelationAggregateInput;
    appointmentsAsClinician?: Prisma.AppointmentOrderByRelationAggregateInput;
    encountersAsClinician?: Prisma.EncounterOrderByRelationAggregateInput;
    prescriptionsWritten?: Prisma.PrescriptionOrderByRelationAggregateInput;
    labOrdersOrdered?: Prisma.LabOrderOrderByRelationAggregateInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderOrderByRelationAggregateInput;
    admissionsAdmitted?: Prisma.AdmissionOrderByRelationAggregateInput;
    admissionsDischarged?: Prisma.AdmissionOrderByRelationAggregateInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordOrderByRelationAggregateInput;
    stockMovementsCreated?: Prisma.StockMovementOrderByRelationAggregateInput;
    createdInvoices?: Prisma.InvoiceOrderByRelationAggregateInput;
    createdPayments?: Prisma.PaymentOrderByRelationAggregateInput;
    auditLogs?: Prisma.AuditLogOrderByRelationAggregateInput;
    notifications?: Prisma.NotificationOrderByRelationAggregateInput;
    uploadedFiles?: Prisma.FileAttachmentOrderByRelationAggregateInput;
    _relevance?: Prisma.UserOrderByRelevanceInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    firstName?: Prisma.StringFilter<"User"> | string;
    lastName?: Prisma.StringFilter<"User"> | string;
    otherNames?: Prisma.StringNullableFilter<"User"> | string | null;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    hasPassword?: Prisma.BoolFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    primaryLocation?: Prisma.XOR<Prisma.LocationNullableScalarRelationFilter, Prisma.LocationWhereInput> | null;
    otp?: Prisma.XOR<Prisma.OtpNullableScalarRelationFilter, Prisma.OtpWhereInput> | null;
    sessions?: Prisma.SessionListRelationFilter;
    memberships?: Prisma.MembershipListRelationFilter;
    invitesSent?: Prisma.MembershipInviteListRelationFilter;
    invitesAccepted?: Prisma.MembershipInviteListRelationFilter;
    appointmentsAsClinician?: Prisma.AppointmentListRelationFilter;
    encountersAsClinician?: Prisma.EncounterListRelationFilter;
    prescriptionsWritten?: Prisma.PrescriptionListRelationFilter;
    labOrdersOrdered?: Prisma.LabOrderListRelationFilter;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderListRelationFilter;
    admissionsAdmitted?: Prisma.AdmissionListRelationFilter;
    admissionsDischarged?: Prisma.AdmissionListRelationFilter;
    dispenseRecordsHandled?: Prisma.DispenseRecordListRelationFilter;
    stockMovementsCreated?: Prisma.StockMovementListRelationFilter;
    createdInvoices?: Prisma.InvoiceListRelationFilter;
    createdPayments?: Prisma.PaymentListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    uploadedFiles?: Prisma.FileAttachmentListRelationFilter;
}, "id" | "email">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrderInput | Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    hasPassword?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    firstName?: Prisma.StringWithAggregatesFilter<"User"> | string;
    lastName?: Prisma.StringWithAggregatesFilter<"User"> | string;
    otherNames?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    phone?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    passwordHash?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    hasPassword?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusWithAggregatesFilter<"User"> | $Enums.UserStatus;
    lastLoginAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    primaryLocationId?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
};
export type UserCreateInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type UserOrderByRelevanceInput = {
    fields: Prisma.UserOrderByRelevanceFieldEnum | Prisma.UserOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    hasPassword?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    hasPassword?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    otherNames?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    hasPassword?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    primaryLocationId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type UserListRelationFilter = {
    every?: Prisma.UserWhereInput;
    some?: Prisma.UserWhereInput;
    none?: Prisma.UserWhereInput;
};
export type UserOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserCreateNestedOneWithoutMembershipsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMembershipsInput;
    upsert?: Prisma.UserUpsertWithoutMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutMembershipsInput, Prisma.UserUpdateWithoutMembershipsInput>, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
};
export type UserCreateNestedOneWithoutInvitesSentInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitesSentInput, Prisma.UserUncheckedCreateWithoutInvitesSentInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitesSentInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedOneWithoutInvitesAcceptedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitesAcceptedInput, Prisma.UserUncheckedCreateWithoutInvitesAcceptedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitesAcceptedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutInvitesSentNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitesSentInput, Prisma.UserUncheckedCreateWithoutInvitesSentInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitesSentInput;
    upsert?: Prisma.UserUpsertWithoutInvitesSentInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutInvitesSentInput, Prisma.UserUpdateWithoutInvitesSentInput>, Prisma.UserUncheckedUpdateWithoutInvitesSentInput>;
};
export type UserUpdateOneWithoutInvitesAcceptedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitesAcceptedInput, Prisma.UserUncheckedCreateWithoutInvitesAcceptedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitesAcceptedInput;
    upsert?: Prisma.UserUpsertWithoutInvitesAcceptedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutInvitesAcceptedInput, Prisma.UserUpdateWithoutInvitesAcceptedInput>, Prisma.UserUncheckedUpdateWithoutInvitesAcceptedInput>;
};
export type UserCreateNestedOneWithoutOtpInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOtpInput, Prisma.UserUncheckedCreateWithoutOtpInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOtpInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutOtpNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOtpInput, Prisma.UserUncheckedCreateWithoutOtpInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOtpInput;
    upsert?: Prisma.UserUpsertWithoutOtpInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutOtpInput, Prisma.UserUpdateWithoutOtpInput>, Prisma.UserUncheckedUpdateWithoutOtpInput>;
};
export type EnumUserStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserStatus;
};
export type UserCreateNestedOneWithoutSessionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    upsert?: Prisma.UserUpsertWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSessionsInput, Prisma.UserUpdateWithoutSessionsInput>, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserCreateNestedOneWithoutAdmissionsAdmittedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedCreateWithoutAdmissionsAdmittedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdmissionsAdmittedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedOneWithoutAdmissionsDischargedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedCreateWithoutAdmissionsDischargedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdmissionsDischargedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutAdmissionsAdmittedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedCreateWithoutAdmissionsAdmittedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdmissionsAdmittedInput;
    upsert?: Prisma.UserUpsertWithoutAdmissionsAdmittedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAdmissionsAdmittedInput, Prisma.UserUpdateWithoutAdmissionsAdmittedInput>, Prisma.UserUncheckedUpdateWithoutAdmissionsAdmittedInput>;
};
export type UserUpdateOneWithoutAdmissionsDischargedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedCreateWithoutAdmissionsDischargedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdmissionsDischargedInput;
    upsert?: Prisma.UserUpsertWithoutAdmissionsDischargedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAdmissionsDischargedInput, Prisma.UserUpdateWithoutAdmissionsDischargedInput>, Prisma.UserUncheckedUpdateWithoutAdmissionsDischargedInput>;
};
export type UserCreateNestedOneWithoutAppointmentsAsClinicianInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedCreateWithoutAppointmentsAsClinicianInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAppointmentsAsClinicianInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutAppointmentsAsClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedCreateWithoutAppointmentsAsClinicianInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAppointmentsAsClinicianInput;
    upsert?: Prisma.UserUpsertWithoutAppointmentsAsClinicianInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAppointmentsAsClinicianInput, Prisma.UserUpdateWithoutAppointmentsAsClinicianInput>, Prisma.UserUncheckedUpdateWithoutAppointmentsAsClinicianInput>;
};
export type UserCreateNestedOneWithoutEncountersAsClinicianInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedCreateWithoutEncountersAsClinicianInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEncountersAsClinicianInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutEncountersAsClinicianNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedCreateWithoutEncountersAsClinicianInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEncountersAsClinicianInput;
    upsert?: Prisma.UserUpsertWithoutEncountersAsClinicianInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutEncountersAsClinicianInput, Prisma.UserUpdateWithoutEncountersAsClinicianInput>, Prisma.UserUncheckedUpdateWithoutEncountersAsClinicianInput>;
};
export type UserCreateNestedOneWithoutPrescriptionsWrittenInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedCreateWithoutPrescriptionsWrittenInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrescriptionsWrittenInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutPrescriptionsWrittenNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedCreateWithoutPrescriptionsWrittenInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrescriptionsWrittenInput;
    upsert?: Prisma.UserUpsertWithoutPrescriptionsWrittenInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutPrescriptionsWrittenInput, Prisma.UserUpdateWithoutPrescriptionsWrittenInput>, Prisma.UserUncheckedUpdateWithoutPrescriptionsWrittenInput>;
};
export type UserCreateNestedOneWithoutCreatedInvoicesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedInvoicesInput, Prisma.UserUncheckedCreateWithoutCreatedInvoicesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedInvoicesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutCreatedInvoicesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedInvoicesInput, Prisma.UserUncheckedCreateWithoutCreatedInvoicesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedInvoicesInput;
    upsert?: Prisma.UserUpsertWithoutCreatedInvoicesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCreatedInvoicesInput, Prisma.UserUpdateWithoutCreatedInvoicesInput>, Prisma.UserUncheckedUpdateWithoutCreatedInvoicesInput>;
};
export type UserCreateNestedOneWithoutCreatedPaymentsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedPaymentsInput, Prisma.UserUncheckedCreateWithoutCreatedPaymentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedPaymentsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutCreatedPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedPaymentsInput, Prisma.UserUncheckedCreateWithoutCreatedPaymentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedPaymentsInput;
    upsert?: Prisma.UserUpsertWithoutCreatedPaymentsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCreatedPaymentsInput, Prisma.UserUpdateWithoutCreatedPaymentsInput>, Prisma.UserUncheckedUpdateWithoutCreatedPaymentsInput>;
};
export type UserCreateNestedOneWithoutStockMovementsCreatedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedCreateWithoutStockMovementsCreatedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutStockMovementsCreatedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutStockMovementsCreatedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedCreateWithoutStockMovementsCreatedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutStockMovementsCreatedInput;
    upsert?: Prisma.UserUpsertWithoutStockMovementsCreatedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutStockMovementsCreatedInput, Prisma.UserUpdateWithoutStockMovementsCreatedInput>, Prisma.UserUncheckedUpdateWithoutStockMovementsCreatedInput>;
};
export type UserCreateNestedOneWithoutLabOrdersOrderedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutLabOrdersOrderedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLabOrdersOrderedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutLabOrdersOrderedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutLabOrdersOrderedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLabOrdersOrderedInput;
    upsert?: Prisma.UserUpsertWithoutLabOrdersOrderedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutLabOrdersOrderedInput, Prisma.UserUpdateWithoutLabOrdersOrderedInput>, Prisma.UserUncheckedUpdateWithoutLabOrdersOrderedInput>;
};
export type UserCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput> | Prisma.UserCreateWithoutPrimaryLocationInput[] | Prisma.UserUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrimaryLocationInput | Prisma.UserCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.UserCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutPrimaryLocationInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput> | Prisma.UserCreateWithoutPrimaryLocationInput[] | Prisma.UserUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrimaryLocationInput | Prisma.UserCreateOrConnectWithoutPrimaryLocationInput[];
    createMany?: Prisma.UserCreateManyPrimaryLocationInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput> | Prisma.UserCreateWithoutPrimaryLocationInput[] | Prisma.UserUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrimaryLocationInput | Prisma.UserCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.UserUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.UserCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.UserUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.UserUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutPrimaryLocationNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput> | Prisma.UserCreateWithoutPrimaryLocationInput[] | Prisma.UserUncheckedCreateWithoutPrimaryLocationInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPrimaryLocationInput | Prisma.UserCreateOrConnectWithoutPrimaryLocationInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutPrimaryLocationInput | Prisma.UserUpsertWithWhereUniqueWithoutPrimaryLocationInput[];
    createMany?: Prisma.UserCreateManyPrimaryLocationInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutPrimaryLocationInput | Prisma.UserUpdateWithWhereUniqueWithoutPrimaryLocationInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutPrimaryLocationInput | Prisma.UserUpdateManyWithWhereWithoutPrimaryLocationInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutDispenseRecordsHandledInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedCreateWithoutDispenseRecordsHandledInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutDispenseRecordsHandledInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutDispenseRecordsHandledNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedCreateWithoutDispenseRecordsHandledInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutDispenseRecordsHandledInput;
    upsert?: Prisma.UserUpsertWithoutDispenseRecordsHandledInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutDispenseRecordsHandledInput, Prisma.UserUpdateWithoutDispenseRecordsHandledInput>, Prisma.UserUncheckedUpdateWithoutDispenseRecordsHandledInput>;
};
export type UserCreateNestedOneWithoutRadiologyOrdersOrderedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutRadiologyOrdersOrderedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRadiologyOrdersOrderedInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutRadiologyOrdersOrderedNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutRadiologyOrdersOrderedInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRadiologyOrdersOrderedInput;
    upsert?: Prisma.UserUpsertWithoutRadiologyOrdersOrderedInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutRadiologyOrdersOrderedInput, Prisma.UserUpdateWithoutRadiologyOrdersOrderedInput>, Prisma.UserUncheckedUpdateWithoutRadiologyOrdersOrderedInput>;
};
export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditLogsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutAuditLogsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditLogsInput;
    upsert?: Prisma.UserUpsertWithoutAuditLogsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAuditLogsInput, Prisma.UserUpdateWithoutAuditLogsInput>, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
};
export type UserCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.UserUpsertWithoutNotificationsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutNotificationsInput, Prisma.UserUpdateWithoutNotificationsInput>, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserCreateNestedOneWithoutUploadedFilesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutUploadedFilesInput, Prisma.UserUncheckedCreateWithoutUploadedFilesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutUploadedFilesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutUploadedFilesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutUploadedFilesInput, Prisma.UserUncheckedCreateWithoutUploadedFilesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutUploadedFilesInput;
    upsert?: Prisma.UserUpsertWithoutUploadedFilesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutUploadedFilesInput, Prisma.UserUpdateWithoutUploadedFilesInput>, Prisma.UserUncheckedUpdateWithoutUploadedFilesInput>;
};
export type UserCreateWithoutMembershipsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutMembershipsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutMembershipsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
};
export type UserUpsertWithoutMembershipsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutMembershipsInput, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutMembershipsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMembershipsInput, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
};
export type UserUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutInvitesSentInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutInvitesSentInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutInvitesSentInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitesSentInput, Prisma.UserUncheckedCreateWithoutInvitesSentInput>;
};
export type UserCreateWithoutInvitesAcceptedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutInvitesAcceptedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutInvitesAcceptedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitesAcceptedInput, Prisma.UserUncheckedCreateWithoutInvitesAcceptedInput>;
};
export type UserUpsertWithoutInvitesSentInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutInvitesSentInput, Prisma.UserUncheckedUpdateWithoutInvitesSentInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitesSentInput, Prisma.UserUncheckedCreateWithoutInvitesSentInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutInvitesSentInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutInvitesSentInput, Prisma.UserUncheckedUpdateWithoutInvitesSentInput>;
};
export type UserUpdateWithoutInvitesSentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutInvitesSentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserUpsertWithoutInvitesAcceptedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutInvitesAcceptedInput, Prisma.UserUncheckedUpdateWithoutInvitesAcceptedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitesAcceptedInput, Prisma.UserUncheckedCreateWithoutInvitesAcceptedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutInvitesAcceptedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutInvitesAcceptedInput, Prisma.UserUncheckedUpdateWithoutInvitesAcceptedInput>;
};
export type UserUpdateWithoutInvitesAcceptedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutInvitesAcceptedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutOtpInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutOtpInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutOtpInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutOtpInput, Prisma.UserUncheckedCreateWithoutOtpInput>;
};
export type UserUpsertWithoutOtpInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutOtpInput, Prisma.UserUncheckedUpdateWithoutOtpInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutOtpInput, Prisma.UserUncheckedCreateWithoutOtpInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutOtpInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutOtpInput, Prisma.UserUncheckedUpdateWithoutOtpInput>;
};
export type UserUpdateWithoutOtpInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutOtpInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutSessionsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutSessionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
};
export type UserUpsertWithoutSessionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutAdmissionsAdmittedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutAdmissionsAdmittedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutAdmissionsAdmittedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedCreateWithoutAdmissionsAdmittedInput>;
};
export type UserCreateWithoutAdmissionsDischargedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutAdmissionsDischargedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutAdmissionsDischargedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedCreateWithoutAdmissionsDischargedInput>;
};
export type UserUpsertWithoutAdmissionsAdmittedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedUpdateWithoutAdmissionsAdmittedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedCreateWithoutAdmissionsAdmittedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAdmissionsAdmittedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAdmissionsAdmittedInput, Prisma.UserUncheckedUpdateWithoutAdmissionsAdmittedInput>;
};
export type UserUpdateWithoutAdmissionsAdmittedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutAdmissionsAdmittedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserUpsertWithoutAdmissionsDischargedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedUpdateWithoutAdmissionsDischargedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedCreateWithoutAdmissionsDischargedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAdmissionsDischargedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAdmissionsDischargedInput, Prisma.UserUncheckedUpdateWithoutAdmissionsDischargedInput>;
};
export type UserUpdateWithoutAdmissionsDischargedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutAdmissionsDischargedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutAppointmentsAsClinicianInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutAppointmentsAsClinicianInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutAppointmentsAsClinicianInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedCreateWithoutAppointmentsAsClinicianInput>;
};
export type UserUpsertWithoutAppointmentsAsClinicianInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedUpdateWithoutAppointmentsAsClinicianInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedCreateWithoutAppointmentsAsClinicianInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAppointmentsAsClinicianInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAppointmentsAsClinicianInput, Prisma.UserUncheckedUpdateWithoutAppointmentsAsClinicianInput>;
};
export type UserUpdateWithoutAppointmentsAsClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutAppointmentsAsClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutEncountersAsClinicianInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutEncountersAsClinicianInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutEncountersAsClinicianInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedCreateWithoutEncountersAsClinicianInput>;
};
export type UserUpsertWithoutEncountersAsClinicianInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedUpdateWithoutEncountersAsClinicianInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedCreateWithoutEncountersAsClinicianInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutEncountersAsClinicianInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutEncountersAsClinicianInput, Prisma.UserUncheckedUpdateWithoutEncountersAsClinicianInput>;
};
export type UserUpdateWithoutEncountersAsClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutEncountersAsClinicianInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutPrescriptionsWrittenInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutPrescriptionsWrittenInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutPrescriptionsWrittenInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedCreateWithoutPrescriptionsWrittenInput>;
};
export type UserUpsertWithoutPrescriptionsWrittenInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedUpdateWithoutPrescriptionsWrittenInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedCreateWithoutPrescriptionsWrittenInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutPrescriptionsWrittenInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutPrescriptionsWrittenInput, Prisma.UserUncheckedUpdateWithoutPrescriptionsWrittenInput>;
};
export type UserUpdateWithoutPrescriptionsWrittenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutPrescriptionsWrittenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutCreatedInvoicesInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutCreatedInvoicesInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutCreatedInvoicesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedInvoicesInput, Prisma.UserUncheckedCreateWithoutCreatedInvoicesInput>;
};
export type UserUpsertWithoutCreatedInvoicesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCreatedInvoicesInput, Prisma.UserUncheckedUpdateWithoutCreatedInvoicesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedInvoicesInput, Prisma.UserUncheckedCreateWithoutCreatedInvoicesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCreatedInvoicesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCreatedInvoicesInput, Prisma.UserUncheckedUpdateWithoutCreatedInvoicesInput>;
};
export type UserUpdateWithoutCreatedInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutCreatedInvoicesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutCreatedPaymentsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutCreatedPaymentsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutCreatedPaymentsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedPaymentsInput, Prisma.UserUncheckedCreateWithoutCreatedPaymentsInput>;
};
export type UserUpsertWithoutCreatedPaymentsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCreatedPaymentsInput, Prisma.UserUncheckedUpdateWithoutCreatedPaymentsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedPaymentsInput, Prisma.UserUncheckedCreateWithoutCreatedPaymentsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCreatedPaymentsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCreatedPaymentsInput, Prisma.UserUncheckedUpdateWithoutCreatedPaymentsInput>;
};
export type UserUpdateWithoutCreatedPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutCreatedPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutStockMovementsCreatedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutStockMovementsCreatedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutStockMovementsCreatedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedCreateWithoutStockMovementsCreatedInput>;
};
export type UserUpsertWithoutStockMovementsCreatedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedUpdateWithoutStockMovementsCreatedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedCreateWithoutStockMovementsCreatedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutStockMovementsCreatedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutStockMovementsCreatedInput, Prisma.UserUncheckedUpdateWithoutStockMovementsCreatedInput>;
};
export type UserUpdateWithoutStockMovementsCreatedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutStockMovementsCreatedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutLabOrdersOrderedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutLabOrdersOrderedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutLabOrdersOrderedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutLabOrdersOrderedInput>;
};
export type UserUpsertWithoutLabOrdersOrderedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedUpdateWithoutLabOrdersOrderedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutLabOrdersOrderedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutLabOrdersOrderedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutLabOrdersOrderedInput, Prisma.UserUncheckedUpdateWithoutLabOrdersOrderedInput>;
};
export type UserUpdateWithoutLabOrdersOrderedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutLabOrdersOrderedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutPrimaryLocationInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutPrimaryLocationInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutPrimaryLocationInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput>;
};
export type UserCreateManyPrimaryLocationInputEnvelope = {
    data: Prisma.UserCreateManyPrimaryLocationInput | Prisma.UserCreateManyPrimaryLocationInput[];
    skipDuplicates?: boolean;
};
export type UserUpsertWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutPrimaryLocationInput, Prisma.UserUncheckedUpdateWithoutPrimaryLocationInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutPrimaryLocationInput, Prisma.UserUncheckedCreateWithoutPrimaryLocationInput>;
};
export type UserUpdateWithWhereUniqueWithoutPrimaryLocationInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutPrimaryLocationInput, Prisma.UserUncheckedUpdateWithoutPrimaryLocationInput>;
};
export type UserUpdateManyWithWhereWithoutPrimaryLocationInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutPrimaryLocationInput>;
};
export type UserScalarWhereInput = {
    AND?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    OR?: Prisma.UserScalarWhereInput[];
    NOT?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    firstName?: Prisma.StringFilter<"User"> | string;
    lastName?: Prisma.StringFilter<"User"> | string;
    otherNames?: Prisma.StringNullableFilter<"User"> | string | null;
    email?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    hasPassword?: Prisma.BoolFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    primaryLocationId?: Prisma.StringNullableFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
};
export type UserCreateWithoutDispenseRecordsHandledInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutDispenseRecordsHandledInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutDispenseRecordsHandledInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedCreateWithoutDispenseRecordsHandledInput>;
};
export type UserUpsertWithoutDispenseRecordsHandledInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedUpdateWithoutDispenseRecordsHandledInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedCreateWithoutDispenseRecordsHandledInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutDispenseRecordsHandledInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutDispenseRecordsHandledInput, Prisma.UserUncheckedUpdateWithoutDispenseRecordsHandledInput>;
};
export type UserUpdateWithoutDispenseRecordsHandledInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutDispenseRecordsHandledInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutRadiologyOrdersOrderedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutRadiologyOrdersOrderedInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutRadiologyOrdersOrderedInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutRadiologyOrdersOrderedInput>;
};
export type UserUpsertWithoutRadiologyOrdersOrderedInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedUpdateWithoutRadiologyOrdersOrderedInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedCreateWithoutRadiologyOrdersOrderedInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutRadiologyOrdersOrderedInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutRadiologyOrdersOrderedInput, Prisma.UserUncheckedUpdateWithoutRadiologyOrdersOrderedInput>;
};
export type UserUpdateWithoutRadiologyOrdersOrderedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutRadiologyOrdersOrderedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutAuditLogsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
};
export type UserUpsertWithoutAuditLogsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAuditLogsInput, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAuditLogsInput, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
};
export type UserUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutNotificationsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    uploadedFiles?: Prisma.FileAttachmentCreateNestedManyWithoutUploadedByInput;
};
export type UserUncheckedCreateWithoutNotificationsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput;
};
export type UserCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
};
export type UserUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserCreateWithoutUploadedFilesInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    primaryLocation?: Prisma.LocationCreateNestedOneWithoutPrimaryUsersInput;
    otp?: Prisma.OtpCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutUploadedFilesInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    primaryLocationId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    otp?: Prisma.OtpUncheckedCreateNestedOneWithoutUserInput;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    memberships?: Prisma.MembershipUncheckedCreateNestedManyWithoutUserInput;
    invitesSent?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutInvitedByInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedCreateNestedManyWithoutAcceptedByInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedCreateNestedManyWithoutClinicianInput;
    encountersAsClinician?: Prisma.EncounterUncheckedCreateNestedManyWithoutClinicianInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedCreateNestedManyWithoutPrescribedByInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedCreateNestedManyWithoutOrderedByInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedCreateNestedManyWithoutAdmittedByInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedCreateNestedManyWithoutDischargedByInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedCreateNestedManyWithoutDispensedByInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedCreateNestedManyWithoutCreatedByInput;
    createdInvoices?: Prisma.InvoiceUncheckedCreateNestedManyWithoutCreatedByInput;
    createdPayments?: Prisma.PaymentUncheckedCreateNestedManyWithoutCreatedByInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutUploadedFilesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutUploadedFilesInput, Prisma.UserUncheckedCreateWithoutUploadedFilesInput>;
};
export type UserUpsertWithoutUploadedFilesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutUploadedFilesInput, Prisma.UserUncheckedUpdateWithoutUploadedFilesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutUploadedFilesInput, Prisma.UserUncheckedCreateWithoutUploadedFilesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutUploadedFilesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutUploadedFilesInput, Prisma.UserUncheckedUpdateWithoutUploadedFilesInput>;
};
export type UserUpdateWithoutUploadedFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocation?: Prisma.LocationUpdateOneWithoutPrimaryUsersNestedInput;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutUploadedFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    primaryLocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyPrimaryLocationInput = {
    id?: string;
    firstName: string;
    lastName: string;
    otherNames?: string | null;
    email: string;
    phone?: string | null;
    passwordHash?: string | null;
    hasPassword?: boolean;
    status?: $Enums.UserStatus;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type UserUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    otp?: Prisma.OtpUncheckedUpdateOneWithoutUserNestedInput;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    memberships?: Prisma.MembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitesSent?: Prisma.MembershipInviteUncheckedUpdateManyWithoutInvitedByNestedInput;
    invitesAccepted?: Prisma.MembershipInviteUncheckedUpdateManyWithoutAcceptedByNestedInput;
    appointmentsAsClinician?: Prisma.AppointmentUncheckedUpdateManyWithoutClinicianNestedInput;
    encountersAsClinician?: Prisma.EncounterUncheckedUpdateManyWithoutClinicianNestedInput;
    prescriptionsWritten?: Prisma.PrescriptionUncheckedUpdateManyWithoutPrescribedByNestedInput;
    labOrdersOrdered?: Prisma.LabOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    radiologyOrdersOrdered?: Prisma.RadiologyOrderUncheckedUpdateManyWithoutOrderedByNestedInput;
    admissionsAdmitted?: Prisma.AdmissionUncheckedUpdateManyWithoutAdmittedByNestedInput;
    admissionsDischarged?: Prisma.AdmissionUncheckedUpdateManyWithoutDischargedByNestedInput;
    dispenseRecordsHandled?: Prisma.DispenseRecordUncheckedUpdateManyWithoutDispensedByNestedInput;
    stockMovementsCreated?: Prisma.StockMovementUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdInvoices?: Prisma.InvoiceUncheckedUpdateManyWithoutCreatedByNestedInput;
    createdPayments?: Prisma.PaymentUncheckedUpdateManyWithoutCreatedByNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    uploadedFiles?: Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput;
};
export type UserUncheckedUpdateManyWithoutPrimaryLocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    otherNames?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    hasPassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type UserCountOutputType
 */
export type UserCountOutputType = {
    sessions: number;
    memberships: number;
    invitesSent: number;
    invitesAccepted: number;
    appointmentsAsClinician: number;
    encountersAsClinician: number;
    prescriptionsWritten: number;
    labOrdersOrdered: number;
    radiologyOrdersOrdered: number;
    admissionsAdmitted: number;
    admissionsDischarged: number;
    dispenseRecordsHandled: number;
    stockMovementsCreated: number;
    createdInvoices: number;
    createdPayments: number;
    auditLogs: number;
    notifications: number;
    uploadedFiles: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs;
    memberships?: boolean | UserCountOutputTypeCountMembershipsArgs;
    invitesSent?: boolean | UserCountOutputTypeCountInvitesSentArgs;
    invitesAccepted?: boolean | UserCountOutputTypeCountInvitesAcceptedArgs;
    appointmentsAsClinician?: boolean | UserCountOutputTypeCountAppointmentsAsClinicianArgs;
    encountersAsClinician?: boolean | UserCountOutputTypeCountEncountersAsClinicianArgs;
    prescriptionsWritten?: boolean | UserCountOutputTypeCountPrescriptionsWrittenArgs;
    labOrdersOrdered?: boolean | UserCountOutputTypeCountLabOrdersOrderedArgs;
    radiologyOrdersOrdered?: boolean | UserCountOutputTypeCountRadiologyOrdersOrderedArgs;
    admissionsAdmitted?: boolean | UserCountOutputTypeCountAdmissionsAdmittedArgs;
    admissionsDischarged?: boolean | UserCountOutputTypeCountAdmissionsDischargedArgs;
    dispenseRecordsHandled?: boolean | UserCountOutputTypeCountDispenseRecordsHandledArgs;
    stockMovementsCreated?: boolean | UserCountOutputTypeCountStockMovementsCreatedArgs;
    createdInvoices?: boolean | UserCountOutputTypeCountCreatedInvoicesArgs;
    createdPayments?: boolean | UserCountOutputTypeCountCreatedPaymentsArgs;
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs;
    notifications?: boolean | UserCountOutputTypeCountNotificationsArgs;
    uploadedFiles?: boolean | UserCountOutputTypeCountUploadedFilesArgs;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountInvitesSentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountInvitesAcceptedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipInviteWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAppointmentsAsClinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountEncountersAsClinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EncounterWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountPrescriptionsWrittenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PrescriptionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountLabOrdersOrderedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LabOrderWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountRadiologyOrdersOrderedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RadiologyOrderWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAdmissionsAdmittedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdmissionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAdmissionsDischargedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdmissionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountDispenseRecordsHandledArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DispenseRecordWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountStockMovementsCreatedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StockMovementWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCreatedInvoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InvoiceWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCreatedPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountUploadedFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FileAttachmentWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    otherNames?: boolean;
    email?: boolean;
    phone?: boolean;
    passwordHash?: boolean;
    hasPassword?: boolean;
    status?: boolean;
    lastLoginAt?: boolean;
    primaryLocationId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    primaryLocation?: boolean | Prisma.User$primaryLocationArgs<ExtArgs>;
    otp?: boolean | Prisma.User$otpArgs<ExtArgs>;
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    memberships?: boolean | Prisma.User$membershipsArgs<ExtArgs>;
    invitesSent?: boolean | Prisma.User$invitesSentArgs<ExtArgs>;
    invitesAccepted?: boolean | Prisma.User$invitesAcceptedArgs<ExtArgs>;
    appointmentsAsClinician?: boolean | Prisma.User$appointmentsAsClinicianArgs<ExtArgs>;
    encountersAsClinician?: boolean | Prisma.User$encountersAsClinicianArgs<ExtArgs>;
    prescriptionsWritten?: boolean | Prisma.User$prescriptionsWrittenArgs<ExtArgs>;
    labOrdersOrdered?: boolean | Prisma.User$labOrdersOrderedArgs<ExtArgs>;
    radiologyOrdersOrdered?: boolean | Prisma.User$radiologyOrdersOrderedArgs<ExtArgs>;
    admissionsAdmitted?: boolean | Prisma.User$admissionsAdmittedArgs<ExtArgs>;
    admissionsDischarged?: boolean | Prisma.User$admissionsDischargedArgs<ExtArgs>;
    dispenseRecordsHandled?: boolean | Prisma.User$dispenseRecordsHandledArgs<ExtArgs>;
    stockMovementsCreated?: boolean | Prisma.User$stockMovementsCreatedArgs<ExtArgs>;
    createdInvoices?: boolean | Prisma.User$createdInvoicesArgs<ExtArgs>;
    createdPayments?: boolean | Prisma.User$createdPaymentsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.User$auditLogsArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    uploadedFiles?: boolean | Prisma.User$uploadedFilesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    otherNames?: boolean;
    email?: boolean;
    phone?: boolean;
    passwordHash?: boolean;
    hasPassword?: boolean;
    status?: boolean;
    lastLoginAt?: boolean;
    primaryLocationId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "firstName" | "lastName" | "otherNames" | "email" | "phone" | "passwordHash" | "hasPassword" | "status" | "lastLoginAt" | "primaryLocationId" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    primaryLocation?: boolean | Prisma.User$primaryLocationArgs<ExtArgs>;
    otp?: boolean | Prisma.User$otpArgs<ExtArgs>;
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    memberships?: boolean | Prisma.User$membershipsArgs<ExtArgs>;
    invitesSent?: boolean | Prisma.User$invitesSentArgs<ExtArgs>;
    invitesAccepted?: boolean | Prisma.User$invitesAcceptedArgs<ExtArgs>;
    appointmentsAsClinician?: boolean | Prisma.User$appointmentsAsClinicianArgs<ExtArgs>;
    encountersAsClinician?: boolean | Prisma.User$encountersAsClinicianArgs<ExtArgs>;
    prescriptionsWritten?: boolean | Prisma.User$prescriptionsWrittenArgs<ExtArgs>;
    labOrdersOrdered?: boolean | Prisma.User$labOrdersOrderedArgs<ExtArgs>;
    radiologyOrdersOrdered?: boolean | Prisma.User$radiologyOrdersOrderedArgs<ExtArgs>;
    admissionsAdmitted?: boolean | Prisma.User$admissionsAdmittedArgs<ExtArgs>;
    admissionsDischarged?: boolean | Prisma.User$admissionsDischargedArgs<ExtArgs>;
    dispenseRecordsHandled?: boolean | Prisma.User$dispenseRecordsHandledArgs<ExtArgs>;
    stockMovementsCreated?: boolean | Prisma.User$stockMovementsCreatedArgs<ExtArgs>;
    createdInvoices?: boolean | Prisma.User$createdInvoicesArgs<ExtArgs>;
    createdPayments?: boolean | Prisma.User$createdPaymentsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.User$auditLogsArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    uploadedFiles?: boolean | Prisma.User$uploadedFilesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        primaryLocation: Prisma.$LocationPayload<ExtArgs> | null;
        otp: Prisma.$OtpPayload<ExtArgs> | null;
        sessions: Prisma.$SessionPayload<ExtArgs>[];
        memberships: Prisma.$MembershipPayload<ExtArgs>[];
        invitesSent: Prisma.$MembershipInvitePayload<ExtArgs>[];
        invitesAccepted: Prisma.$MembershipInvitePayload<ExtArgs>[];
        appointmentsAsClinician: Prisma.$AppointmentPayload<ExtArgs>[];
        encountersAsClinician: Prisma.$EncounterPayload<ExtArgs>[];
        prescriptionsWritten: Prisma.$PrescriptionPayload<ExtArgs>[];
        labOrdersOrdered: Prisma.$LabOrderPayload<ExtArgs>[];
        radiologyOrdersOrdered: Prisma.$RadiologyOrderPayload<ExtArgs>[];
        admissionsAdmitted: Prisma.$AdmissionPayload<ExtArgs>[];
        admissionsDischarged: Prisma.$AdmissionPayload<ExtArgs>[];
        dispenseRecordsHandled: Prisma.$DispenseRecordPayload<ExtArgs>[];
        stockMovementsCreated: Prisma.$StockMovementPayload<ExtArgs>[];
        createdInvoices: Prisma.$InvoicePayload<ExtArgs>[];
        createdPayments: Prisma.$PaymentPayload<ExtArgs>[];
        auditLogs: Prisma.$AuditLogPayload<ExtArgs>[];
        notifications: Prisma.$NotificationPayload<ExtArgs>[];
        uploadedFiles: Prisma.$FileAttachmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        firstName: string;
        lastName: string;
        otherNames: string | null;
        email: string;
        phone: string | null;
        passwordHash: string | null;
        hasPassword: boolean;
        status: $Enums.UserStatus;
        lastLoginAt: Date | null;
        primaryLocationId: string | null;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     *
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     *
     */
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     *
     */
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User model
     */
    readonly fields: UserFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    primaryLocation<T extends Prisma.User$primaryLocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$primaryLocationArgs<ExtArgs>>): Prisma.Prisma__LocationClient<runtime.Types.Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    otp<T extends Prisma.User$otpArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$otpArgs<ExtArgs>>): Prisma.Prisma__OtpClient<runtime.Types.Result.GetResult<Prisma.$OtpPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    sessions<T extends Prisma.User$sessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    memberships<T extends Prisma.User$membershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$membershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invitesSent<T extends Prisma.User$invitesSentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$invitesSentArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invitesAccepted<T extends Prisma.User$invitesAcceptedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$invitesAcceptedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointmentsAsClinician<T extends Prisma.User$appointmentsAsClinicianArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$appointmentsAsClinicianArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    encountersAsClinician<T extends Prisma.User$encountersAsClinicianArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$encountersAsClinicianArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EncounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    prescriptionsWritten<T extends Prisma.User$prescriptionsWrittenArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$prescriptionsWrittenArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PrescriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    labOrdersOrdered<T extends Prisma.User$labOrdersOrderedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$labOrdersOrderedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LabOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    radiologyOrdersOrdered<T extends Prisma.User$radiologyOrdersOrderedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$radiologyOrdersOrderedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RadiologyOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    admissionsAdmitted<T extends Prisma.User$admissionsAdmittedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$admissionsAdmittedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    admissionsDischarged<T extends Prisma.User$admissionsDischargedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$admissionsDischargedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dispenseRecordsHandled<T extends Prisma.User$dispenseRecordsHandledArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$dispenseRecordsHandledArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DispenseRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    stockMovementsCreated<T extends Prisma.User$stockMovementsCreatedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$stockMovementsCreatedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StockMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    createdInvoices<T extends Prisma.User$createdInvoicesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$createdInvoicesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    createdPayments<T extends Prisma.User$createdPaymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$createdPaymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditLogs<T extends Prisma.User$auditLogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.User$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    uploadedFiles<T extends Prisma.User$uploadedFilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$uploadedFilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the User model
 */
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly firstName: Prisma.FieldRef<"User", 'String'>;
    readonly lastName: Prisma.FieldRef<"User", 'String'>;
    readonly otherNames: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly phone: Prisma.FieldRef<"User", 'String'>;
    readonly passwordHash: Prisma.FieldRef<"User", 'String'>;
    readonly hasPassword: Prisma.FieldRef<"User", 'Boolean'>;
    readonly status: Prisma.FieldRef<"User", 'UserStatus'>;
    readonly lastLoginAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly primaryLocationId: Prisma.FieldRef<"User", 'String'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
/**
 * User findUnique
 */
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findUniqueOrThrow
 */
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findFirst
 */
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findFirstOrThrow
 */
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findMany
 */
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Users to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User create
 */
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a User.
     */
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
/**
 * User createMany
 */
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User update
 */
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a User.
     */
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    /**
     * Choose, which User to update.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User updateMany
 */
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User upsert
 */
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: Prisma.UserWhereUniqueInput;
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
/**
 * User delete
 */
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which User to delete.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User deleteMany
 */
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to delete.
     */
    limit?: number;
};
/**
 * User.primaryLocation
 */
export type User$primaryLocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.otp
 */
export type User$otpArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Otp
     */
    select?: Prisma.OtpSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Otp
     */
    omit?: Prisma.OtpOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.OtpInclude<ExtArgs> | null;
    where?: Prisma.OtpWhereInput;
};
/**
 * User.sessions
 */
export type User$sessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: Prisma.SessionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Session
     */
    omit?: Prisma.SessionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SessionInclude<ExtArgs> | null;
    where?: Prisma.SessionWhereInput;
    orderBy?: Prisma.SessionOrderByWithRelationInput | Prisma.SessionOrderByWithRelationInput[];
    cursor?: Prisma.SessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionScalarFieldEnum | Prisma.SessionScalarFieldEnum[];
};
/**
 * User.memberships
 */
export type User$membershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.invitesSent
 */
export type User$invitesSentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.invitesAccepted
 */
export type User$invitesAcceptedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.appointmentsAsClinician
 */
export type User$appointmentsAsClinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.encountersAsClinician
 */
export type User$encountersAsClinicianArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.prescriptionsWritten
 */
export type User$prescriptionsWrittenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.labOrdersOrdered
 */
export type User$labOrdersOrderedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.radiologyOrdersOrdered
 */
export type User$radiologyOrdersOrderedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.admissionsAdmitted
 */
export type User$admissionsAdmittedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.admissionsDischarged
 */
export type User$admissionsDischargedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.dispenseRecordsHandled
 */
export type User$dispenseRecordsHandledArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DispenseRecord
     */
    select?: Prisma.DispenseRecordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the DispenseRecord
     */
    omit?: Prisma.DispenseRecordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DispenseRecordInclude<ExtArgs> | null;
    where?: Prisma.DispenseRecordWhereInput;
    orderBy?: Prisma.DispenseRecordOrderByWithRelationInput | Prisma.DispenseRecordOrderByWithRelationInput[];
    cursor?: Prisma.DispenseRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DispenseRecordScalarFieldEnum | Prisma.DispenseRecordScalarFieldEnum[];
};
/**
 * User.stockMovementsCreated
 */
export type User$stockMovementsCreatedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockMovement
     */
    select?: Prisma.StockMovementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StockMovement
     */
    omit?: Prisma.StockMovementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.StockMovementInclude<ExtArgs> | null;
    where?: Prisma.StockMovementWhereInput;
    orderBy?: Prisma.StockMovementOrderByWithRelationInput | Prisma.StockMovementOrderByWithRelationInput[];
    cursor?: Prisma.StockMovementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StockMovementScalarFieldEnum | Prisma.StockMovementScalarFieldEnum[];
};
/**
 * User.createdInvoices
 */
export type User$createdInvoicesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.createdPayments
 */
export type User$createdPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * User.auditLogs
 */
export type User$auditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: Prisma.AuditLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: Prisma.AuditLogOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AuditLogInclude<ExtArgs> | null;
    where?: Prisma.AuditLogWhereInput;
    orderBy?: Prisma.AuditLogOrderByWithRelationInput | Prisma.AuditLogOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogScalarFieldEnum | Prisma.AuditLogScalarFieldEnum[];
};
/**
 * User.notifications
 */
export type User$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: Prisma.NotificationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Notification
     */
    omit?: Prisma.NotificationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NotificationInclude<ExtArgs> | null;
    where?: Prisma.NotificationWhereInput;
    orderBy?: Prisma.NotificationOrderByWithRelationInput | Prisma.NotificationOrderByWithRelationInput[];
    cursor?: Prisma.NotificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationScalarFieldEnum | Prisma.NotificationScalarFieldEnum[];
};
/**
 * User.uploadedFiles
 */
export type User$uploadedFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    where?: Prisma.FileAttachmentWhereInput;
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FileAttachmentScalarFieldEnum | Prisma.FileAttachmentScalarFieldEnum[];
};
/**
 * User without action
 */
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=User.d.ts.map