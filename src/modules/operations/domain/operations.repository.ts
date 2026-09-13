import {
  PatientTransferProps,
  NursingCarePlanProps,
  MedicationAdministrationRecordProps,
  SurgeryScheduleProps,
  BloodGroupStockProps,
  BloodUnitProps,
  CrossmatchRequestProps,
  PurchaseOrderProps,
  BiomedicalAssetProps,
  HmoProviderProps,
  InsuranceClaimProps,
  PayrollSummaryProps,
  StaffProfileProps,
  StaffShiftProps,
  AttendanceRecordProps,
  LeaveRequestProps,
  AuditLogItemProps,
  TenantSettingsProps,
  PatientPortalUserProps,
} from "./operations.entity";

export interface IOperationsRepository {
  // Transfers
  getTransfers(tenantId: string): Promise<PatientTransferProps[]>;
  createTransfer(tenantId: string, data: Partial<PatientTransferProps>): Promise<PatientTransferProps>;
  updateTransferStatus(tenantId: string, id: string, status: string): Promise<PatientTransferProps>;

  // Nursing
  getCarePlans(tenantId: string): Promise<NursingCarePlanProps[]>;
  createCarePlan(tenantId: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps>;
  getMarRecords(tenantId: string): Promise<MedicationAdministrationRecordProps[]>;
  administerMedication(tenantId: string, marId: string, notes?: string | undefined): Promise<boolean>;

  // Theatre
  getSurgerySchedules(tenantId: string): Promise<SurgeryScheduleProps[]>;
  bookSurgery(tenantId: string, data: Partial<SurgeryScheduleProps>): Promise<SurgeryScheduleProps>;
  updateSurgeryStatus(tenantId: string, id: string, status: string, postOpNotes?: string | undefined): Promise<SurgeryScheduleProps>;

  // Blood Bank
  getBloodInventory(tenantId: string): Promise<BloodGroupStockProps[]>;
  getBloodUnits(tenantId: string): Promise<BloodUnitProps[]>;
  logBloodUnit(tenantId: string, data: Partial<BloodUnitProps>): Promise<BloodUnitProps>;
  requestCrossmatch(tenantId: string, data: Partial<CrossmatchRequestProps>): Promise<CrossmatchRequestProps>;

  // Procurement
  getPurchaseOrders(tenantId: string): Promise<PurchaseOrderProps[]>;
  createPurchaseOrder(tenantId: string, data: Partial<PurchaseOrderProps>): Promise<PurchaseOrderProps>;
  updatePOStatus(tenantId: string, id: string, status: string): Promise<PurchaseOrderProps>;

  // Biomedical Assets
  getAssets(tenantId: string): Promise<BiomedicalAssetProps[]>;
  registerAsset(tenantId: string, data: Partial<BiomedicalAssetProps>): Promise<BiomedicalAssetProps>;
  logMaintenance(tenantId: string, id: string, data: { serviceType: string; technician: string; notes?: string | undefined; nextServiceDue?: string | undefined; cost?: number | undefined }): Promise<BiomedicalAssetProps>;

  // Insurance HMO
  getHmoProviders(tenantId: string): Promise<HmoProviderProps[]>;
  getInsuranceClaims(tenantId: string): Promise<InsuranceClaimProps[]>;
  submitClaim(tenantId: string, data: Partial<InsuranceClaimProps>): Promise<InsuranceClaimProps>;
  updateClaimStatus(tenantId: string, id: string, status: string, amountApproved?: number | undefined): Promise<InsuranceClaimProps>;

  // Payroll
  getPayrollSummary(tenantId: string): Promise<PayrollSummaryProps>;
  runPayroll(tenantId: string, cycleMonth: string, cycleYear: string): Promise<PayrollSummaryProps>;

  // Staff Profiles
  getStaffProfiles(tenantId: string): Promise<StaffProfileProps[]>;
  createStaffProfile(tenantId: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps>;
  updateStaffProfile(tenantId: string, id: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps>;

  // Rota
  getStaffShifts(tenantId: string): Promise<StaffShiftProps[]>;
  scheduleShift(tenantId: string, data: Partial<StaffShiftProps>): Promise<StaffShiftProps>;
  deleteShift(tenantId: string, id: string): Promise<boolean>;

  // Attendance & Leave
  getTodayAttendance(tenantId: string): Promise<AttendanceRecordProps[]>;
  clockIn(tenantId: string, staffName: string): Promise<AttendanceRecordProps>;
  clockOut(tenantId: string, staffName: string): Promise<AttendanceRecordProps>;
  getLeaveRequests(tenantId: string): Promise<LeaveRequestProps[]>;
  applyLeave(tenantId: string, data: Partial<LeaveRequestProps>): Promise<LeaveRequestProps>;
  updateLeaveStatus(tenantId: string, id: string, status: string): Promise<LeaveRequestProps>;

  // Audit Logs
  getAuditLogs(tenantId: string, filter?: { action?: string | undefined; entityType?: string | undefined; limit?: number | undefined } | undefined): Promise<AuditLogItemProps[]>;

  // Tenant Settings
  getTenantSettings(tenantId: string): Promise<TenantSettingsProps>;
  updateTenantSettings(tenantId: string, data: Partial<TenantSettingsProps>): Promise<TenantSettingsProps>;

  // Portal Users
  getPortalUsers(tenantId: string): Promise<PatientPortalUserProps[]>;
  invitePatient(tenantId: string, patientId: string, email: string): Promise<PatientPortalUserProps>;
  togglePortalAccess(tenantId: string, id: string, status: string): Promise<PatientPortalUserProps>;
}
