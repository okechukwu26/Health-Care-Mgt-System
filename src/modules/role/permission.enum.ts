// domain/permissionCode.enum.ts
export enum PermissionCode {
  // ============================================================
  // PATIENT MANAGEMENT
  // ============================================================

  PatientRead = "patient:read",
  PatientRegister = "patient:register",
  PatientUpdate = "patient:update",
  PatientDelete = "patient:delete",
  PatientDeactivate = "patient:deactivate",
  PatientMerge = "patient:merge",
  PatientExport = "patient:export",
  PatientMedicalRecordRead = "patient:medical-record:read",
  // ============================================================

  // PATIENT PORTAL

  // ============================================================

  PatientPortalRead = "patient-portal:read",

  PatientPortalInvite = "patient-portal:invite",

  PatientPortalManage = "patient-portal:manage",

  PatientPortalSuspend = "patient-portal:suspend",

  PatientPortalReactivate = "patient-portal:reactivate",

  PatientPortalResetPassword = "patient-portal:reset-password",
  // ============================================================
  // PATIENT TRANSFER (INTER-FACILITY)
  // ============================================================

  PatientTransferRead = "patient-transfer:read",
  PatientTransferCreate = "patient-transfer:create",
  PatientTransferApprove = "patient-transfer:approve",
  PatientTransferManage = "patient-transfer:manage",
  // ============================================================
  // CONSENT MANAGEMENT
  // ============================================================

  ConsentRead = "consent:read",
  ConsentCreate = "consent:create",
  ConsentRevoke = "consent:revoke",
  ConsentManage = "consent:manage",
  // ============================================================
  // QUEUE MANAGEMENT
  // ============================================================

  QueueRead = "queue:read",
  QueueCallNext = "queue:call-next",
  QueueManage = "queue:manage",
  // ============================================================

  // APPOINTMENTS

  // ============================================================

  AppointmentRead = "appointment:read",

  AppointmentCreate = "appointment:create",

  AppointmentUpdate = "appointment:update",

  AppointmentDelete = "appointment:delete",

  AppointmentCancel = "appointment:cancel",

  AppointmentReschedule = "appointment:reschedule",

  AppointmentConfirm = "appointment:confirm",

  AppointmentCheckIn = "appointment:check-in",

  AppointmentNoShow = "appointment:no-show",

  AppointmentAssign = "appointment:assign",

  // ============================================================
  // ENCOUNTERS / CONSULTATION
  // ============================================================

  EncounterRead = "encounter:read",
  EncounterCreate = "encounter:create",
  EncounterUpdate = "encounter:update",
  EncounterSign = "encounter:sign",
  EncounterAmend = "encounter:amend",
  EncounterClose = "encounter:close",

  // ============================================================
  // VITAL SIGNS
  // ============================================================

  VitalRead = "vital:read",
  VitalCreate = "vital:create",
  VitalUpdate = "vital:update",
  VitalDelete = "vital:delete",
  // ============================================================
  // CLINICAL NOTES
  // ============================================================

  ClinicalNoteRead = "clinical-note:read",

  ClinicalNoteCreate = "clinical-note:create",

  ClinicalNoteUpdate = "clinical-note:update",

  ClinicalNoteDelete = "clinical-note:delete",

  ClinicalNoteSign = "clinical-note:sign",

  ClinicalNoteAmend = "clinical-note:amend",

  // ============================================================

  // DIAGNOSIS

  // ============================================================

  DiagnosisRead = "diagnosis:read",

  DiagnosisCreate = "diagnosis:create",

  DiagnosisUpdate = "diagnosis:update",

  DiagnosisDelete = "diagnosis:delete",

  DiagnosisConfirm = "diagnosis:confirm",

  DiagnosisClose = "diagnosis:close",

  // ============================================================

  // PRESCRIPTIONS

  // ============================================================

  PrescriptionRead = "prescription:read",

  PrescriptionCreate = "prescription:create",

  PrescriptionUpdate = "prescription:update",

  PrescriptionDelete = "prescription:delete",

  PrescriptionCancel = "prescription:cancel",

  PrescriptionVerify = "prescription:verify",
  // ============================================================

  // MEDICATION ADMINISTRATION

  // ============================================================

  MedicationRead = "medication:read",

  MedicationCreate = "medication:create",

  MedicationUpdate = "medication:update",

  MedicationDelete = "medication:delete",

  MedicationAdministrationRead = "medication-administration:read",

  MedicationAdministrationCreate = "medication-administration:create",

