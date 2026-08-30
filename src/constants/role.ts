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
  // ── SUPER ADMIN ───────────────────────────────────────────────────────────
  {
    code: RoleCode.SUPER_ADMIN,
    name: "Super Admin",
    description: "Full unrestricted access to every module and permission",
    isSystem: true,
    permissions: ALL_PERMISSION_CODES,
  },

  // ── ADMIN ─────────────────────────────────────────────────────────────────
  {
    code: RoleCode.ADMIN,
    name: "Admin",
    description:
      "Tenant-level administrative access: org structure, staff, billing, roles, and reporting",
    isSystem: true,
    permissions: [
      // Patient
      PermissionCode.PatientRead,
      PermissionCode.PatientUpdate,
      PermissionCode.PatientDeactivate,
      PermissionCode.PatientMerge,
      PermissionCode.PatientExport,

      // Patient Portal
      PermissionCode.PatientPortalRead,
      PermissionCode.PatientPortalInvite,
      PermissionCode.PatientPortalSuspend,
      PermissionCode.PatientPortalReactivate,
      PermissionCode.PatientPortalResetPassword,
      PermissionCode.PatientPortalManage,

      // Appointments
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentCreate,
      PermissionCode.AppointmentUpdate,
      PermissionCode.AppointmentCancel,
      PermissionCode.AppointmentAssign,

      // Finance
      PermissionCode.FinanceInvoiceRead,
      PermissionCode.FinanceInvoiceCreate,
      PermissionCode.FinanceInvoiceUpdate,
      PermissionCode.FinanceInvoiceVoid,
      PermissionCode.FinancePaymentRead,
      PermissionCode.FinancePaymentRecord,
      PermissionCode.FinancePaymentRefund,
      PermissionCode.FinancePricingRead,
      PermissionCode.FinancePricingCreate,
      PermissionCode.FinancePricingUpdate,
      PermissionCode.FinancePricingManage,
      PermissionCode.FinanceDiscountRead,
      PermissionCode.FinanceDiscountCreate,
      PermissionCode.FinanceDiscountUpdate,
      PermissionCode.FinanceDiscountApply,
      PermissionCode.FinanceDiscountManage,
      PermissionCode.FinanceReportRead,
      PermissionCode.FinanceReportExport,

      // Service Catalog
      PermissionCode.ServiceRead,
      PermissionCode.ServiceCreate,
      PermissionCode.ServiceUpdate,
      PermissionCode.ServiceDelete,
      PermissionCode.PriceListRead,
      PermissionCode.PriceListCreate,
      PermissionCode.PriceListUpdate,
      PermissionCode.PriceListDelete,

      // Insurance & HMO
      PermissionCode.InsuranceRead,
      PermissionCode.InsuranceCreate,
      PermissionCode.InsuranceUpdate,
      PermissionCode.InsuranceVerify,
      PermissionCode.InsuranceClaimRead,
      PermissionCode.InsuranceClaimReject,
      PermissionCode.InsuranceClaimCreate,
      PermissionCode.InsuranceClaimSubmit,
      PermissionCode.InsuranceClaimApprove,
      PermissionCode.HmoRead,
      PermissionCode.HmoCreate,
      PermissionCode.HmoUpdate,
      PermissionCode.HmoManage,

      // Organisation
      PermissionCode.OrgLocationRead,
      PermissionCode.OrgLocationCreate,
      PermissionCode.OrgLocationUpdate,
      PermissionCode.OrgLocationDelete,
      PermissionCode.OrgDepartmentRead,
      PermissionCode.OrgDepartmentCreate,
      PermissionCode.OrgDepartmentUpdate,
      PermissionCode.OrgDepartmentDelete,
      PermissionCode.OrgStaffRead,
      PermissionCode.OrgStaffAssign,
      PermissionCode.OrgStaffDeactivate,
      PermissionCode.OrgStaffManage,

      // Staff Profile
      PermissionCode.StaffProfileRead,
      PermissionCode.StaffProfileCreate,
      PermissionCode.StaffProfileUpdate,
      PermissionCode.StaffScheduleRead,
      PermissionCode.StaffScheduleManage,
      PermissionCode.StaffAssignmentRead,
      PermissionCode.StaffAssignmentCreate,
      PermissionCode.StaffAssignmentUpdate,
      PermissionCode.StaffAssignmentDelete,

      // Rota & Shifts
      PermissionCode.RotaRead,
      PermissionCode.RotaCreate,
      PermissionCode.RotaUpdate,
      PermissionCode.RotaDelete,
      PermissionCode.RotaPublish,
      PermissionCode.ShiftRead,
      PermissionCode.ShiftCreate,
      PermissionCode.ShiftUpdate,
      PermissionCode.ShiftDelete,
      PermissionCode.ShiftAssign,

      // Attendance & Leave
      PermissionCode.AttendanceRead,
      PermissionCode.AttendanceManage,
      PermissionCode.LeaveRead,
      PermissionCode.LeaveApprove,
      PermissionCode.LeaveReject,
      PermissionCode.LeaveManage,

      // Payroll
      PermissionCode.PayrollRead,
      PermissionCode.PayrollProcess,
      PermissionCode.PayrollExport,
      PermissionCode.PayrollManage,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,
      PermissionCode.ReportingCreate,
      PermissionCode.ReportingManage,

      // User & Access Management
      PermissionCode.UserRead,
      PermissionCode.UserCreate,
      PermissionCode.UserUpdate,
      PermissionCode.UserInvite,
      PermissionCode.UserSuspend,
      PermissionCode.UserDeactivate,
      PermissionCode.UserReactivate,
      PermissionCode.UserResetPassword,
      PermissionCode.RoleRead,
      PermissionCode.RoleCreate,
      PermissionCode.RoleUpdate,
      PermissionCode.RoleAssign,
      PermissionCode.PermissionRead,
      PermissionCode.PermissionManage,

      // Audit
      PermissionCode.AuditLogRead,
      PermissionCode.AuditLogExport,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.NotificationSend,
      PermissionCode.NotificationManage,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentUpdate,
      PermissionCode.DocumentDownload,
      PermissionCode.DocumentDelete,
    ],
  },

  // ── DOCTOR ────────────────────────────────────────────────────────────────
  {
    code: RoleCode.DOCTOR,
    name: "Doctor",
    description:
      "Clinical staff with full encounter, diagnosis, prescription, and referral authority",
    isSystem: true,
    permissions: [
      // Patient
      PermissionCode.PatientRead,
      PermissionCode.PatientUpdate,
      PermissionCode.PatientMedicalRecordRead,
      PermissionCode.PatientExport,

      // Consent
      PermissionCode.ConsentRead,
      PermissionCode.ConsentCreate,
      PermissionCode.ConsentRevoke,

      // Queue
      PermissionCode.QueueRead,
      PermissionCode.QueueCallNext,

      // Appointments
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentCreate,
      PermissionCode.AppointmentUpdate,
      PermissionCode.AppointmentCancel,
      PermissionCode.AppointmentReschedule,
      PermissionCode.AppointmentConfirm,
      PermissionCode.AppointmentAssign,

      // Encounters
      PermissionCode.EncounterRead,
      PermissionCode.EncounterCreate,
      PermissionCode.EncounterUpdate,
      PermissionCode.EncounterSign,
      PermissionCode.EncounterAmend,
      PermissionCode.EncounterClose,

      // Vitals
      PermissionCode.VitalRead,
      PermissionCode.VitalCreate,
      PermissionCode.VitalUpdate,

      // Clinical Notes
      PermissionCode.ClinicalNoteRead,
      PermissionCode.ClinicalNoteCreate,
      PermissionCode.ClinicalNoteUpdate,
      PermissionCode.ClinicalNoteSign,
      PermissionCode.ClinicalNoteAmend,

      // Diagnosis
      PermissionCode.DiagnosisRead,
      PermissionCode.DiagnosisCreate,
      PermissionCode.DiagnosisUpdate,
      PermissionCode.DiagnosisDelete,
      PermissionCode.DiagnosisConfirm,
      PermissionCode.DiagnosisClose,

      // Prescriptions
      PermissionCode.PrescriptionRead,
      PermissionCode.PrescriptionCreate,
      PermissionCode.PrescriptionUpdate,
      PermissionCode.PrescriptionCancel,
      PermissionCode.PrescriptionVerify,

      // Medication
      PermissionCode.MedicationRead,
      PermissionCode.MedicationAdministrationRead,

      // Lab
      PermissionCode.LabRead,
      PermissionCode.LabRequestCreate,
      PermissionCode.LabRequestRead,
      PermissionCode.LabRequestCancel,
      PermissionCode.LabResultRead,

      // Radiology
      PermissionCode.RadiologyRead,
      PermissionCode.RadiologyRequestCreate,
      PermissionCode.RadiologyRequestRead,
      PermissionCode.RadiologyRequestCancel,
      PermissionCode.RadiologyResultRead,

      // Admission
      PermissionCode.AdmissionRead,
      PermissionCode.AdmissionCreate,
      PermissionCode.AdmissionUpdate,
      PermissionCode.AdmissionTransfer,
      PermissionCode.AdmissionDischarge,

      // Ward
      PermissionCode.WardRead,
      PermissionCode.WardCreate,
      PermissionCode.WardDelete,
      PermissionCode.WardUpdate,

      // Bed
      PermissionCode.BedRead,
      PermissionCode.BedAssign,

      // Nursing (read-only for context)
      PermissionCode.NursingRead,
      PermissionCode.NursingNoteRead,
      PermissionCode.CarePlanRead,
      PermissionCode.NursingObservationRead,

      // Blood Bank
      PermissionCode.BloodBankRead,
      PermissionCode.BloodBankCollection,
      PermissionCode.BloodBankCrossmatch,
      PermissionCode.BloodBankDiscard,
      PermissionCode.BloodBankDonorManage,
      PermissionCode.BloodBankDonorRead,
      PermissionCode.BloodBankReturn,
      PermissionCode.BloodBankIssue,
      PermissionCode.BloodBankManage,
      PermissionCode.BloodBankScreen,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.MedicalRecordRead,
      PermissionCode.MedicalRecordExport,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentUpdate,
      PermissionCode.DocumentDownload,
      PermissionCode.ClinicalDocumentSign,
      PermissionCode.ClinicalDocumentAmend,
      PermissionCode.MedicalRecordRead,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── NURSE ─────────────────────────────────────────────────────────────────
  {
    code: RoleCode.NURSE,
    name: "Nurse",
    description:
      "Clinical support: triage, vitals, nursing notes, care plans, medication administration",
    isSystem: true,
    permissions: [
      // Patient
      PermissionCode.PatientRead,
      PermissionCode.PatientUpdate,
      PermissionCode.PatientMedicalRecordRead,

      // Consent
      PermissionCode.ConsentRead,
      PermissionCode.ConsentCreate,

      // Queue
      PermissionCode.QueueRead,
      PermissionCode.QueueCallNext,

      // Appointments
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentCheckIn,
      PermissionCode.AppointmentNoShow,

      // Encounters
      PermissionCode.EncounterRead,
      PermissionCode.EncounterCreate,
      PermissionCode.EncounterUpdate,

      // Vitals
      PermissionCode.VitalRead,
      PermissionCode.VitalCreate,
      PermissionCode.VitalUpdate,
      PermissionCode.VitalDelete,

      // Clinical Notes
      PermissionCode.ClinicalNoteRead,
      PermissionCode.ClinicalNoteCreate,
      PermissionCode.ClinicalNoteUpdate,

      // Diagnosis (read only)
      PermissionCode.DiagnosisRead,

      // Nursing
      PermissionCode.NursingRead,
      PermissionCode.NursingNoteRead,
      PermissionCode.NursingNoteCreate,
      PermissionCode.NursingNoteUpdate,
      PermissionCode.CarePlanRead,
      PermissionCode.CarePlanCreate,
      PermissionCode.CarePlanUpdate,
      PermissionCode.CarePlanApprove,
      PermissionCode.NursingObservationRead,
      PermissionCode.NursingObservationCreate,
      PermissionCode.NursingObservationUpdate,

      // Prescriptions (read only)
      PermissionCode.PrescriptionRead,

      // Medication Administration
      PermissionCode.MedicationRead,
      PermissionCode.MedicationAdministrationRead,
      PermissionCode.MedicationAdministrationCreate,
      PermissionCode.MedicationAdministrationUpdate,
      PermissionCode.MedicationAdminister,

      // Lab
      PermissionCode.LabRead,
      PermissionCode.LabRequestRead,
      PermissionCode.LabRequestCreate,
      PermissionCode.LabSampleCollect,
      PermissionCode.LabResultRead,

      // Radiology
      PermissionCode.RadiologyRead,
      PermissionCode.RadiologyRequestRead,
      PermissionCode.RadiologyResultRead,

      // Admission
      PermissionCode.AdmissionRead,
      PermissionCode.AdmissionCreate,
      PermissionCode.AdmissionUpdate,
      PermissionCode.AdmissionTransfer,
      PermissionCode.AdmissionDischarge,

      // Ward
      PermissionCode.WardRead,

      // Bed
      PermissionCode.BedRead,
      PermissionCode.BedAssign,
      PermissionCode.BedTransfer,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,
      PermissionCode.MedicalRecordRead,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── PHARMACIST ────────────────────────────────────────────────────────────
  {
    code: RoleCode.PHARMACIST,
    name: "Pharmacist",
    description: "Verifies and dispenses prescriptions, manages pharmacy stock",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,

      // Encounters & Diagnosis (read only for context)
      PermissionCode.EncounterRead,
      PermissionCode.DiagnosisRead,

      // Prescriptions
      PermissionCode.PrescriptionRead,
      PermissionCode.PrescriptionVerify,
      PermissionCode.PrescriptionCancel,

      // Medication
      PermissionCode.MedicationRead,
      PermissionCode.MedicationCreate,
      PermissionCode.MedicationUpdate,
      PermissionCode.MedicationAdministrationRead,

      // Pharmacy
      PermissionCode.PharmacyRead,
      PermissionCode.PharmacyDispense,
      PermissionCode.PharmacyReceive,
      PermissionCode.PharmacyTransfer,
      PermissionCode.PharmacyReturnCreate,
      PermissionCode.PharmacyReturnApprove,
      PermissionCode.PharmacyStockRead,
      PermissionCode.PharmacyStockCreate,
      PermissionCode.PharmacyStockUpdate,
      PermissionCode.PharmacyStockAdjust,
      PermissionCode.PharmacyReportRead,
      PermissionCode.PharmacyReportExport,
      PermissionCode.PharmacyManage,

      // Inventory (read only)
      PermissionCode.InventoryRead,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── LAB TECHNICIAN ────────────────────────────────────────────────────────
  {
    code: RoleCode.LAB_TECH,
    name: "Lab Technician",
    description:
      "Collects and processes lab samples, enters and verifies results",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,
      PermissionCode.PatientMedicalRecordRead,

      // Encounter (read only for context)
      PermissionCode.EncounterRead,

      // Lab - full workflow
      PermissionCode.LabRead,
      PermissionCode.LabRequestRead,
      PermissionCode.LabRequestUpdate,
      PermissionCode.LabRequestCancel,
      PermissionCode.LabSampleCollect,
      PermissionCode.LabSampleReceive,
      PermissionCode.LabSampleReject,
      PermissionCode.LabProcess,
      PermissionCode.LabResultRead,
      PermissionCode.LabResultCreate,
      PermissionCode.LabResultUpdate,
      PermissionCode.LabResultVerify,
      PermissionCode.LabResultRelease,
      PermissionCode.LabResultAmend,
      PermissionCode.LabPanelRead,
      PermissionCode.LabEquipmentRead,
      PermissionCode.LabReportRead,
      PermissionCode.LabReportExport,

      // Inventory (read only)
      PermissionCode.InventoryRead,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── RADIOLOGIST ───────────────────────────────────────────────────────────
  {
    code: RoleCode.RADIOLOGIST,
    name: "Radiologist",
    description:
      "Schedules and performs imaging, enters and verifies radiology results",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,
      PermissionCode.PatientMedicalRecordRead,

      // Encounter (read only for context)
      PermissionCode.EncounterRead,

      // Radiology - full workflow
      PermissionCode.RadiologyRead,
      PermissionCode.RadiologyRequestRead,
      PermissionCode.RadiologyRequestUpdate,
      PermissionCode.RadiologyRequestCancel,
      PermissionCode.RadiologySchedule,
      PermissionCode.RadiologyPerform,
      PermissionCode.RadiologyResultRead,
      PermissionCode.RadiologyResultCreate,
      PermissionCode.RadiologyResultUpdate,
      PermissionCode.RadiologyResultVerify,
      PermissionCode.RadiologyResultRelease,
      PermissionCode.RadiologyResultAmend,
      PermissionCode.RadiologyModalityRead,
      PermissionCode.RadiologyReportRead,
      PermissionCode.RadiologyReportExport,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,
      PermissionCode.ClinicalDocumentSign,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── RECEPTIONIST ──────────────────────────────────────────────────────────
  {
    code: RoleCode.RECEPTIONIST,
    name: "Receptionist",
    description:
      "Front desk: patient registration, appointment scheduling, queue and check-in management",
    isSystem: true,
    permissions: [
      // Patient
      PermissionCode.PatientRead,
      PermissionCode.PatientRegister,
      PermissionCode.PatientUpdate,

      // Patient Portal
      PermissionCode.PatientPortalRead,
      PermissionCode.PatientPortalInvite,
      PermissionCode.PatientPortalResetPassword,

      // Consent
      PermissionCode.ConsentRead,
      PermissionCode.ConsentCreate,

      // Queue
      PermissionCode.QueueRead,
      PermissionCode.QueueCallNext,
      PermissionCode.QueueManage,

      // Appointments
      PermissionCode.AppointmentRead,
      PermissionCode.AppointmentCreate,
      PermissionCode.AppointmentUpdate,
      PermissionCode.AppointmentCancel,
      PermissionCode.AppointmentReschedule,
      PermissionCode.AppointmentConfirm,
      PermissionCode.AppointmentCheckIn,
      PermissionCode.AppointmentNoShow,
      PermissionCode.AppointmentAssign,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,

      // Notifications
      PermissionCode.NotificationRead,
    ],
  },

  // ── BILLING OFFICER ───────────────────────────────────────────────────────
  {
    code: RoleCode.BILLING,
    name: "Billing Officer",
    description:
      "Manages invoicing, payments, discounts, insurance claims, and financial reporting",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,

      // Finance
      PermissionCode.FinanceInvoiceRead,
      PermissionCode.FinanceInvoiceCreate,
      PermissionCode.FinanceInvoiceUpdate,
      PermissionCode.FinanceInvoiceVoid,
      PermissionCode.FinancePaymentRead,
      PermissionCode.FinancePaymentRecord,
      PermissionCode.FinancePaymentRefund,
      PermissionCode.FinancePricingRead,
      PermissionCode.FinanceDiscountRead,
      PermissionCode.FinanceDiscountApply,
      PermissionCode.FinanceReportRead,
      PermissionCode.FinanceReportExport,

      // Service Catalog (read only)
      PermissionCode.ServiceRead,
      PermissionCode.PriceListRead,

      // Insurance
      PermissionCode.InsuranceRead,
      PermissionCode.InsuranceCreate,
      PermissionCode.InsuranceUpdate,
      PermissionCode.InsuranceVerify,
      PermissionCode.InsuranceClaimRead,
      PermissionCode.InsuranceClaimCreate,
      PermissionCode.InsuranceClaimUpdate,
      PermissionCode.InsuranceClaimSubmit,
      PermissionCode.InsurancePreauthRead,
      PermissionCode.InsurancePreauthRequest,

      // HMO
      PermissionCode.HmoRead,
      PermissionCode.HmoPreauthRequest,
      PermissionCode.HmoClaimSubmit,
      PermissionCode.HmoClaimManage,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,

      // Notifications
      PermissionCode.NotificationRead,
    ],
  },

  // ── INVENTORY MANAGER ─────────────────────────────────────────────────────
  {
    code: RoleCode.INVENTORY,
    name: "Inventory Manager",
    description:
      "Manages stock levels, adjustments, transfers, and procurement",
    isSystem: true,
    permissions: [
      // Inventory - full workflow
      PermissionCode.InventoryRead,
      PermissionCode.InventoryCreate,
      PermissionCode.InventoryUpdate,
      PermissionCode.InventoryDelete,
      PermissionCode.InventoryAdjust,
      PermissionCode.InventoryReceive,
      PermissionCode.InventoryIssue,
      PermissionCode.InventoryTransfer,
      PermissionCode.InventoryReturn,
      PermissionCode.InventoryStockCount,
      PermissionCode.InventoryDispose,
      PermissionCode.InventoryReportRead,
      PermissionCode.InventoryReportExport,
      PermissionCode.InventoryManage,

      // Suppliers
      PermissionCode.SupplierRead,
      PermissionCode.SupplierCreate,
      PermissionCode.SupplierUpdate,
      PermissionCode.SupplierManage,

      // Procurement
      PermissionCode.ProcurementRead,
      PermissionCode.ProcurementCreate,
      PermissionCode.ProcurementApprove,
      PermissionCode.ProcurementReject,
      PermissionCode.PurchaseOrderRead,
      PermissionCode.PurchaseOrderCreate,
      PermissionCode.PurchaseOrderApprove,
      PermissionCode.PurchaseOrderReceive,
      PermissionCode.PurchaseOrderCancel,

      // Assets
      PermissionCode.AssetRead,
      PermissionCode.AssetCreate,
      PermissionCode.AssetUpdate,
      PermissionCode.AssetAssign,
      PermissionCode.AssetTransfer,
      PermissionCode.AssetDispose,
      PermissionCode.AssetManage,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,

      // Notifications
      PermissionCode.NotificationRead,
    ],
  },

  // ── LAB MANAGER ───────────────────────────────────────────────────────────
  {
    code: RoleCode.LAB_MANAGER,
    name: "Lab Manager",
    description:
      "Full laboratory administration including panels, equipment, and staff oversight",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,

      // Lab - full access including management
      PermissionCode.LabRead,
      PermissionCode.LabRequestRead,
      PermissionCode.LabRequestCreate,
      PermissionCode.LabRequestUpdate,
      PermissionCode.LabRequestCancel,
      PermissionCode.LabSampleCollect,
      PermissionCode.LabSampleReceive,
      PermissionCode.LabSampleReject,
      PermissionCode.LabProcess,
      PermissionCode.LabResultRead,
      PermissionCode.LabResultCreate,
      PermissionCode.LabResultUpdate,
      PermissionCode.LabResultVerify,
      PermissionCode.LabResultRelease,
      PermissionCode.LabResultAmend,
      PermissionCode.LabPanelRead,
      PermissionCode.LabPanelCreate,
      PermissionCode.LabPanelUpdate,
      PermissionCode.LabPanelDelete,
      PermissionCode.LabEquipmentRead,
      PermissionCode.LabEquipmentManage,
      PermissionCode.LabReportRead,
      PermissionCode.LabReportExport,
      PermissionCode.LabManage,

      // Inventory (read only)
      PermissionCode.InventoryRead,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── THEATRE NURSE / SCRUB NURSE ───────────────────────────────────────────
  {
    code: RoleCode.THEATRE_NURSE,
    name: "Theatre Nurse",
    description:
      "Assists in surgical procedures: theatre schedule, procedure, anaesthesia, and post-op records",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,
      PermissionCode.PatientMedicalRecordRead,

      // Consent
      PermissionCode.ConsentRead,
      PermissionCode.ConsentCreate,

      // Encounter (read only)
      PermissionCode.EncounterRead,

      // Vitals
      PermissionCode.VitalRead,
      PermissionCode.VitalCreate,
      PermissionCode.VitalUpdate,

      // Theatre - full workflow
      PermissionCode.TheatreRead,
      PermissionCode.TheatreScheduleRead,
      PermissionCode.TheatreScheduleCreate,
      PermissionCode.TheatreScheduleUpdate,
      PermissionCode.TheatreProcedureRead,
      PermissionCode.TheatreProcedureCreate,
      PermissionCode.TheatreProcedureUpdate,
      PermissionCode.TheatreAnaesthesiaRead,
      PermissionCode.TheatreAnaesthesiaCreate,
      PermissionCode.TheatreAnaesthesiaUpdate,
      PermissionCode.TheatrePostOpRead,
      PermissionCode.TheatrePostOpCreate,
      PermissionCode.TheatrePostOpUpdate,

      // Admission (read only)
      PermissionCode.AdmissionRead,
      PermissionCode.BedRead,
      PermissionCode.WardRead,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── HR MANAGER ────────────────────────────────────────────────────────────
  {
    code: RoleCode.HR_MANAGER,
    name: "HR Manager",
    description:
      "Manages staff profiles, attendance, leave, payroll, and shift scheduling",
    isSystem: true,
    permissions: [
      // Organisation
      PermissionCode.OrgStaffRead,
      PermissionCode.OrgStaffAssign,
      PermissionCode.OrgStaffDeactivate,
      PermissionCode.OrgStaffManage,
      PermissionCode.OrgDepartmentRead,
      PermissionCode.OrgLocationRead,

      // Staff Profile
      PermissionCode.StaffProfileRead,
      PermissionCode.StaffProfileCreate,
      PermissionCode.StaffProfileUpdate,
      PermissionCode.StaffScheduleRead,
      PermissionCode.StaffScheduleManage,
      PermissionCode.StaffAssignmentRead,
      PermissionCode.StaffAssignmentCreate,
      PermissionCode.StaffAssignmentUpdate,
      PermissionCode.StaffAssignmentDelete,

      // Rota & Shifts
      PermissionCode.RotaRead,
      PermissionCode.RotaCreate,
      PermissionCode.RotaUpdate,
      PermissionCode.RotaDelete,
      PermissionCode.RotaPublish,
      PermissionCode.ShiftRead,
      PermissionCode.ShiftCreate,
      PermissionCode.ShiftUpdate,
      PermissionCode.ShiftDelete,
      PermissionCode.ShiftAssign,
      PermissionCode.ShiftSwap,

      // Attendance
      PermissionCode.AttendanceRead,
      PermissionCode.AttendanceManage,

      // Leave
      PermissionCode.LeaveRead,
      PermissionCode.LeaveApprove,
      PermissionCode.LeaveReject,
      PermissionCode.LeaveManage,

      // Payroll
      PermissionCode.PayrollRead,
      PermissionCode.PayrollProcess,
      PermissionCode.PayrollExport,
      PermissionCode.PayrollManage,

      // Reporting
      PermissionCode.ReportingView,
      PermissionCode.ReportingExport,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.NotificationSend,
    ],
  },

  // ── BLOOD BANK OFFICER ────────────────────────────────────────────────────
  {
    code: RoleCode.BLOOD_BANK_OFFICER,
    name: "Blood Bank Officer",
    description:
      "Manages blood collection, screening, crossmatch, issuance, and disposal",
    isSystem: true,
    permissions: [
      // Patient (read only)
      PermissionCode.PatientRead,

      // Blood Bank - full workflow
      PermissionCode.BloodBankRead,
      PermissionCode.BloodBankDonorRead,
      PermissionCode.BloodBankDonorManage,
      PermissionCode.BloodBankCollection,
      PermissionCode.BloodBankScreen,
      PermissionCode.BloodBankCrossmatch,
      PermissionCode.BloodBankIssue,
      PermissionCode.BloodBankReturn,
      PermissionCode.BloodBankDiscard,
      PermissionCode.BloodBankManage,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },

  // ── MAINTENANCE OFFICER ───────────────────────────────────────────────────
  {
    code: RoleCode.MAINTENANCE_OFFICER,
    name: "Maintenance Officer",
    description: "Manages equipment maintenance requests and asset upkeep",
    isSystem: true,
    permissions: [
      // Assets
      PermissionCode.AssetRead,
      PermissionCode.AssetUpdate,
      PermissionCode.AssetMaintenance,

      // Maintenance - full workflow
      PermissionCode.MaintenanceRead,
      PermissionCode.MaintenanceCreate,
      PermissionCode.MaintenanceUpdate,
      PermissionCode.MaintenanceAssign,
      PermissionCode.MaintenanceComplete,
      PermissionCode.MaintenanceManage,

      // Notifications
      PermissionCode.NotificationRead,
    ],
  },

  // ── WARD NURSE / STAFF NURSE ──────────────────────────────────────────────
  {
    code: RoleCode.WARD_NURSE,
    name: "Ward Nurse",
    description:
      "Ward-based nursing: observations, care plans, ward rounds, bed management",
    isSystem: true,
    permissions: [
      // Patient
      PermissionCode.PatientRead,
      PermissionCode.PatientMedicalRecordRead,

      // Vitals
      PermissionCode.VitalRead,
      PermissionCode.VitalCreate,
      PermissionCode.VitalUpdate,

      // Nursing
      PermissionCode.NursingRead,
      PermissionCode.NursingNoteRead,
      PermissionCode.NursingNoteCreate,
      PermissionCode.NursingNoteUpdate,
      PermissionCode.CarePlanRead,
      PermissionCode.CarePlanCreate,
      PermissionCode.CarePlanUpdate,
      PermissionCode.NursingObservationRead,
      PermissionCode.NursingObservationCreate,
      PermissionCode.NursingObservationUpdate,

      // Ward
      PermissionCode.WardRead,

      PermissionCode.WardCreate,
      PermissionCode.WardUpdate,
      PermissionCode.WardDelete,

      // Admission
      PermissionCode.AdmissionRead,
      PermissionCode.AdmissionUpdate,

      // Bed
      PermissionCode.BedRead,
      PermissionCode.BedAssign,
      PermissionCode.BedTransfer,

      // Medication Administration
      PermissionCode.MedicationRead,
      PermissionCode.MedicationAdministrationRead,
      PermissionCode.MedicationAdministrationCreate,
      PermissionCode.MedicationAdminister,

      // Prescriptions (read only)
      PermissionCode.PrescriptionRead,

      // Documents
      PermissionCode.DocumentRead,
      PermissionCode.DocumentUpload,
      PermissionCode.DocumentDownload,

      // Notifications
      PermissionCode.NotificationRead,
      PermissionCode.AlertCriticalReceive,
    ],
  },
];

// Convenience lookup: code → role
export const ROLE_MAP = new Map(ROLES.map((r) => [r.code, r]));
