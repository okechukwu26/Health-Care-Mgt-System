import { PERMISSIONS } from "./permission";

import { PermissionCode } from "../modules/role/permission.enum";
import { RoleCode } from "../modules/role/roleEnum";

export interface RoleSeed {
  code: RoleCode;
  name: string;
  description: string;
  isSystem: boolean;
  permissions: PermissionCode[];
}

const ALL_PERMISSION_CODES = PERMISSIONS.map((p) => p.code);

export const ROLES: RoleSeed[] = [
  {
    code: RoleCode.SUPER_ADMIN,
    name: "Super Admin",
    description: "Full unrestricted access to every module and permission",
    isSystem: true,
    permissions: ALL_PERMISSION_CODES,
  },
  {
    code: RoleCode.ADMIN,
    name: "Admin",
    description:
      "Tenant-level administrative access: staff, org structure, billing, roles",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.PatientDelete,
      PermissionCode.PatientMerge,
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentWrite,
      PermissionCode.AppointmentCancel,
      PermissionCode.PharmacyManage,
      PermissionCode.InventoryRead,
      PermissionCode.InventoryWrite,
      PermissionCode.InventoryAdjust,
      PermissionCode.FinanceInvoiceRead,
      PermissionCode.FinanceInvoiceWrite,
      PermissionCode.FinancePaymentRecord,
      PermissionCode.FinanceReportView,
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,
      PermissionCode.OrgLocationManage,
      PermissionCode.OrgDepartmentManage,
      PermissionCode.OrgStaffManage,
      PermissionCode.UserInvite,
      PermissionCode.UserSuspend,
      PermissionCode.UserDeactivate,
      PermissionCode.RoleRead,
      PermissionCode.RoleWrite,
      PermissionCode.RoleAssign,
      PermissionCode.PermissionRead,
    ],
  },
  {
    code: RoleCode.DOCTOR,
    name: "Doctor",
    description:
      "Clinical staff with full encounter, diagnosis, and prescription authority",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.PatientWrite,
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentWrite,
      PermissionCode.AppointmentCancel,
      PermissionCode.EncounterRead,
      PermissionCode.EncounterWrite,
      PermissionCode.EncounterSign,
      PermissionCode.VitalRead,
      PermissionCode.VitalWrite,
      PermissionCode.DiagnosisRead,
      PermissionCode.DiagnosisWrite,
      PermissionCode.PrescriptionRead,
      PermissionCode.PrescriptionWrite,
      PermissionCode.PrescriptionCancel,
      PermissionCode.LabRequest,
      PermissionCode.LabResultRead,
      PermissionCode.RadiologyRequest,
      PermissionCode.RadiologyResultRead,
      PermissionCode.AdmissionManage,
      PermissionCode.ReportingView,
    ],
  },
  {
    code: RoleCode.NURSE,
    name: "Nurse",
    description:
      "Clinical support: vitals, encounters, order requests, admissions",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.PatientWrite,
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentWrite,
      PermissionCode.EncounterRead,
      PermissionCode.EncounterWrite,
      PermissionCode.VitalRead,
      PermissionCode.VitalWrite,
      PermissionCode.DiagnosisRead,
      PermissionCode.PrescriptionRead,
      PermissionCode.LabRequest,
      PermissionCode.LabResultRead,
      PermissionCode.RadiologyRequest,
      PermissionCode.RadiologyResultRead,
      PermissionCode.AdmissionManage,
    ],
  },
  {
    code: RoleCode.PHARMACIST,
    name: "Pharmacist",
    description: "Dispenses medication and manages the pharmacy catalog",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.EncounterRead,
      PermissionCode.DiagnosisRead,
      PermissionCode.PrescriptionRead,
      PermissionCode.PharmacyDispense,
      PermissionCode.PharmacyManage,
      PermissionCode.InventoryRead,
    ],
  },
  {
    code: RoleCode.LAB_TECH,
    name: "Lab Technician",
    description: "Processes laboratory orders and enters results",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.EncounterRead,
      PermissionCode.LabResultRead,
      PermissionCode.LabResultWrite,
      PermissionCode.InventoryRead,
    ],
  },
  {
    code: RoleCode.RADIOLOGIST,
    name: "Radiologist",
    description: "Processes radiology orders and enters results",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.EncounterRead,
      PermissionCode.RadiologyResultRead,
      PermissionCode.RadiologyResultWrite,
    ],
  },
  {
    code: RoleCode.RECEPTIONIST,
    name: "Receptionist",
    description: "Front desk: patient registration and appointment scheduling",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.PatientWrite,
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentWrite,
      PermissionCode.AppointmentCancel,
    ],
  },
  {
    code: RoleCode.BILLING,
    name: "Billing",
    description: "Manages invoicing, payments, and financial reporting",
    isSystem: true,
    permissions: [
      PermissionCode.PatientRead,
      PermissionCode.FinanceInvoiceRead,
      PermissionCode.FinanceInvoiceWrite,
      PermissionCode.FinancePaymentRecord,
      PermissionCode.FinanceReportView,
    ],
  },
  {
    code: RoleCode.INVENTORY,
    name: "Inventory Manager",
    description: "Manages stock levels and inventory adjustments",
    isSystem: true,
    permissions: [
      PermissionCode.InventoryRead,
      PermissionCode.InventoryWrite,
      PermissionCode.InventoryAdjust,
    ],
  },
];

// Convenience lookup: code → role
export const ROLE_MAP = new Map(ROLES.map((r) => [r.code, r]));