  MedicationAdministrationUpdate = "medication-administration:update",

  MedicationAdminister = "medication:administer",

  // ============================================================

  // ADMISSION

  // ============================================================

  AdmissionRead = "admission:read",

  AdmissionCreate = "admission:create",

  AdmissionUpdate = "admission:update",

  AdmissionTransfer = "admission:transfer",

  AdmissionDischarge = "admission:discharge",

  AdmissionCancel = "admission:cancel",
  // ============================================================

  // BED MANAGEMENT

  // ============================================================

  BedRead = "bed:read",

  BedCreate = "bed:create",

  BedUpdate = "bed:update",

  BedDelete = "bed:delete",

  BedAssign = "bed:assign",

  BedTransfer = "bed:transfer",

  // ============================================================

  // WARD MANAGEMENT

  // ============================================================

  WardRead = "ward:read",

  WardCreate = "ward:create",

  WardUpdate = "ward:update",

  WardDelete = "ward:delete",
  // ============================================================

  // NURSING

  // ============================================================

  NursingRead = "nursing:read",

  NursingNoteRead = "nursing:note:read",

  NursingNoteCreate = "nursing:note:create",

  NursingNoteUpdate = "nursing:note:update",

  CarePlanRead = "care-plan:read",

  CarePlanCreate = "care-plan:create",

  CarePlanUpdate = "care-plan:update",

  CarePlanDelete = "care-plan:delete",

  CarePlanApprove = "care-plan:approve",

  NursingObservationRead = "nursing:observation:read",

  NursingObservationCreate = "nursing:observation:create",

  NursingObservationUpdate = "nursing:observation:update",
  // ============================================================

  // PHARMACY

  // ============================================================

  PharmacyRead = "pharmacy:read",

  PharmacyManage = "pharmacy:manage",

  PharmacyDispense = "pharmacy:dispense",

  PharmacyReceive = "pharmacy:receive",

  PharmacyTransfer = "pharmacy:transfer",

  PharmacyReturnCreate = "pharmacy:return:create",

  PharmacyReturnApprove = "pharmacy:return:approve",

  PharmacyStockRead = "pharmacy:stock:read",

  PharmacyStockCreate = "pharmacy:stock:create",

  PharmacyStockUpdate = "pharmacy:stock:update",

  PharmacyStockAdjust = "pharmacy:stock:adjust",

  PharmacyReportRead = "pharmacy:report:read",

  PharmacyReportExport = "pharmacy:report:export",

  // ============================================================

  // LABORATORY

  // ============================================================

  LabRead = "lab:read",

  LabRequestCreate = "lab:request:create",

  LabRequestRead = "lab:request:read",

  LabRequestUpdate = "lab:request:update",

  LabRequestCancel = "lab:request:cancel",

  LabSampleCollect = "lab:sample:collect",

  LabSampleReceive = "lab:sample:receive",

  LabSampleReject = "lab:sample:reject",

  LabProcess = "lab:process",

  LabResultRead = "lab:result:read",

  LabResultCreate = "lab:result:create",

  LabResultUpdate = "lab:result:update",

  LabResultVerify = "lab:result:verify",

  LabResultRelease = "lab:result:release",

  LabResultAmend = "lab:result:amend",

  LabPanelRead = "lab:panel:read",

  LabPanelCreate = "lab:panel:create",

  LabPanelUpdate = "lab:panel:update",

  LabPanelDelete = "lab:panel:delete",

  LabEquipmentRead = "lab:equipment:read",

  LabEquipmentManage = "lab:equipment:manage",

  LabManage = "lab:manage",

  LabReportRead = "lab:report:read",

  LabReportExport = "lab:report:export",

  // ============================================================

  // RADIOLOGY / IMAGING

  // ============================================================

  RadiologyRead = "radiology:read",

  RadiologyRequestCreate = "radiology:request:create",

  RadiologyRequestRead = "radiology:request:read",

  RadiologyRequestUpdate = "radiology:request:update",

  RadiologyRequestCancel = "radiology:request:cancel",

  RadiologySchedule = "radiology:schedule",

  RadiologyPerform = "radiology:perform",

  RadiologyResultRead = "radiology:result:read",

  RadiologyResultCreate = "radiology:result:create",

  RadiologyResultUpdate = "radiology:result:update",

  RadiologyResultVerify = "radiology:result:verify",

  RadiologyResultRelease = "radiology:result:release",

  RadiologyResultAmend = "radiology:result:amend",

