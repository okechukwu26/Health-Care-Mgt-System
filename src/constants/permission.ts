// ─────────────────────────────────────────────────────────────────────────────
// permissions.seed.ts
//
// Platform-defined permissions. These are GLOBAL — no tenantId.
// Tenants cannot create or modify permissions; they only assign them to roles.
//
// Structure: module:resource:action  (or module:action when resource = module)
// ─────────────────────────────────────────────────────────────────────────────

import { PermissionCode } from "../modules/role/permission.enum";

export interface PermissionSeed {
  code: PermissionCode;
  name: string;
  description: string;
  module: string;
  resource: string;
  action: string;
  group: string;
}

export const PERMISSIONS: PermissionSeed[] = [
  // ── Patient ────────────────────────────────────────────────────────────────
  {
    code: PermissionCode.PatientRead,
    name: "View Patients",
    description: "View patient records and demographics",
    module: "patient",
    resource: "patient",
    action: "read",
    group: "Patient Management",
  },
  {
    code: PermissionCode.PatientWrite,
    name: "Create / Edit Patients",
    description: "Register new patients and update their records",
    module: "patient",
    resource: "patient",
    action: "write",
    group: "Patient Management",
  },
  {
    code: PermissionCode.PatientDelete,
    name: "Delete Patients",
    description: "Soft-delete patient records",
    module: "patient",
    resource: "patient",
    action: "delete",
    group: "Patient Management",
  },
  {
    code: PermissionCode.PatientMerge,
    name: "Merge Patient Records",
    description: "Merge duplicate patient records",
    module: "patient",
    resource: "patient",
    action: "merge",
    group: "Patient Management",
  },

  // ── Appointment ────────────────────────────────────────────────────────────
  {
    code: PermissionCode.AppointmentRead,
    name: "View Appointments",
    description: "View appointment schedules",
    module: "consultation",
    resource: "appointment",
    action: "read",
    group: "Appointments",
  },
  {
    code: PermissionCode.AppointmentWrite,
    name: "Create / Edit Appointments",
    description: "Book and reschedule appointments",
    module: "consultation",
    resource: "appointment",
    action: "write",
    group: "Appointments",
  },
  {
    code: PermissionCode.AppointmentCancel,
    name: "Cancel Appointments",
    description: "Cancel existing appointments",
    module: "consultation",
    resource: "appointment",
    action: "cancel",
    group: "Appointments",
  },

  // ── Encounter / Consultation ───────────────────────────────────────────────
  {
    code: PermissionCode.EncounterRead,
    name: "View Encounters",
    description: "View clinical encounter notes",
    module: "consultation",
    resource: "encounter",
    action: "read",
    group: "Clinical",
  },
  {
    code: PermissionCode.EncounterWrite,
    name: "Create / Edit Encounters",
    description: "Create and update encounter notes",
    module: "consultation",
    resource: "encounter",
    action: "write",
    group: "Clinical",
  },
  {
    code: PermissionCode.EncounterSign,
    name: "Sign Off Encounters",
    description: "Finalise and sign off on a clinical encounter",
    module: "consultation",
    resource: "encounter",
    action: "sign",
    group: "Clinical",
  },

  // ── Vitals ─────────────────────────────────────────────────────────────────
  {
    code: PermissionCode.VitalRead,
    name: "View Vital Signs",
    description: "View recorded vital signs",
    module: "consultation",
    resource: "vital",
    action: "read",
    group: "Clinical",
  },
  {
    code: PermissionCode.VitalWrite,
    name: "Record Vital Signs",
    description: "Record and update patient vital signs",
    module: "consultation",
    resource: "vital",
    action: "write",
    group: "Clinical",
  },

  // ── Diagnosis ──────────────────────────────────────────────────────────────
  {
    code: PermissionCode.DiagnosisRead,
    name: "View Diagnoses",
    description: "View patient diagnoses",
    module: "consultation",
    resource: "diagnosis",
    action: "read",
    group: "Clinical",
  },
  {
    code: PermissionCode.DiagnosisWrite,
    name: "Record Diagnoses",
    description: "Add and update diagnoses on an encounter",
    module: "consultation",
    resource: "diagnosis",
    action: "write",
    group: "Clinical",
  },

  // ── Prescription ───────────────────────────────────────────────────────────
  {
    code: PermissionCode.PrescriptionRead,
    name: "View Prescriptions",
    description: "View patient prescriptions",
    module: "consultation",
    resource: "prescription",
    action: "read",
    group: "Clinical",
  },
  {
    code: PermissionCode.PrescriptionWrite,
    name: "Write Prescriptions",
    description: "Create and update prescriptions",
    module: "consultation",
    resource: "prescription",
    action: "write",
    group: "Clinical",
  },
  {
    code: PermissionCode.PrescriptionCancel,
    name: "Cancel Prescriptions",
    description: "Cancel an active prescription",
    module: "consultation",
    resource: "prescription",
    action: "cancel",
    group: "Clinical",
  },

  // ── Admission ──────────────────────────────────────────────────────────────
  {
    code: PermissionCode.AdmissionManage,
    name: "Manage Admissions",
    description: "Admit and discharge patients",
    module: "consultation",
    resource: "admission",
    action: "manage",
    group: "Clinical",
  },

  // ── Pharmacy ───────────────────────────────────────────────────────────────
  {
    code: PermissionCode.PharmacyDispense,
    name: "Dispense Medication",
    description: "Process and dispense medication against a prescription",
    module: "pharmacy",
    resource: "dispense",
    action: "dispense",
    group: "Pharmacy",
  },
  {
    code: PermissionCode.PharmacyManage,
    name: "Manage Medications Catalog",
    description: "Add, edit, and deactivate medications in the catalog",
    module: "pharmacy",
    resource: "medication",
    action: "manage",
    group: "Pharmacy",
  },

  // ── Laboratory ─────────────────────────────────────────────────────────────
  {
    code: PermissionCode.LabRequest,
    name: "Request Lab Tests",
    description: "Create laboratory test orders",
    module: "laboratory",
    resource: "order",
    action: "request",
    group: "Laboratory",
  },
  {
    code: PermissionCode.LabResultRead,
    name: "View Lab Results",
    description: "View laboratory test results",
    module: "laboratory",
    resource: "result",
    action: "read",
    group: "Laboratory",
  },
  {
    code: PermissionCode.LabResultWrite,
    name: "Enter Lab Results",
    description: "Record and update laboratory test results",
    module: "laboratory",
    resource: "result",
    action: "write",
    group: "Laboratory",
  },

  // ── Radiology ──────────────────────────────────────────────────────────────
  {
    code: PermissionCode.RadiologyRequest,
    name: "Request Radiology",
    description: "Create radiology orders",
    module: "radiology",
    resource: "order",
    action: "request",
    group: "Radiology",
  },
  {
    code: PermissionCode.RadiologyResultRead,
    name: "View Radiology Results",
    description: "View radiology reports and images",
    module: "radiology",
    resource: "result",
    action: "read",
    group: "Radiology",
  },
  {
    code: PermissionCode.RadiologyResultWrite,
    name: "Enter Radiology Results",
    description: "Record and update radiology reports",
    module: "radiology",
    resource: "result",
    action: "write",
    group: "Radiology",
  },

  // ── Inventory ──────────────────────────────────────────────────────────────
  {
    code: PermissionCode.InventoryRead,
    name: "View Inventory",
    description: "View stock levels and inventory items",
    module: "inventory",
    resource: "inventory",
    action: "read",
    group: "Inventory",
  },
  {
    code: PermissionCode.InventoryWrite,
    name: "Manage Inventory",
    description: "Add and update inventory items",
    module: "inventory",
    resource: "inventory",
    action: "write",
    group: "Inventory",
  },
  {
    code: PermissionCode.InventoryAdjust,
    name: "Adjust Stock",
    description: "Record stock adjustments and corrections",
    module: "inventory",
    resource: "stock",
    action: "adjust",
    group: "Inventory",
  },

  // ── Finance ────────────────────────────────────────────────────────────────
  {
    code: PermissionCode.FinanceInvoiceRead,
    name: "View Invoices",
    description: "View patient invoices and billing records",
    module: "finance",
    resource: "invoice",
    action: "read",
    group: "Finance",
  },
  {
    code: PermissionCode.FinanceInvoiceWrite,
    name: "Create / Edit Invoices",
    description: "Create and update invoices",
    module: "finance",
    resource: "invoice",
    action: "write",
    group: "Finance",
  },
  {
    code: PermissionCode.FinancePaymentRecord,
    name: "Record Payments",
    description: "Record payments against invoices",
    module: "finance",
    resource: "payment",
    action: "record",
    group: "Finance",
  },
  {
    code: PermissionCode.FinanceReportView,
    name: "View Financial Reports",
    description: "Access financial summaries and revenue reports",
    module: "finance",
    resource: "report",
    action: "view",
    group: "Finance",
  },

  // ── Reporting ──────────────────────────────────────────────────────────────
  {
    code: PermissionCode.ReportingView,
    name: "View Reports",
    description: "Access operational and clinical reports",
    module: "reporting",
    resource: "report",
    action: "view",
    group: "Reporting",
  },
  {
    code: PermissionCode.ReportingExport,
    name: "Export Reports",
    description: "Export reports to CSV / PDF",
    module: "reporting",
    resource: "report",
    action: "export",
    group: "Reporting",
  },

  // ── Organisation Management ────────────────────────────────────────────────
  {
    code: PermissionCode.OrgLocationManage,
    name: "Manage Locations",
    description: "Create and update locations within the tenant",
    module: "organization",
    resource: "location",
    action: "manage",
    group: "Administration",
  },
  {
    code: PermissionCode.OrgDepartmentManage,
    name: "Manage Departments",
    description: "Create and update departments",
    module: "organization",
    resource: "department",
    action: "manage",
    group: "Administration",
  },
  {
    code: PermissionCode.OrgStaffManage,
    name: "Manage Staff",
    description: "Create and update staff profiles and assignments",
    module: "organization",
    resource: "staff",
    action: "manage",
    group: "Administration",
  },

  // ── User & Access Management ───────────────────────────────────────────────
  {
    code: PermissionCode.UserInvite,
    name: "Invite Users",
    description: "Send membership invites to new users",
    module: "auth",
    resource: "user",
    action: "invite",
    group: "Access Control",
  },
  {
    code: PermissionCode.UserSuspend,
    name: "Suspend Users",
    description: "Temporarily suspend a user membership",
    module: "auth",
    resource: "user",
    action: "suspend",
    group: "Access Control",
  },
  {
    code: PermissionCode.UserDeactivate,
    name: "Deactivate Users",
    description: "Permanently deactivate a user membership",
    module: "auth",
    resource: "user",
    action: "deactivate",
    group: "Access Control",
  },
  {
    code: PermissionCode.RoleRead,
    name: "View Roles",
    description: "View available roles and their permissions",
    module: "auth",
    resource: "role",
    action: "read",
    group: "Access Control",
  },
  {
    code: PermissionCode.RoleWrite,
    name: "Manage Roles",
    description: "Create and edit custom roles",
    module: "auth",
    resource: "role",
    action: "write",
    group: "Access Control",
  },
  {
    code: PermissionCode.RoleAssign,
    name: "Assign Roles",
    description: "Assign roles to members",
    module: "auth",
    resource: "role",
    action: "assign",
    group: "Access Control",
  },
  {
    code: PermissionCode.PermissionRead,
    name: "View Permissions",
    description: "View all available platform permissions",
    module: "auth",
    resource: "permission",
    action: "read",
    group: "Access Control",
  },
];

// Convenience lookup: code → permission
export const PERMISSION_MAP = new Map(PERMISSIONS.map((p) => [p.code, p]));
