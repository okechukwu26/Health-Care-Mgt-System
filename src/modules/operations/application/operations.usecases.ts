import { IOperationsRepository } from "../domain/operations.repository";
import {
  PatientTransferProps,
  NursingCarePlanProps,
  SurgeryScheduleProps,
  BloodUnitProps,
  CrossmatchRequestProps,
  PurchaseOrderProps,
  BiomedicalAssetProps,
  InsuranceClaimProps,
  StaffProfileProps,
  StaffShiftProps,
  LeaveRequestProps,
  TenantSettingsProps,
} from "../domain/operations.entity";

export class OperationsUseCases {
  constructor(private readonly repo: IOperationsRepository) {}

  // Transfers
  async getTransfers(tenantId: string) { return this.repo.getTransfers(tenantId); }
  async createTransfer(tenantId: string, data: Partial<PatientTransferProps>) { return this.repo.createTransfer(tenantId, data); }
  async updateTransferStatus(tenantId: string, id: string, status: string) { return this.repo.updateTransferStatus(tenantId, id, status); }

  // Nursing
  async getCarePlans(tenantId: string) { return this.repo.getCarePlans(tenantId); }
  async createCarePlan(tenantId: string, data: Partial<NursingCarePlanProps>) { return this.repo.createCarePlan(tenantId, data); }
  async getMarRecords(tenantId: string) { return this.repo.getMarRecords(tenantId); }
  async administerMedication(tenantId: string, marId: string, notes?: string | undefined) { return this.repo.administerMedication(tenantId, marId, notes); }

  // Theatre
  async getSurgerySchedules(tenantId: string) { return this.repo.getSurgerySchedules(tenantId); }
  async bookSurgery(tenantId: string, data: Partial<SurgeryScheduleProps>) { return this.repo.bookSurgery(tenantId, data); }
  async updateSurgeryStatus(tenantId: string, id: string, status: string, postOpNotes?: string | undefined) { return this.repo.updateSurgeryStatus(tenantId, id, status, postOpNotes); }

  // Blood Bank
  async getBloodInventory(tenantId: string) { return this.repo.getBloodInventory(tenantId); }
  async getBloodUnits(tenantId: string) { return this.repo.getBloodUnits(tenantId); }
  async logBloodUnit(tenantId: string, data: Partial<BloodUnitProps>) { return this.repo.logBloodUnit(tenantId, data); }
  async requestCrossmatch(tenantId: string, data: Partial<CrossmatchRequestProps>) { return this.repo.requestCrossmatch(tenantId, data); }

  // Procurement
  async getPurchaseOrders(tenantId: string) { return this.repo.getPurchaseOrders(tenantId); }
  async createPurchaseOrder(tenantId: string, data: Partial<PurchaseOrderProps>) { return this.repo.createPurchaseOrder(tenantId, data); }
  async updatePOStatus(tenantId: string, id: string, status: string) { return this.repo.updatePOStatus(tenantId, id, status); }

  // Biomedical Assets
  async getAssets(tenantId: string) { return this.repo.getAssets(tenantId); }
  async registerAsset(tenantId: string, data: Partial<BiomedicalAssetProps>) { return this.repo.registerAsset(tenantId, data); }
  async logMaintenance(tenantId: string, id: string, data: { serviceType: string; technician: string; notes?: string | undefined; nextServiceDue?: string | undefined; cost?: number | undefined }) {
    return this.repo.logMaintenance(tenantId, id, data);
  }

  // Insurance HMO
  async getHmoProviders(tenantId: string) { return this.repo.getHmoProviders(tenantId); }
  async getInsuranceClaims(tenantId: string) { return this.repo.getInsuranceClaims(tenantId); }
  async submitClaim(tenantId: string, data: Partial<InsuranceClaimProps>) { return this.repo.submitClaim(tenantId, data); }
  async updateClaimStatus(tenantId: string, id: string, status: string, amountApproved?: number | undefined) { return this.repo.updateClaimStatus(tenantId, id, status, amountApproved); }

  // Payroll
  async getPayrollSummary(tenantId: string) { return this.repo.getPayrollSummary(tenantId); }
  async runPayroll(tenantId: string, cycleMonth: string, cycleYear: string) { return this.repo.runPayroll(tenantId, cycleMonth, cycleYear); }

  // Staff Profiles
  async getStaffProfiles(tenantId: string) { return this.repo.getStaffProfiles(tenantId); }
  async createStaffProfile(tenantId: string, data: Partial<StaffProfileProps>) { return this.repo.createStaffProfile(tenantId, data); }
  async updateStaffProfile(tenantId: string, id: string, data: Partial<StaffProfileProps>) { return this.repo.updateStaffProfile(tenantId, id, data); }

  // Rota
  async getStaffShifts(tenantId: string) { return this.repo.getStaffShifts(tenantId); }
  async scheduleShift(tenantId: string, data: Partial<StaffShiftProps>) { return this.repo.scheduleShift(tenantId, data); }
  async deleteShift(tenantId: string, id: string) { return this.repo.deleteShift(tenantId, id); }

  // Attendance & Leave
  async getTodayAttendance(tenantId: string) { return this.repo.getTodayAttendance(tenantId); }
  async clockIn(tenantId: string, staffName: string) { return this.repo.clockIn(tenantId, staffName); }
  async clockOut(tenantId: string, staffName: string) { return this.repo.clockOut(tenantId, staffName); }
  async getLeaveRequests(tenantId: string) { return this.repo.getLeaveRequests(tenantId); }
  async applyLeave(tenantId: string, data: Partial<LeaveRequestProps>) { return this.repo.applyLeave(tenantId, data); }
  async updateLeaveStatus(tenantId: string, id: string, status: string) { return this.repo.updateLeaveStatus(tenantId, id, status); }

  // Audit Logs
  async getAuditLogs(tenantId: string, filter?: { action?: string | undefined; entityType?: string | undefined; limit?: number | undefined } | undefined) { return this.repo.getAuditLogs(tenantId, filter); }

  // Tenant Settings
  async getTenantSettings(tenantId: string) { return this.repo.getTenantSettings(tenantId); }
  async updateTenantSettings(tenantId: string, data: Partial<TenantSettingsProps>) { return this.repo.updateTenantSettings(tenantId, data); }

  // Portal Users
  async getPortalUsers(tenantId: string) { return this.repo.getPortalUsers(tenantId); }
  async invitePatient(tenantId: string, patientId: string, email: string) { return this.repo.invitePatient(tenantId, patientId, email); }
  async togglePortalAccess(tenantId: string, id: string, status: string) { return this.repo.togglePortalAccess(tenantId, id, status); }
}
