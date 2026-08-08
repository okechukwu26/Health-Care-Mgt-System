// domain/permissionCode.enum.ts
export enum PermissionCode {
  PatientRead = "patient:read",
  PatientWrite = "patient:write",
  PatientDelete = "patient:delete",
  PatientMerge = "patient:merge",

  AppointmentRead = "appointment:read",
  AppointmentWrite = "appointment:write",
  AppointmentCancel = "appointment:cancel",

  EncounterRead = "encounter:read",
  EncounterWrite = "encounter:write",
  EncounterSign = "encounter:sign",

  VitalRead = "vital:read",
  VitalWrite = "vital:write",

  DiagnosisRead = "diagnosis:read",
  DiagnosisWrite = "diagnosis:write",

  PrescriptionRead = "prescription:read",
  PrescriptionWrite = "prescription:write",
  PrescriptionCancel = "prescription:cancel",

  AdmissionManage = "admission:manage",

  PharmacyDispense = "pharmacy:dispense",
  PharmacyManage = "pharmacy:manage",

  LabRequest = "lab:request",
  LabResultRead = "lab:result:read",
  LabResultWrite = "lab:result:write",

  RadiologyRequest = "radiology:request",
  RadiologyResultRead = "radiology:result:read",
  RadiologyResultWrite = "radiology:result:write",

  InventoryRead = "inventory:read",
  InventoryWrite = "inventory:write",
  InventoryAdjust = "inventory:adjust",

  FinanceInvoiceRead = "finance:invoice:read",
  FinanceInvoiceWrite = "finance:invoice:write",
  FinancePaymentRecord = "finance:payment:record",
  FinanceReportView = "finance:report:view",

  ReportingView = "reporting:view",
  ReportingExport = "reporting:export",

  OrgLocationManage = "org:location:manage",
  OrgDepartmentManage = "org:department:manage",
  OrgStaffManage = "org:staff:manage",

  UserInvite = "user:invite",
  UserSuspend = "user:suspend",
  UserDeactivate = "user:deactivate",

  RoleRead = "role:read",
  RoleWrite = "role:write",
  RoleAssign = "role:assign",

  PermissionRead = "permission:read",
}
