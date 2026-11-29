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
  | "location"
  | "department"
  | "staffProfile"
  | "staffAssignment"
  | "patient"
  | "appointment"
  | "encounter"
  | "vitalSign"
  | "diagnoses"
  | "tenantSubscriptionEvent"
  | "prescription"
  | "medication"
  | "inventoryItem"
  | "stockMovement"
  | "bed"
  | "bedOccupancy"
  | "admission"
  | "invoice"
  | "invoiceItem"
  | "patientAccount"
  | "tenantConnection"
  | "patientTransfer"
  | "ward" | "staffCredential"

export type IncludeArgs =
  | Prisma.TenantInclude
  | Prisma.MembershipInclude
  | Prisma.MembershipRoleInclude
  | Prisma.MembershipInviteRoleInclude
  | Prisma.RoleInclude
  | Prisma.UserInclude
  | Prisma.PermissionInclude
  | Prisma.LocationInclude
  | Prisma.DepartmentInclude
  | Prisma.StaffProfileInclude
  | Prisma.StaffAssignmentInclude
  | Prisma.PatientInclude
  | Prisma.AppointmentInclude
  | Prisma.EncounterInclude
  | Prisma.VitalSignInclude
  | Prisma.DiagnosesInclude
  | Prisma.TenantSubscriptionEventInclude
  | Prisma.PrescriptionInclude
  | Prisma.MedicationInclude
  | Prisma.InventoryItemInclude
  | Prisma.StockMovementInclude
  | Prisma.BedInclude
  | Prisma.BedOccupancyInclude
  | Prisma.AdmissionInclude
  | Prisma.InvoiceInclude
  | Prisma.InvoiceItemInclude
  | Prisma.PatientAccountInclude
  | Prisma.TenantConnectionInclude
  | Prisma.PatientTransferInclude
  | Prisma.WardInclude | Prisma.StaffCredentialInclude;

export type SelectArgs =
  | Prisma.TenantSelect
  | Prisma.MembershipSelect
  | Prisma.MembershipRoleSelect
  | Prisma.MembershipInviteRoleSelect
  | Prisma.RoleSelect
  | Prisma.UserSelect
  | Prisma.PermissionSelect
  | Prisma.LocationSelect
  | Prisma.DepartmentSelect
  | Prisma.StaffProfileSelect
  | Prisma.StaffAssignmentSelect
  | Prisma.PatientSelect
  | Prisma.AppointmentSelect
  | Prisma.EncounterSelect
  | Prisma.VitalSignSelect
  | Prisma.DiagnosesSelect
  | Prisma.TenantSubscriptionEventSelect
  | Prisma.PrescriptionSelect
  | Prisma.MedicationSelect
  | Prisma.InventoryItemSelect
  | Prisma.StockMovementSelect
  | Prisma.BedSelect
  | Prisma.BedOccupancySelect
  | Prisma.AdmissionSelect
  | Prisma.InvoiceSelect
  | Prisma.InvoiceItemSelect
  | Prisma.PatientAccountSelect
  | Prisma.TenantConnectionSelect
  | Prisma.PatientTransferSelect
  | Prisma.WardSelect | Prisma.StaffCredentialSelect;

export type WhereInputArgs =
  | Prisma.TenantWhereInput
  | Prisma.MembershipWhereInput
  | Prisma.MembershipInviteWhereInput
  | Prisma.MembershipRoleWhereInput
  | Prisma.MembershipInviteRoleWhereInput
  | Prisma.RoleWhereInput
  | Prisma.UserWhereInput
  | Prisma.PermissionWhereInput
  | Prisma.LocationWhereInput
  | Prisma.DepartmentWhereInput
  | Prisma.StaffProfileWhereInput
  | Prisma.StaffAssignmentWhereInput
  | Prisma.PatientWhereInput
  | Prisma.AppointmentWhereInput
  | Prisma.EncounterWhereInput
  | Prisma.VitalSignWhereInput
  | Prisma.DiagnosesWhereInput
  | Prisma.TenantSubscriptionEventWhereInput
  | Prisma.PrescriptionWhereInput
  | Prisma.MedicationWhereInput
  | Prisma.InventoryItemWhereInput
  | Prisma.StockMovementWhereInput
  | Prisma.BedWhereInput
  | Prisma.BedOccupancyWhereInput
  | Prisma.AdmissionWhereInput
  | Prisma.InvoiceWhereInput
  | Prisma.InvoiceItemWhereInput
  | Prisma.PatientAccountWhereInput
  | Prisma.TenantConnectionWhereInput
  | Prisma.PatientTransferWhereInput
  | Prisma.WardWhereInput | Prisma.StaffCredentialWhereInput;