  RadiologyModalityRead = "radiology:modality:read",

  RadiologyModalityManage = "radiology:modality:manage",

  RadiologyManage = "radiology:manage",

  RadiologyReportRead = "radiology:report:read",

  RadiologyReportExport = "radiology:report:export",
  // ============================================================

  // THEATRE / SURGERY

  // ============================================================

  TheatreRead = "theatre:read",

  TheatreManage = "theatre:manage",

  TheatreScheduleRead = "theatre:schedule:read",

  TheatreScheduleCreate = "theatre:schedule:create",

  TheatreScheduleUpdate = "theatre:schedule:update",

  TheatreScheduleCancel = "theatre:schedule:cancel",

  TheatreProcedureRead = "theatre:procedure:read",

  TheatreProcedureCreate = "theatre:procedure:create",

  TheatreProcedureUpdate = "theatre:procedure:update",

  TheatreAnaesthesiaRead = "theatre:anaesthesia:read",

  TheatreAnaesthesiaCreate = "theatre:anaesthesia:create",

  TheatreAnaesthesiaUpdate = "theatre:anaesthesia:update",

  TheatrePostOpRead = "theatre:post-op:read",

  TheatrePostOpCreate = "theatre:post-op:create",

  TheatrePostOpUpdate = "theatre:post-op:update",

  // ============================================================

  // BLOOD BANK

  // ============================================================

  BloodBankRead = "blood-bank:read",

  BloodBankManage = "blood-bank:manage",

  BloodBankDonorRead = "blood-bank:donor:read",

  BloodBankDonorManage = "blood-bank:donor:manage",

  BloodBankCollection = "blood-bank:collection",

  BloodBankScreen = "blood-bank:screen",

  BloodBankCrossmatch = "blood-bank:crossmatch",

  BloodBankIssue = "blood-bank:issue",

  BloodBankReturn = "blood-bank:return",

  BloodBankDiscard = "blood-bank:discard",
  // ============================================================

  // INVENTORY / SUPPLIES

  // ============================================================

  InventoryRead = "inventory:read",

  InventoryCreate = "inventory:create",

  InventoryUpdate = "inventory:update",

  InventoryDelete = "inventory:delete",

  InventoryAdjust = "inventory:adjust",

  InventoryReceive = "inventory:receive",

  InventoryIssue = "inventory:issue",

  InventoryTransfer = "inventory:transfer",

  InventoryReturn = "inventory:return",

  InventoryStockCount = "inventory:stock-count",

  InventoryDispose = "inventory:dispose",

  InventoryManage = "inventory:manage",

  InventoryReportRead = "inventory:report:read",

  InventoryReportExport = "inventory:report:export",
  // ============================================================

  // SUPPLIERS

  // ============================================================

  SupplierRead = "supplier:read",

  SupplierCreate = "supplier:create",

  SupplierUpdate = "supplier:update",

  SupplierDelete = "supplier:delete",

  SupplierManage = "supplier:manage",
  // ============================================================
  // PROCUREMENT
  // ============================================================

  ProcurementRead = "procurement:read",
  ProcurementCreate = "procurement:create",
  ProcurementApprove = "procurement:approve",
  ProcurementReject = "procurement:reject",
  ProcurementManage = "procurement:manage",

  PurchaseOrderRead = "purchase-order:read",
  PurchaseOrderCreate = "purchase-order:create",
  PurchaseOrderApprove = "purchase-order:approve",
  PurchaseOrderReceive = "purchase-order:receive",
  PurchaseOrderCancel = "purchase-order:cancel",
  // ============================================================
  // ASSETS / EQUIPMENT
  // ============================================================

  AssetRead = "asset:read",
  AssetCreate = "asset:create",
  AssetUpdate = "asset:update",
  AssetAssign = "asset:assign",
  AssetTransfer = "asset:transfer",
  AssetMaintenance = "asset:maintenance",
  AssetDispose = "asset:dispose",
  AssetManage = "asset:manage",
  // ============================================================

  // MAINTENANCE

  // ============================================================

  MaintenanceRead = "maintenance:read",

  MaintenanceCreate = "maintenance:create",

  MaintenanceUpdate = "maintenance:update",

  MaintenanceDelete = "maintenance:delete",

  MaintenanceAssign = "maintenance:assign",

  MaintenanceComplete = "maintenance:complete",

  MaintenanceApprove = "maintenance:approve",

  MaintenanceManage = "maintenance:manage",

  // ============================================================

