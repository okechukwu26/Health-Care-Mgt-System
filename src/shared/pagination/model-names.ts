import { Prisma } from "../../generated/prisma/client";

export type ModelName =
  | "tenant"
  | "membership"
  | "membershipInvite"
  | "membershipRole"
  | "membershipInviteRole"
  | "role"
  | "permission"
  | "user"
  | "subscription"
  | "location"
  | "department"
  | "staffProfile"
  | "staffAssignment"
  | "patient"
  | "appointment";

export type IncludeArgs =
  | Prisma.TenantInclude
  | Prisma.MembershipInclude
  | Prisma.MembershipInclude
  | Prisma.MembershipRoleInclude
  | Prisma.MembershipInviteRoleInclude
  | Prisma.RoleInclude
  | Prisma.UserInclude
  | Prisma.PermissionInclude
  | Prisma.SubscriptionInclude
  | Prisma.LocationInclude
  | Prisma.DepartmentInclude
  | Prisma.StaffProfileInclude
  | Prisma.StaffAssignmentInclude
  | Prisma.PatientInclude
  | Prisma.AppointmentInclude;
export type SelectArgs =
  | Prisma.TenantSelect
  | Prisma.MembershipSelect
  | Prisma.MembershipSelect
  | Prisma.MembershipRoleSelect
  | Prisma.MembershipInviteRoleSelect
  | Prisma.RoleSelect
  | Prisma.UserSelect
  | Prisma.PermissionSelect
  | Prisma.SubscriptionSelect
  | Prisma.LocationSelect
  | Prisma.DepartmentSelect
  | Prisma.StaffProfileSelect
  | Prisma.StaffAssignmentSelect
  | Prisma.PatientSelect
  | Prisma.AppointmentSelect;
export type WhereInputArgs =
  | Prisma.TenantWhereInput
  | Prisma.MembershipWhereInput
  | Prisma.MembershipWhereInput
  | Prisma.MembershipRoleWhereInput
  | Prisma.MembershipInviteRoleWhereInput
  | Prisma.RoleWhereInput
  | Prisma.UserWhereInput
  | Prisma.PermissionWhereInput
  | Prisma.SubscriptionWhereInput
  | Prisma.LocationWhereInput
  | Prisma.DepartmentWhereInput
  | Prisma.StaffProfileWhereInput
  | Prisma.StaffAssignmentWhereInput
  | Prisma.PatientWhereInput
  | Prisma.AppointmentWhereInput;
