import type * as runtime from "@prisma/client/runtime/client";
import * as $Enums from "./enums";
import type * as Prisma from "./internal/prismaNamespace";
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type EnumMembershipTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipType | Prisma.EnumMembershipTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipType[];
    notIn?: $Enums.MembershipType[];
    not?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel> | $Enums.MembershipType;
};
export type EnumMembershipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipStatus | Prisma.EnumMembershipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipStatus[];
    notIn?: $Enums.MembershipStatus[];
    not?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel> | $Enums.MembershipStatus;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type EnumMembershipTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipType | Prisma.EnumMembershipTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipType[];
    notIn?: $Enums.MembershipType[];
    not?: Prisma.NestedEnumMembershipTypeWithAggregatesFilter<$PrismaModel> | $Enums.MembershipType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel>;
};
export type EnumMembershipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipStatus | Prisma.EnumMembershipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipStatus[];
    notIn?: $Enums.MembershipStatus[];
    not?: Prisma.NestedEnumMembershipStatusWithAggregatesFilter<$PrismaModel> | $Enums.MembershipStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type EnumInviteStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InviteStatus | Prisma.EnumInviteStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InviteStatus[];
    notIn?: $Enums.InviteStatus[];
    not?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel> | $Enums.InviteStatus;
};
export type EnumInviteStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InviteStatus | Prisma.EnumInviteStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InviteStatus[];
    notIn?: $Enums.InviteStatus[];
    not?: Prisma.NestedEnumInviteStatusWithAggregatesFilter<$PrismaModel> | $Enums.InviteStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel>;
};
export type EnumOtpPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | Prisma.EnumOtpPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.OtpPurpose[];
    notIn?: $Enums.OtpPurpose[];
    not?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel> | $Enums.OtpPurpose;
};
export type IntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type EnumOtpPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | Prisma.EnumOtpPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.OtpPurpose[];
    notIn?: $Enums.OtpPurpose[];
    not?: Prisma.NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel> | $Enums.OtpPurpose;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel>;
};
export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type EnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus;
};
export type EnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
};
export type EnumSessionRevokedReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokedReason | Prisma.EnumSessionRevokedReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokedReason[] | null;
    notIn?: $Enums.SessionRevokedReason[] | null;
    not?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokedReason | null;
};
export type EnumSessionRevokedReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokedReason | Prisma.EnumSessionRevokedReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokedReason[] | null;
    notIn?: $Enums.SessionRevokedReason[] | null;
    not?: Prisma.NestedEnumSessionRevokedReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokedReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel>;
};
export type EnumAdmissionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmissionStatus | Prisma.EnumAdmissionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AdmissionStatus[];
    notIn?: $Enums.AdmissionStatus[];
    not?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel> | $Enums.AdmissionStatus;
};
export type EnumAdmissionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmissionStatus | Prisma.EnumAdmissionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AdmissionStatus[];
    notIn?: $Enums.AdmissionStatus[];
    not?: Prisma.NestedEnumAdmissionStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmissionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel>;
};
export type EnumAppointmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AppointmentStatus | Prisma.EnumAppointmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AppointmentStatus[];
    notIn?: $Enums.AppointmentStatus[];
    not?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel> | $Enums.AppointmentStatus;
};
export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type JsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type EnumAppointmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AppointmentStatus | Prisma.EnumAppointmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AppointmentStatus[];
    notIn?: $Enums.AppointmentStatus[];
    not?: Prisma.NestedEnumAppointmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.AppointmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel>;
};
export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
};
export type EnumDiagnosesTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiagnosesType | Prisma.EnumDiagnosesTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiagnosesType[];
    notIn?: $Enums.DiagnosesType[];
    not?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel> | $Enums.DiagnosesType;
};
export type EnumDiagnosesTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiagnosesType | Prisma.EnumDiagnosesTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiagnosesType[];
    notIn?: $Enums.DiagnosesType[];
    not?: Prisma.NestedEnumDiagnosesTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiagnosesType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel>;
};
export type EnumEncounterTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterType | Prisma.EnumEncounterTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterType[];
    notIn?: $Enums.EncounterType[];
    not?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel> | $Enums.EncounterType;
};
export type EnumEncounterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterStatus | Prisma.EnumEncounterStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterStatus[];
    notIn?: $Enums.EncounterStatus[];
    not?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel> | $Enums.EncounterStatus;
};
export type EnumEncounterTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterType | Prisma.EnumEncounterTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterType[];
    notIn?: $Enums.EncounterType[];
    not?: Prisma.NestedEnumEncounterTypeWithAggregatesFilter<$PrismaModel> | $Enums.EncounterType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel>;
};
export type EnumEncounterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterStatus | Prisma.EnumEncounterStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterStatus[];
    notIn?: $Enums.EncounterStatus[];
    not?: Prisma.NestedEnumEncounterStatusWithAggregatesFilter<$PrismaModel> | $Enums.EncounterStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel>;
};
export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type EnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[];
    notIn?: $Enums.InvoiceStatus[];
    not?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus;
};
export type EnumCurrencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | Prisma.EnumCurrencyFieldRefInput<$PrismaModel>;
    in?: $Enums.Currency[];
    notIn?: $Enums.Currency[];
    not?: Prisma.NestedEnumCurrencyFilter<$PrismaModel> | $Enums.Currency;
};
export type EnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[];
    notIn?: $Enums.InvoiceStatus[];
    not?: Prisma.NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
};
export type EnumCurrencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | Prisma.EnumCurrencyFieldRefInput<$PrismaModel>;
    in?: $Enums.Currency[];
    notIn?: $Enums.Currency[];
    not?: Prisma.NestedEnumCurrencyWithAggregatesFilter<$PrismaModel> | $Enums.Currency;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCurrencyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCurrencyFilter<$PrismaModel>;
};
export type DecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type EnumPaymentProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentProvider[] | null;
    notIn?: $Enums.PaymentProvider[] | null;
    not?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel> | $Enums.PaymentProvider | null;
};
export type EnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus;
};
export type EnumPaymentMethodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | Prisma.EnumPaymentMethodFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentMethod[] | null;
    notIn?: $Enums.PaymentMethod[] | null;
    not?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel> | $Enums.PaymentMethod | null;
};
export type EnumPaymentProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentProvider[] | null;
    notIn?: $Enums.PaymentProvider[] | null;
    not?: Prisma.NestedEnumPaymentProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProvider | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel>;
};
export type EnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
};
export type EnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | Prisma.EnumPaymentMethodFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentMethod[] | null;
    notIn?: $Enums.PaymentMethod[] | null;
    not?: Prisma.NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel>;
};
export type EnumInventoryItemTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryItemType | Prisma.EnumInventoryItemTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.InventoryItemType[];
    notIn?: $Enums.InventoryItemType[];
    not?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel> | $Enums.InventoryItemType;
};
export type EnumInventoryItemTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryItemType | Prisma.EnumInventoryItemTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.InventoryItemType[];
    notIn?: $Enums.InventoryItemType[];
    not?: Prisma.NestedEnumInventoryItemTypeWithAggregatesFilter<$PrismaModel> | $Enums.InventoryItemType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel>;
};
export type EnumStockMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.StockMovementType | Prisma.EnumStockMovementTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StockMovementType[];
    notIn?: $Enums.StockMovementType[];
    not?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel> | $Enums.StockMovementType;
};
export type EnumStockMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StockMovementType | Prisma.EnumStockMovementTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StockMovementType[];
    notIn?: $Enums.StockMovementType[];
    not?: Prisma.NestedEnumStockMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.StockMovementType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel>;
};
export type EnumLocationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationStatus | Prisma.EnumLocationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationStatus[];
    notIn?: $Enums.LocationStatus[];
    not?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel> | $Enums.LocationStatus;
};
export type EnumLocationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | Prisma.EnumLocationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationType[];
    notIn?: $Enums.LocationType[];
    not?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel> | $Enums.LocationType;
};
export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type EnumLocationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationStatus | Prisma.EnumLocationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationStatus[];
    notIn?: $Enums.LocationStatus[];
    not?: Prisma.NestedEnumLocationStatusWithAggregatesFilter<$PrismaModel> | $Enums.LocationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel>;
};
export type EnumLocationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | Prisma.EnumLocationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationType[];
    notIn?: $Enums.LocationType[];
    not?: Prisma.NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel> | $Enums.LocationType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel>;
};
export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
};
export type EnumBedStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BedStatus | Prisma.EnumBedStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.BedStatus[];
    notIn?: $Enums.BedStatus[];
    not?: Prisma.NestedEnumBedStatusFilter<$PrismaModel> | $Enums.BedStatus;
};
export type EnumBedStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BedStatus | Prisma.EnumBedStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.BedStatus[];
    notIn?: $Enums.BedStatus[];
    not?: Prisma.NestedEnumBedStatusWithAggregatesFilter<$PrismaModel> | $Enums.BedStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBedStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBedStatusFilter<$PrismaModel>;
};
export type EnumAllergySeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.AllergySeverity | Prisma.EnumAllergySeverityFieldRefInput<$PrismaModel>;
    in?: $Enums.AllergySeverity[];
    notIn?: $Enums.AllergySeverity[];
    not?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel> | $Enums.AllergySeverity;
};
export type EnumAllergySeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllergySeverity | Prisma.EnumAllergySeverityFieldRefInput<$PrismaModel>;
    in?: $Enums.AllergySeverity[];
    notIn?: $Enums.AllergySeverity[];
    not?: Prisma.NestedEnumAllergySeverityWithAggregatesFilter<$PrismaModel> | $Enums.AllergySeverity;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel>;
};
export type EnumSexFilter<$PrismaModel = never> = {
    equals?: $Enums.Sex | Prisma.EnumSexFieldRefInput<$PrismaModel>;
    in?: $Enums.Sex[];
    notIn?: $Enums.Sex[];
    not?: Prisma.NestedEnumSexFilter<$PrismaModel> | $Enums.Sex;
};
export type EnumGenderFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel>;
    in?: $Enums.Gender[];
    notIn?: $Enums.Gender[];
    not?: Prisma.NestedEnumGenderFilter<$PrismaModel> | $Enums.Gender;
};
export type EnumPatientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PatientStatus | Prisma.EnumPatientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PatientStatus[];
    notIn?: $Enums.PatientStatus[];
    not?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel> | $Enums.PatientStatus;
};
export type EnumSexWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Sex | Prisma.EnumSexFieldRefInput<$PrismaModel>;
    in?: $Enums.Sex[];
    notIn?: $Enums.Sex[];
    not?: Prisma.NestedEnumSexWithAggregatesFilter<$PrismaModel> | $Enums.Sex;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSexFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSexFilter<$PrismaModel>;
};
export type EnumGenderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel>;
    in?: $Enums.Gender[];
    notIn?: $Enums.Gender[];
    not?: Prisma.NestedEnumGenderWithAggregatesFilter<$PrismaModel> | $Enums.Gender;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGenderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGenderFilter<$PrismaModel>;
};
export type EnumPatientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PatientStatus | Prisma.EnumPatientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PatientStatus[];
    notIn?: $Enums.PatientStatus[];
    not?: Prisma.NestedEnumPatientStatusWithAggregatesFilter<$PrismaModel> | $Enums.PatientStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel>;
};
export type EnumDispenseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DispenseStatus | Prisma.EnumDispenseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.DispenseStatus[];
    notIn?: $Enums.DispenseStatus[];
    not?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel> | $Enums.DispenseStatus;
};
export type EnumDispenseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DispenseStatus | Prisma.EnumDispenseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.DispenseStatus[];
    notIn?: $Enums.DispenseStatus[];
    not?: Prisma.NestedEnumDispenseStatusWithAggregatesFilter<$PrismaModel> | $Enums.DispenseStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel>;
};
export type JsonFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>, Required<JsonFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>;
export type JsonFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type JsonWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonFilter<$PrismaModel>;
};
export type EnumAuditActionFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditAction | Prisma.EnumAuditActionFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditAction[];
    notIn?: $Enums.AuditAction[];
    not?: Prisma.NestedEnumAuditActionFilter<$PrismaModel> | $Enums.AuditAction;
};
export type EnumAuditActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditAction | Prisma.EnumAuditActionFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditAction[];
    notIn?: $Enums.AuditAction[];
    not?: Prisma.NestedEnumAuditActionWithAggregatesFilter<$PrismaModel> | $Enums.AuditAction;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuditActionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuditActionFilter<$PrismaModel>;
};
export type EnumNotificationChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | Prisma.EnumNotificationChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationChannel[];
    notIn?: $Enums.NotificationChannel[];
    not?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel> | $Enums.NotificationChannel;
};
export type EnumNotificationChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | Prisma.EnumNotificationChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationChannel[];
    notIn?: $Enums.NotificationChannel[];
    not?: Prisma.NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel> | $Enums.NotificationChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel>;
};
export type EnumPlanTierFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | Prisma.EnumPlanTierFieldRefInput<$PrismaModel>;
    in?: $Enums.PlanTier[];
    notIn?: $Enums.PlanTier[];
    not?: Prisma.NestedEnumPlanTierFilter<$PrismaModel> | $Enums.PlanTier;
};
export type EnumPlanTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | Prisma.EnumPlanTierFieldRefInput<$PrismaModel>;
    in?: $Enums.PlanTier[];
    notIn?: $Enums.PlanTier[];
    not?: Prisma.NestedEnumPlanTierWithAggregatesFilter<$PrismaModel> | $Enums.PlanTier;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPlanTierFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPlanTierFilter<$PrismaModel>;
};
export type EnumBillingIntervalFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingInterval | Prisma.EnumBillingIntervalFieldRefInput<$PrismaModel>;
    in?: $Enums.BillingInterval[];
    notIn?: $Enums.BillingInterval[];
    not?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel> | $Enums.BillingInterval;
};
export type EnumBillingIntervalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingInterval | Prisma.EnumBillingIntervalFieldRefInput<$PrismaModel>;
    in?: $Enums.BillingInterval[];
    notIn?: $Enums.BillingInterval[];
    not?: Prisma.NestedEnumBillingIntervalWithAggregatesFilter<$PrismaModel> | $Enums.BillingInterval;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel>;
};
export type EnumPaymentProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProvider[];
    notIn?: $Enums.PaymentProvider[];
    not?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel> | $Enums.PaymentProvider;
};
export type EnumPaymentProviderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProviderStatus | Prisma.EnumPaymentProviderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProviderStatus[];
    notIn?: $Enums.PaymentProviderStatus[];
    not?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel> | $Enums.PaymentProviderStatus;
};
export type EnumPaymentProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProvider[];
    notIn?: $Enums.PaymentProvider[];
    not?: Prisma.NestedEnumPaymentProviderWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProvider;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel>;
};
export type EnumPaymentProviderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProviderStatus | Prisma.EnumPaymentProviderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProviderStatus[];
    notIn?: $Enums.PaymentProviderStatus[];
    not?: Prisma.NestedEnumPaymentProviderStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProviderStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel>;
};
export type EnumLimitKeyFilter<$PrismaModel = never> = {
    equals?: $Enums.LimitKey | Prisma.EnumLimitKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.LimitKey[];
    notIn?: $Enums.LimitKey[];
    not?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel> | $Enums.LimitKey;
};
export type EnumLimitKeyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LimitKey | Prisma.EnumLimitKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.LimitKey[];
    notIn?: $Enums.LimitKey[];
    not?: Prisma.NestedEnumLimitKeyWithAggregatesFilter<$PrismaModel> | $Enums.LimitKey;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel>;
};
export type EnumFeatureKeyFilter<$PrismaModel = never> = {
    equals?: $Enums.FeatureKey | Prisma.EnumFeatureKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.FeatureKey[];
    notIn?: $Enums.FeatureKey[];
    not?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel> | $Enums.FeatureKey;
};
export type EnumFeatureKeyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FeatureKey | Prisma.EnumFeatureKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.FeatureKey[];
    notIn?: $Enums.FeatureKey[];
    not?: Prisma.NestedEnumFeatureKeyWithAggregatesFilter<$PrismaModel> | $Enums.FeatureKey;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel>;
};
export type EnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionStatus[];
    notIn?: $Enums.SubscriptionStatus[];
    not?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus;
};
export type EnumPendingChangeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PendingChangeType | Prisma.EnumPendingChangeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PendingChangeType[];
    notIn?: $Enums.PendingChangeType[];
    not?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel> | $Enums.PendingChangeType;
};
export type EnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionStatus[];
    notIn?: $Enums.SubscriptionStatus[];
    not?: Prisma.NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel>;
};
export type EnumPendingChangeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PendingChangeType | Prisma.EnumPendingChangeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PendingChangeType[];
    notIn?: $Enums.PendingChangeType[];
    not?: Prisma.NestedEnumPendingChangeTypeWithAggregatesFilter<$PrismaModel> | $Enums.PendingChangeType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel>;
};
export type EnumWebhookStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookStatus | Prisma.EnumWebhookStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.WebhookStatus[];
    notIn?: $Enums.WebhookStatus[];
    not?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel> | $Enums.WebhookStatus;
};
export type EnumWebhookStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookStatus | Prisma.EnumWebhookStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.WebhookStatus[];
    notIn?: $Enums.WebhookStatus[];
    not?: Prisma.NestedEnumWebhookStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel>;
};
export type EnumSubscriptionEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionEventType | Prisma.EnumSubscriptionEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionEventType[];
    notIn?: $Enums.SubscriptionEventType[];
    not?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel> | $Enums.SubscriptionEventType;
};
export type EnumSubscriptionStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SubscriptionStatus[] | null;
    notIn?: $Enums.SubscriptionStatus[] | null;
    not?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel> | $Enums.SubscriptionStatus | null;
};
export type EnumSubscriptionEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionEventType | Prisma.EnumSubscriptionEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionEventType[];
    notIn?: $Enums.SubscriptionEventType[];
    not?: Prisma.NestedEnumSubscriptionEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel>;
};
export type EnumSubscriptionStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SubscriptionStatus[] | null;
    notIn?: $Enums.SubscriptionStatus[] | null;
    not?: Prisma.NestedEnumSubscriptionStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel>;
};
export type EnumTenantStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TenantStatus | Prisma.EnumTenantStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TenantStatus[];
    notIn?: $Enums.TenantStatus[];
    not?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel> | $Enums.TenantStatus;
};
export type EnumTenantStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TenantStatus | Prisma.EnumTenantStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TenantStatus[];
    notIn?: $Enums.TenantStatus[];
    not?: Prisma.NestedEnumTenantStatusWithAggregatesFilter<$PrismaModel> | $Enums.TenantStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel>;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedEnumMembershipTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipType | Prisma.EnumMembershipTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipType[];
    notIn?: $Enums.MembershipType[];
    not?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel> | $Enums.MembershipType;
};
export type NestedEnumMembershipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipStatus | Prisma.EnumMembershipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipStatus[];
    notIn?: $Enums.MembershipStatus[];
    not?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel> | $Enums.MembershipStatus;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedEnumMembershipTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipType | Prisma.EnumMembershipTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipType[];
    notIn?: $Enums.MembershipType[];
    not?: Prisma.NestedEnumMembershipTypeWithAggregatesFilter<$PrismaModel> | $Enums.MembershipType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMembershipTypeFilter<$PrismaModel>;
};
export type NestedEnumMembershipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MembershipStatus | Prisma.EnumMembershipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MembershipStatus[];
    notIn?: $Enums.MembershipStatus[];
    not?: Prisma.NestedEnumMembershipStatusWithAggregatesFilter<$PrismaModel> | $Enums.MembershipStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMembershipStatusFilter<$PrismaModel>;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedEnumInviteStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InviteStatus | Prisma.EnumInviteStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InviteStatus[];
    notIn?: $Enums.InviteStatus[];
    not?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel> | $Enums.InviteStatus;
};
export type NestedEnumInviteStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InviteStatus | Prisma.EnumInviteStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InviteStatus[];
    notIn?: $Enums.InviteStatus[];
    not?: Prisma.NestedEnumInviteStatusWithAggregatesFilter<$PrismaModel> | $Enums.InviteStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInviteStatusFilter<$PrismaModel>;
};
export type NestedEnumOtpPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | Prisma.EnumOtpPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.OtpPurpose[];
    notIn?: $Enums.OtpPurpose[];
    not?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel> | $Enums.OtpPurpose;
};
export type NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | Prisma.EnumOtpPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.OtpPurpose[];
    notIn?: $Enums.OtpPurpose[];
    not?: Prisma.NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel> | $Enums.OtpPurpose;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOtpPurposeFilter<$PrismaModel>;
};
export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatFilter<$PrismaModel> | number;
};
export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type NestedEnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus;
};
export type NestedEnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
};
export type NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokedReason | Prisma.EnumSessionRevokedReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokedReason[] | null;
    notIn?: $Enums.SessionRevokedReason[] | null;
    not?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokedReason | null;
};
export type NestedEnumSessionRevokedReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokedReason | Prisma.EnumSessionRevokedReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokedReason[] | null;
    notIn?: $Enums.SessionRevokedReason[] | null;
    not?: Prisma.NestedEnumSessionRevokedReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokedReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSessionRevokedReasonNullableFilter<$PrismaModel>;
};
export type NestedEnumAdmissionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmissionStatus | Prisma.EnumAdmissionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AdmissionStatus[];
    notIn?: $Enums.AdmissionStatus[];
    not?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel> | $Enums.AdmissionStatus;
};
export type NestedEnumAdmissionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdmissionStatus | Prisma.EnumAdmissionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AdmissionStatus[];
    notIn?: $Enums.AdmissionStatus[];
    not?: Prisma.NestedEnumAdmissionStatusWithAggregatesFilter<$PrismaModel> | $Enums.AdmissionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAdmissionStatusFilter<$PrismaModel>;
};
export type NestedEnumAppointmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AppointmentStatus | Prisma.EnumAppointmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AppointmentStatus[];
    notIn?: $Enums.AppointmentStatus[];
    not?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel> | $Enums.AppointmentStatus;
};
export type NestedEnumAppointmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AppointmentStatus | Prisma.EnumAppointmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AppointmentStatus[];
    notIn?: $Enums.AppointmentStatus[];
    not?: Prisma.NestedEnumAppointmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.AppointmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAppointmentStatusFilter<$PrismaModel>;
};
export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type NestedJsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedEnumDiagnosesTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiagnosesType | Prisma.EnumDiagnosesTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiagnosesType[];
    notIn?: $Enums.DiagnosesType[];
    not?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel> | $Enums.DiagnosesType;
};
export type NestedEnumDiagnosesTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiagnosesType | Prisma.EnumDiagnosesTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiagnosesType[];
    notIn?: $Enums.DiagnosesType[];
    not?: Prisma.NestedEnumDiagnosesTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiagnosesType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDiagnosesTypeFilter<$PrismaModel>;
};
export type NestedEnumEncounterTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterType | Prisma.EnumEncounterTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterType[];
    notIn?: $Enums.EncounterType[];
    not?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel> | $Enums.EncounterType;
};
export type NestedEnumEncounterStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterStatus | Prisma.EnumEncounterStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterStatus[];
    notIn?: $Enums.EncounterStatus[];
    not?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel> | $Enums.EncounterStatus;
};
export type NestedEnumEncounterTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterType | Prisma.EnumEncounterTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterType[];
    notIn?: $Enums.EncounterType[];
    not?: Prisma.NestedEnumEncounterTypeWithAggregatesFilter<$PrismaModel> | $Enums.EncounterType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEncounterTypeFilter<$PrismaModel>;
};
export type NestedEnumEncounterStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EncounterStatus | Prisma.EnumEncounterStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EncounterStatus[];
    notIn?: $Enums.EncounterStatus[];
    not?: Prisma.NestedEnumEncounterStatusWithAggregatesFilter<$PrismaModel> | $Enums.EncounterStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEncounterStatusFilter<$PrismaModel>;
};
export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type NestedEnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[];
    notIn?: $Enums.InvoiceStatus[];
    not?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus;
};
export type NestedEnumCurrencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | Prisma.EnumCurrencyFieldRefInput<$PrismaModel>;
    in?: $Enums.Currency[];
    notIn?: $Enums.Currency[];
    not?: Prisma.NestedEnumCurrencyFilter<$PrismaModel> | $Enums.Currency;
};
export type NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[];
    notIn?: $Enums.InvoiceStatus[];
    not?: Prisma.NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
};
export type NestedEnumCurrencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | Prisma.EnumCurrencyFieldRefInput<$PrismaModel>;
    in?: $Enums.Currency[];
    notIn?: $Enums.Currency[];
    not?: Prisma.NestedEnumCurrencyWithAggregatesFilter<$PrismaModel> | $Enums.Currency;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCurrencyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCurrencyFilter<$PrismaModel>;
};
export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type NestedEnumPaymentProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentProvider[] | null;
    notIn?: $Enums.PaymentProvider[] | null;
    not?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel> | $Enums.PaymentProvider | null;
};
export type NestedEnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus;
};
export type NestedEnumPaymentMethodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | Prisma.EnumPaymentMethodFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentMethod[] | null;
    notIn?: $Enums.PaymentMethod[] | null;
    not?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel> | $Enums.PaymentMethod | null;
};
export type NestedEnumPaymentProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentProvider[] | null;
    notIn?: $Enums.PaymentProvider[] | null;
    not?: Prisma.NestedEnumPaymentProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProvider | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderNullableFilter<$PrismaModel>;
};
export type NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
};
export type NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | Prisma.EnumPaymentMethodFieldRefInput<$PrismaModel> | null;
    in?: $Enums.PaymentMethod[] | null;
    notIn?: $Enums.PaymentMethod[] | null;
    not?: Prisma.NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentMethodNullableFilter<$PrismaModel>;
};
export type NestedEnumInventoryItemTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryItemType | Prisma.EnumInventoryItemTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.InventoryItemType[];
    notIn?: $Enums.InventoryItemType[];
    not?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel> | $Enums.InventoryItemType;
};
export type NestedEnumInventoryItemTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InventoryItemType | Prisma.EnumInventoryItemTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.InventoryItemType[];
    notIn?: $Enums.InventoryItemType[];
    not?: Prisma.NestedEnumInventoryItemTypeWithAggregatesFilter<$PrismaModel> | $Enums.InventoryItemType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInventoryItemTypeFilter<$PrismaModel>;
};
export type NestedEnumStockMovementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.StockMovementType | Prisma.EnumStockMovementTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StockMovementType[];
    notIn?: $Enums.StockMovementType[];
    not?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel> | $Enums.StockMovementType;
};
export type NestedEnumStockMovementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StockMovementType | Prisma.EnumStockMovementTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StockMovementType[];
    notIn?: $Enums.StockMovementType[];
    not?: Prisma.NestedEnumStockMovementTypeWithAggregatesFilter<$PrismaModel> | $Enums.StockMovementType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumStockMovementTypeFilter<$PrismaModel>;
};
export type NestedEnumLocationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationStatus | Prisma.EnumLocationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationStatus[];
    notIn?: $Enums.LocationStatus[];
    not?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel> | $Enums.LocationStatus;
};
export type NestedEnumLocationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | Prisma.EnumLocationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationType[];
    notIn?: $Enums.LocationType[];
    not?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel> | $Enums.LocationType;
};
export type NestedEnumLocationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationStatus | Prisma.EnumLocationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationStatus[];
    notIn?: $Enums.LocationStatus[];
    not?: Prisma.NestedEnumLocationStatusWithAggregatesFilter<$PrismaModel> | $Enums.LocationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocationStatusFilter<$PrismaModel>;
};
export type NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LocationType | Prisma.EnumLocationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.LocationType[];
    notIn?: $Enums.LocationType[];
    not?: Prisma.NestedEnumLocationTypeWithAggregatesFilter<$PrismaModel> | $Enums.LocationType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocationTypeFilter<$PrismaModel>;
};
export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
};
export type NestedEnumBedStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BedStatus | Prisma.EnumBedStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.BedStatus[];
    notIn?: $Enums.BedStatus[];
    not?: Prisma.NestedEnumBedStatusFilter<$PrismaModel> | $Enums.BedStatus;
};
export type NestedEnumBedStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BedStatus | Prisma.EnumBedStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.BedStatus[];
    notIn?: $Enums.BedStatus[];
    not?: Prisma.NestedEnumBedStatusWithAggregatesFilter<$PrismaModel> | $Enums.BedStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBedStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBedStatusFilter<$PrismaModel>;
};
export type NestedEnumAllergySeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.AllergySeverity | Prisma.EnumAllergySeverityFieldRefInput<$PrismaModel>;
    in?: $Enums.AllergySeverity[];
    notIn?: $Enums.AllergySeverity[];
    not?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel> | $Enums.AllergySeverity;
};
export type NestedEnumAllergySeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AllergySeverity | Prisma.EnumAllergySeverityFieldRefInput<$PrismaModel>;
    in?: $Enums.AllergySeverity[];
    notIn?: $Enums.AllergySeverity[];
    not?: Prisma.NestedEnumAllergySeverityWithAggregatesFilter<$PrismaModel> | $Enums.AllergySeverity;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAllergySeverityFilter<$PrismaModel>;
};
export type NestedEnumSexFilter<$PrismaModel = never> = {
    equals?: $Enums.Sex | Prisma.EnumSexFieldRefInput<$PrismaModel>;
    in?: $Enums.Sex[];
    notIn?: $Enums.Sex[];
    not?: Prisma.NestedEnumSexFilter<$PrismaModel> | $Enums.Sex;
};
export type NestedEnumGenderFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel>;
    in?: $Enums.Gender[];
    notIn?: $Enums.Gender[];
    not?: Prisma.NestedEnumGenderFilter<$PrismaModel> | $Enums.Gender;
};
export type NestedEnumPatientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PatientStatus | Prisma.EnumPatientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PatientStatus[];
    notIn?: $Enums.PatientStatus[];
    not?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel> | $Enums.PatientStatus;
};
export type NestedEnumSexWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Sex | Prisma.EnumSexFieldRefInput<$PrismaModel>;
    in?: $Enums.Sex[];
    notIn?: $Enums.Sex[];
    not?: Prisma.NestedEnumSexWithAggregatesFilter<$PrismaModel> | $Enums.Sex;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSexFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSexFilter<$PrismaModel>;
};
export type NestedEnumGenderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel>;
    in?: $Enums.Gender[];
    notIn?: $Enums.Gender[];
    not?: Prisma.NestedEnumGenderWithAggregatesFilter<$PrismaModel> | $Enums.Gender;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGenderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGenderFilter<$PrismaModel>;
};
export type NestedEnumPatientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PatientStatus | Prisma.EnumPatientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PatientStatus[];
    notIn?: $Enums.PatientStatus[];
    not?: Prisma.NestedEnumPatientStatusWithAggregatesFilter<$PrismaModel> | $Enums.PatientStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPatientStatusFilter<$PrismaModel>;
};
export type NestedEnumDispenseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.DispenseStatus | Prisma.EnumDispenseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.DispenseStatus[];
    notIn?: $Enums.DispenseStatus[];
    not?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel> | $Enums.DispenseStatus;
};
export type NestedEnumDispenseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DispenseStatus | Prisma.EnumDispenseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.DispenseStatus[];
    notIn?: $Enums.DispenseStatus[];
    not?: Prisma.NestedEnumDispenseStatusWithAggregatesFilter<$PrismaModel> | $Enums.DispenseStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDispenseStatusFilter<$PrismaModel>;
};
export type NestedJsonFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedEnumAuditActionFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditAction | Prisma.EnumAuditActionFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditAction[];
    notIn?: $Enums.AuditAction[];
    not?: Prisma.NestedEnumAuditActionFilter<$PrismaModel> | $Enums.AuditAction;
};
export type NestedEnumAuditActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditAction | Prisma.EnumAuditActionFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditAction[];
    notIn?: $Enums.AuditAction[];
    not?: Prisma.NestedEnumAuditActionWithAggregatesFilter<$PrismaModel> | $Enums.AuditAction;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuditActionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuditActionFilter<$PrismaModel>;
};
export type NestedEnumNotificationChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | Prisma.EnumNotificationChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationChannel[];
    notIn?: $Enums.NotificationChannel[];
    not?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel> | $Enums.NotificationChannel;
};
export type NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationChannel | Prisma.EnumNotificationChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationChannel[];
    notIn?: $Enums.NotificationChannel[];
    not?: Prisma.NestedEnumNotificationChannelWithAggregatesFilter<$PrismaModel> | $Enums.NotificationChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNotificationChannelFilter<$PrismaModel>;
};
export type NestedEnumPlanTierFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | Prisma.EnumPlanTierFieldRefInput<$PrismaModel>;
    in?: $Enums.PlanTier[];
    notIn?: $Enums.PlanTier[];
    not?: Prisma.NestedEnumPlanTierFilter<$PrismaModel> | $Enums.PlanTier;
};
export type NestedEnumPlanTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | Prisma.EnumPlanTierFieldRefInput<$PrismaModel>;
    in?: $Enums.PlanTier[];
    notIn?: $Enums.PlanTier[];
    not?: Prisma.NestedEnumPlanTierWithAggregatesFilter<$PrismaModel> | $Enums.PlanTier;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPlanTierFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPlanTierFilter<$PrismaModel>;
};
export type NestedEnumBillingIntervalFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingInterval | Prisma.EnumBillingIntervalFieldRefInput<$PrismaModel>;
    in?: $Enums.BillingInterval[];
    notIn?: $Enums.BillingInterval[];
    not?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel> | $Enums.BillingInterval;
};
export type NestedEnumBillingIntervalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingInterval | Prisma.EnumBillingIntervalFieldRefInput<$PrismaModel>;
    in?: $Enums.BillingInterval[];
    notIn?: $Enums.BillingInterval[];
    not?: Prisma.NestedEnumBillingIntervalWithAggregatesFilter<$PrismaModel> | $Enums.BillingInterval;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBillingIntervalFilter<$PrismaModel>;
};
export type NestedEnumPaymentProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProvider[];
    notIn?: $Enums.PaymentProvider[];
    not?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel> | $Enums.PaymentProvider;
};
export type NestedEnumPaymentProviderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProviderStatus | Prisma.EnumPaymentProviderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProviderStatus[];
    notIn?: $Enums.PaymentProviderStatus[];
    not?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel> | $Enums.PaymentProviderStatus;
};
export type NestedEnumPaymentProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProvider | Prisma.EnumPaymentProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProvider[];
    notIn?: $Enums.PaymentProvider[];
    not?: Prisma.NestedEnumPaymentProviderWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProvider;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderFilter<$PrismaModel>;
};
export type NestedEnumPaymentProviderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentProviderStatus | Prisma.EnumPaymentProviderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentProviderStatus[];
    notIn?: $Enums.PaymentProviderStatus[];
    not?: Prisma.NestedEnumPaymentProviderStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentProviderStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentProviderStatusFilter<$PrismaModel>;
};
export type NestedEnumLimitKeyFilter<$PrismaModel = never> = {
    equals?: $Enums.LimitKey | Prisma.EnumLimitKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.LimitKey[];
    notIn?: $Enums.LimitKey[];
    not?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel> | $Enums.LimitKey;
};
export type NestedEnumLimitKeyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LimitKey | Prisma.EnumLimitKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.LimitKey[];
    notIn?: $Enums.LimitKey[];
    not?: Prisma.NestedEnumLimitKeyWithAggregatesFilter<$PrismaModel> | $Enums.LimitKey;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLimitKeyFilter<$PrismaModel>;
};
export type NestedEnumFeatureKeyFilter<$PrismaModel = never> = {
    equals?: $Enums.FeatureKey | Prisma.EnumFeatureKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.FeatureKey[];
    notIn?: $Enums.FeatureKey[];
    not?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel> | $Enums.FeatureKey;
};
export type NestedEnumFeatureKeyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FeatureKey | Prisma.EnumFeatureKeyFieldRefInput<$PrismaModel>;
    in?: $Enums.FeatureKey[];
    notIn?: $Enums.FeatureKey[];
    not?: Prisma.NestedEnumFeatureKeyWithAggregatesFilter<$PrismaModel> | $Enums.FeatureKey;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFeatureKeyFilter<$PrismaModel>;
};
export type NestedEnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionStatus[];
    notIn?: $Enums.SubscriptionStatus[];
    not?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus;
};
export type NestedEnumPendingChangeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PendingChangeType | Prisma.EnumPendingChangeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PendingChangeType[];
    notIn?: $Enums.PendingChangeType[];
    not?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel> | $Enums.PendingChangeType;
};
export type NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionStatus[];
    notIn?: $Enums.SubscriptionStatus[];
    not?: Prisma.NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionStatusFilter<$PrismaModel>;
};
export type NestedEnumPendingChangeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PendingChangeType | Prisma.EnumPendingChangeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PendingChangeType[];
    notIn?: $Enums.PendingChangeType[];
    not?: Prisma.NestedEnumPendingChangeTypeWithAggregatesFilter<$PrismaModel> | $Enums.PendingChangeType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPendingChangeTypeFilter<$PrismaModel>;
};
export type NestedEnumWebhookStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookStatus | Prisma.EnumWebhookStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.WebhookStatus[];
    notIn?: $Enums.WebhookStatus[];
    not?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel> | $Enums.WebhookStatus;
};
export type NestedEnumWebhookStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookStatus | Prisma.EnumWebhookStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.WebhookStatus[];
    notIn?: $Enums.WebhookStatus[];
    not?: Prisma.NestedEnumWebhookStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumWebhookStatusFilter<$PrismaModel>;
};
export type NestedEnumSubscriptionEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionEventType | Prisma.EnumSubscriptionEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionEventType[];
    notIn?: $Enums.SubscriptionEventType[];
    not?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel> | $Enums.SubscriptionEventType;
};
export type NestedEnumSubscriptionStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SubscriptionStatus[] | null;
    notIn?: $Enums.SubscriptionStatus[] | null;
    not?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel> | $Enums.SubscriptionStatus | null;
};
export type NestedEnumSubscriptionEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionEventType | Prisma.EnumSubscriptionEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SubscriptionEventType[];
    notIn?: $Enums.SubscriptionEventType[];
    not?: Prisma.NestedEnumSubscriptionEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionEventTypeFilter<$PrismaModel>;
};
export type NestedEnumSubscriptionStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | Prisma.EnumSubscriptionStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SubscriptionStatus[] | null;
    notIn?: $Enums.SubscriptionStatus[] | null;
    not?: Prisma.NestedEnumSubscriptionStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSubscriptionStatusNullableFilter<$PrismaModel>;
};
export type NestedEnumTenantStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TenantStatus | Prisma.EnumTenantStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TenantStatus[];
    notIn?: $Enums.TenantStatus[];
    not?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel> | $Enums.TenantStatus;
};
export type NestedEnumTenantStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TenantStatus | Prisma.EnumTenantStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TenantStatus[];
    notIn?: $Enums.TenantStatus[];
    not?: Prisma.NestedEnumTenantStatusWithAggregatesFilter<$PrismaModel> | $Enums.TenantStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTenantStatusFilter<$PrismaModel>;
};
//# sourceMappingURL=commonInputTypes.d.ts.map