  // FINANCE / BILLING

  // ============================================================

  FinanceInvoiceRead = "finance:invoice:read",

  FinanceInvoiceCreate = "finance:invoice:create",

  FinanceInvoiceUpdate = "finance:invoice:update",

  FinanceInvoiceVoid = "finance:invoice:void",

  FinancePaymentRead = "finance:payment:read",

  FinancePaymentRecord = "finance:payment:record",

  FinancePaymentRefund = "finance:payment:refund",

  FinancePricingRead = "finance:pricing:read",

  FinancePricingCreate = "finance:pricing:create",

  FinancePricingUpdate = "finance:pricing:update",

  FinancePricingManage = "finance:pricing:manage",

  FinanceDiscountRead = "finance:discount:read",

  FinanceDiscountCreate = "finance:discount:create",

  FinanceDiscountUpdate = "finance:discount:update",

  FinanceDiscountApply = "finance:discount:apply",

  FinanceDiscountManage = "finance:discount:manage",

  FinanceReportRead = "finance:report:read",

  FinanceReportExport = "finance:report:export",

  ReportingView = "reporting:view",
  ReportingExport = "reporting:export",
  // ============================================================
  // HMO / SCHEME MANAGEMENT
  // ============================================================

  HmoRead = "hmo:read",
  HmoCreate = "hmo:create",
  HmoUpdate = "hmo:update",
  HmoPreauthRequest = "hmo:preauth:request",
  HmoPreauthApprove = "hmo:preauth:approve",
  HmoClaimSubmit = "hmo:claim:submit",
  HmoClaimManage = "hmo:claim:manage",
  HmoManage = "hmo:manage",
  // ============================================================

  // INSURANCE

  // ============================================================

  InsuranceRead = "insurance:read",

  InsuranceCreate = "insurance:create",

  InsuranceUpdate = "insurance:update",

  InsuranceDelete = "insurance:delete",

  InsuranceVerify = "insurance:verify",

  InsuranceClaimRead = "insurance:claim:read",

  InsuranceClaimCreate = "insurance:claim:create",

  InsuranceClaimUpdate = "insurance:claim:update",

  InsuranceClaimSubmit = "insurance:claim:submit",

  InsuranceClaimApprove = "insurance:claim:approve",

  InsuranceClaimReject = "insurance:claim:reject",

  InsurancePreauthRead = "insurance:preauth:read",

  InsurancePreauthRequest = "insurance:preauth:request",

  InsurancePreauthApprove = "insurance:preauth:approve",

  InsurancePreauthReject = "insurance:preauth:reject",
  // ============================================================

  // ORGANISATION

  // ============================================================

  OrgLocationRead = "org:location:read",

  OrgLocationCreate = "org:location:create",

  OrgLocationUpdate = "org:location:update",

  OrgLocationDelete = "org:location:delete",

  OrgDepartmentRead = "org:department:read",

  OrgDepartmentCreate = "org:department:create",

  OrgDepartmentUpdate = "org:department:update",

  OrgDepartmentDelete = "org:department:delete",
  OrgStaffRead = "org:staff:read",
  OrgStaffAssign = "org:staff:assign",
  OrgStaffDeactivate = "org:staff:deactivate",
  OrgStaffManage = "org:staff:manage",

  // ============================================================
  // STAFF PROFILE
  // ============================================================

  StaffProfileRead = "staff-profile:read",
  StaffProfileCreate = "staff-profile:create",
  StaffProfileUpdate = "staff-profile:update",

  StaffScheduleRead = "staff-schedule:read",
  StaffScheduleManage = "staff-schedule:manage",
  StaffAssignmentRead = "staff-assignment:read",

  StaffAssignmentCreate = "staff-assignment:create",

  StaffAssignmentUpdate = "staff-assignment:update",

  StaffAssignmentDelete = "staff-assignment:delete",

  // ============================================================

  // STAFF CREDENTIALS

  // ============================================================

  StaffCredentialRead = "staff-credential:read",

  StaffCredentialUpload = "staff-credential:upload",

  StaffCredentialApprove = "staff-credential:approve",

  // ============================================================

  // ROTA / SHIFTS

  // ============================================================

  RotaRead = "rota:read",

  RotaCreate = "rota:create",

  RotaUpdate = "rota:update",

  RotaDelete = "rota:delete",

  RotaPublish = "rota:publish",

  ShiftRead = "shift:read",

  ShiftCreate = "shift:create",

  ShiftUpdate = "shift:update",

