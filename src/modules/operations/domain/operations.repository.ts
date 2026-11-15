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
  getTransfers(tenantId: string, search?: string, status?: string): Promise<PatientTransferProps[]>;
  createTransfer(tenantId: string, data: Partial<PatientTransferProps>): Promise<PatientTransferProps>;
  updateTransferStatus(tenantId: string, id: string, status: string): Promise<PatientTransferProps>;

  // Nursing
  getCarePlans(tenantId: string, search?: string): Promise<NursingCarePlanProps[]>;
  createCarePlan(tenantId: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps>;
  updateCarePlan(tenantId: string, id: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps>;
  getMarRecords(tenantId: string, search?: string): Promise<MedicationAdministrationRecordProps[]>;
  administerMedication(tenantId: string, marId: string, notes?: string | undefined, nurseName?: string | undefined): Promise<boolean>;
  createMarRecord(tenantId: string, data: Partial<MedicationAdministrationRecordProps>): Promise<MedicationAdministrationRecordProps>;

  // Theatre
  getSurgerySchedules(tenantId: string, search?: string, status?: string): Promise<SurgeryScheduleProps[]>;
  bookSurgery(tenantId: string, data: Partial<SurgeryScheduleProps>): Promise<SurgeryScheduleProps>;
  updateSurgeryStatus(tenantId: string, id: string, status: string, postOpNotes?: string | undefined): Promise<SurgeryScheduleProps>;

  // Blood Bank
  getBloodInventory(tenantId: string): Promise<BloodGroupStockProps[]>;
  getBloodUnits(tenantId: string, search?: string, status?: string, bloodGroup?: string): Promise<BloodUnitProps[]>;
  logBloodUnit(tenantId: string, data: Partial<BloodUnitProps>): Promise<BloodUnitProps>;
  requestCrossmatch(tenantId: string, data: Partial<CrossmatchRequestProps>): Promise<CrossmatchRequestProps>;
  getCrossmatchRequests(tenantId: string, search?: string, status?: string): Promise<CrossmatchRequestProps[]>;
  updateCrossmatchStatus(tenantId: string, id: string, status: string): Promise<CrossmatchRequestProps>;

  // Procurement
  getPurchaseOrders(tenantId: string, search?: string, status?: string, locationId?: string): Promise<PurchaseOrderProps[]>;
  createPurchaseOrder(tenantId: string, data: Partial<PurchaseOrderProps>): Promise<PurchaseOrderProps>;
  updatePOStatus(tenantId: string, id: string, status: string): Promise<PurchaseOrderProps>;

  // Biomedical Assets
  getAssets(tenantId: string, search?: string, status?: string): Promise<BiomedicalAssetProps[]>;

  registerAsset(tenantId: string, data: Partial<BiomedicalAssetProps>): Promise<BiomedicalAssetProps>;
  logMaintenance(tenantId: string, id: string, data: { serviceType: string; technician: string; notes?: string | undefined; nextServiceDue?: string | undefined; cost?: number | undefined }): Promise<BiomedicalAssetProps>;
  updateAssetStatus(tenantId: string, id: string, status: string): Promise<BiomedicalAssetProps>;

  // Insurance HMO
  getHmoProviders(tenantId: string, search?: string): Promise<HmoProviderProps[]>;
  getInsuranceClaims(tenantId: string, search?: string, status?: string): Promise<InsuranceClaimProps[]>;
  submitClaim(tenantId: string, data: Partial<InsuranceClaimProps>): Promise<InsuranceClaimProps>;
  updateClaimStatus(tenantId: string, id: string, status: string, amountApproved?: number | undefined): Promise<InsuranceClaimProps>;

  // Payroll
  getPayrollSummary(tenantId: string, cycleMonth?: string | undefined, cycleYear?: string | undefined): Promise<PayrollSummaryProps>;
  runPayroll(tenantId: string, cycleMonth: string, cycleYear: string): Promise<PayrollSummaryProps>;

  // Staff Profiles
  getStaffProfiles(tenantId: string, search?: string): Promise<StaffProfileProps[]>;
  createStaffProfile(tenantId: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps>;
  updateStaffProfile(tenantId: string, id: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps>;

  // Rota
  getStaffShifts(tenantId: string, search?: string, status?: string): Promise<StaffShiftProps[]>;
  scheduleShift(tenantId: string, data: Partial<StaffShiftProps>): Promise<StaffShiftProps>;
  deleteShift(tenantId: string, id: string): Promise<boolean>;

  // Attendance & Leave
  getTodayAttendance(tenantId: string, search?: string): Promise<AttendanceRecordProps[]>;
  clockIn(tenantId: string, staffName: string): Promise<AttendanceRecordProps>;
  clockOut(tenantId: string, staffName: string): Promise<AttendanceRecordProps>;
  getLeaveRequests(tenantId: string, search?: string, status?: string): Promise<LeaveRequestProps[]>;
  applyLeave(tenantId: string, data: Partial<LeaveRequestProps>): Promise<LeaveRequestProps>;
  updateLeaveStatus(tenantId: string, id: string, status: string): Promise<LeaveRequestProps>;

  // Audit Logs
  getAuditLogs(tenantId: string, filter?: { action?: string | undefined; entityType?: string | undefined; search?: string | undefined; limit?: number | undefined } | undefined): Promise<AuditLogItemProps[]>;

  // Tenant Settings
  getTenantSettings(tenantId: string): Promise<TenantSettingsProps>;
  updateTenantSettings(tenantId: string, data: Partial<TenantSettingsProps>): Promise<TenantSettingsProps>;

  // Portal Users
  getPortalUsers(tenantId: string, search?: string): Promise<PatientPortalUserProps[]>;
  invitePatient(tenantId: string, patientId: string, email: string): Promise<PatientPortalUserProps>;
  togglePortalAccess(tenantId: string, id: string, status: string): Promise<PatientPortalUserProps>;
}