  ShiftDelete = "shift:delete",

  ShiftAssign = "shift:assign",

  ShiftSwap = "shift:swap",
  // ============================================================

  // AUDIT / SECURITY

  // ============================================================

  AuditLogRead = "audit:log:read",

  AuditLogExport = "audit:log:export",

  SecuritySettingsRead = "security:settings:read",

  SecuritySettingsManage = "security:settings:manage",
  // ============================================================

  // MEDICAL RECORDS / DOCUMENTS

  // ============================================================

  MedicalRecordRead = "medical-record:read",

  MedicalRecordExport = "medical-record:export",

  DocumentRead = "document:read",

  DocumentUpload = "document:upload",

  DocumentUpdate = "document:update",

  DocumentDelete = "document:delete",

  DocumentDownload = "document:download",

  ClinicalDocumentSign = "clinical-document:sign",

  ClinicalDocumentAmend = "clinical-document:amend",
  // ============================================================

  // SERVICE / CHARGE CATALOG

  // ============================================================

  ServiceRead = "service:read",

  ServiceCreate = "service:create",

  ServiceUpdate = "service:update",

  ServiceDelete = "service:delete",

  PriceListRead = "price-list:read",

  PriceListCreate = "price-list:create",

  PriceListUpdate = "price-list:update",

  PriceListDelete = "price-list:delete",
  // ============================================================

  // REPORTING / ANALYTICS

  // ============================================================

  ReportingCreate = "reporting:create",

  ReportingManage = "reporting:manage",
  // ============================================================

  // NOTIFICATIONS / ALERTS

  // ============================================================

  NotificationRead = "notification:read",

  NotificationSend = "notification:send",

  NotificationManage = "notification:manage",

  AlertCriticalReceive = "alert:critical:receive",

  AlertCriticalManage = "alert:critical:manage",
  // ============================================================
  // ATTENDANCE
  // ============================================================

  AttendanceRead = "attendance:read",
  AttendanceClockIn = "attendance:clock-in",
  AttendanceClockOut = "attendance:clock-out",
  AttendanceManage = "attendance:manage",

  // ============================================================
  // LEAVE MANAGEMENT
  // ============================================================

  LeaveRead = "leave:read",
  LeaveRequest = "leave:request",
  LeaveApprove = "leave:approve",
  LeaveReject = "leave:reject",
  LeaveManage = "leave:manage",
  // ============================================================

  // USER MANAGEMENT

  // ============================================================

  UserRead = "user:read",

  UserCreate = "user:create",

  UserUpdate = "user:update",

  UserDelete = "user:delete",

  UserInvite = "user:invite",

  UserSuspend = "user:suspend",

  UserDeactivate = "user:deactivate",

  UserReactivate = "user:reactivate",

  UserResetPassword = "user:reset-password",
  // ============================================================

  // ROLE MANAGEMENT

  // ============================================================

  RoleRead = "role:read",
  RoleWrite = "role:write",
  RoleCreate = "role:create",

  RoleUpdate = "role:update",

  RoleDelete = "role:delete",

  RoleAssign = "role:assign",

  // ============================================================

  // PERMISSION MANAGEMENT

  // ============================================================

  PermissionRead = "permission:read",

  PermissionManage = "permission:manage",
  // ============================================================
  // PAYROLL
  // ============================================================

  PayrollRead = "payroll:read",
  PayrollProcess = "payroll:process",
  PayrollExport = "payroll:export",
  PayrollManage = "payroll:manage",
  // ============================================================

  // TENANT / SYSTEM CONFIGURATION

  // ============================================================

  TenantRead = "tenant:read",

  TenantUpdate = "tenant:update",

  SystemSettingsRead = "system-settings:read",

  SystemSettingsManage = "system-settings:manage",

  IntegrationRead = "integration:read",

  IntegrationManage = "integration:manage",

  WorkflowRead = "workflow:read",

  WorkflowManage = "workflow:manage",

  // ============================================================
  // FEEDBACK / TICKET PORTAL & ADMIN CONSOLE
  // ============================================================

  TicketRead = "ticket:read",
  TicketManage = "ticket:manage",

  AdminAnalyticsRead = "admin:analytics:read",
  AdminAuditRead = "admin:audit:read",
  AdminAnnouncementManage = "admin:announcement:manage",
  AdminFeatureFlagManage = "admin:feature-flag:manage",

  SystemMonitoringRead = "system:monitoring:read",
  SystemMonitoringManage = "system:monitoring:manage",
}
