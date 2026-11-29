export interface PatientTransferProps {
  id: string;
  patientName: string;
  patientId?: string | undefined;
  mrn: string;
  sourceFacility: string;
  destinationFacility: string;
  transferReason: string;
  transportMode: string;
  urgency: string;
  status: string;
  accompanyingNurse?: string | undefined;
  receivingDoctor?: string | undefined;
  transferDate: string;
}

export interface NursingCarePlanProps {
  id: string;
  tenantId?: string | undefined;
  patientId?: string | undefined;
  admissionId?: string | undefined;
  patientName: string;
  mrn: string;
  ward: string;
  nursingDiagnosis: string;
  goals: string;
  interventions: string[];
  evaluation?: string | undefined;
  evaluatedStatus?: "ACTIVE" | "IN_PROGRESS" | "RESOLVED" | "REVISED" | undefined;
  reviewDate?: string | undefined;
  targetDate?: string | undefined;
  assignedNurse: string;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
}

export interface MedicationAdministrationRecordProps {
  id: string;
  tenantId?: string | undefined;
  patientId?: string | undefined;
  prescriptionItemId?: string | undefined;
  patientName: string;
  mrn: string;
  bed: string;
  medication: string;
  dosage: string;
  route: string;
  frequency: string;
  scheduledTime: string;
  status: "DUE" | "PENDING" | "GIVEN" | "MISSED" | "REFUSED";
  administeredBy?: string | undefined;
  administeredAt?: string | undefined;
  notes?: string | undefined;
}

export interface SurgeryScheduleProps {
  id: string;
  patientName: string;
  mrn: string;
  procedure: string;
  theatreSuite: string;
  leadSurgeon: string;
  anesthetist: string;
  scheduledStart: string;
  estimatedDurationMinutes: number;
  status: "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "POST_OP" | "CANCELLED";
  preOpClearance: string;
  postOpNotes?: string | undefined;
}

export interface BloodGroupStockProps {
  bloodGroup: string;
  unitsAvailable: number;
  criticalThreshold: number;
  status: "OPTIMAL" | "LOW" | "CRITICAL";
  lastUpdated: string;
}

export interface BloodUnitProps {
  id: string;
  unitNumber: string;
  bloodGroup: string;
  rhesus: string;
  donorId?: string | undefined;
  donorName?: string | undefined;
  collectionDate: string;
  expiryDate: string;
  screenedTests?: string | undefined;
  status: "AVAILABLE" | "RESERVED" | "TRANSFUSED" | "EXPIRED";
  storageLocation: string;
}

export interface CrossmatchRequestProps {
  id: string;
  patientName: string;
  mrn: string;
  bloodGroup: string;
  unitsRequested: number;
  urgency: "ROUTINE" | "URGENT" | "STAT_EMERGENCY";
  status: "PENDING" | "COMPATIBLE" | "ISSUED" | "CANCELLED";
  indication?: string | undefined;
  requestingDoctor: string;
  requestDate: string;
}

export interface PurchaseOrderItem {
  inventoryItemId?: string | undefined;
  description: string;
  category?: string | undefined;
  unitOfMeasure?: string | undefined;
  quantity: number;
  unitPrice: number;
  totalPrice?: number | undefined;
  total?: number | undefined;
}

export interface PurchaseOrderProps {
  id: string;
  tenantId?: string | undefined;
  orderNumber: string;
  supplier: string;
  category: string;
  itemCount: number;
  totalAmount: number;
  currency?: string | undefined;
  status: "DRAFT" | "PENDING_APPROVAL" | "APPROVED" | "ORDERED" | "DELIVERED" | "RECEIVED" | "CANCELLED";
  orderedBy: string;
  orderDate: string;
  expectedDelivery: string;
  locationId?: string | undefined;
  locationName?: string | undefined;
  notes?: string | undefined;
  lineItems?: PurchaseOrderItem[] | undefined;
  items?: PurchaseOrderItem[] | undefined;
}

export interface BiomedicalAssetProps {
  id: string;
  assetTag: string;
  name: string;
  category: string;
  department: string;
  location: string;
  serialNumber: string;
  manufacturer: string;
  model: string;
  purchaseDate: string;
  warrantyExpiry: string;
  status: "OPERATIONAL" | "UNDER_MAINTENANCE" | "DECOMMISSIONED" | "FAULTY";
  lastServiceDate?: string | undefined;
  nextServiceDue?: string | undefined;
}

export interface HmoProviderProps {
  id: string;
  name: string;
  code: string;
  phone: string;
  email: string;
  status: string;
  activeEnrollees: number;
}

export interface InsuranceClaimProps {
  id: string;
  claimNumber: string;
  providerName: string;
  patientName: string;
  policyNumber: string;
  diagnosis: string;
  amountClaimed: number;
  amountApproved?: number | null | undefined;
  currency: string;
  submissionDate: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SETTLED";
  preAuthCode?: string | undefined;
}

export interface PayrollEntryProps {
  id: string;
  staffName: string;
  role: string;
  basicSalary: number;
  allowances: number;
  taxPensionDeductions: number;
  netSalary: number;
  status: string;
}

export interface PayrollSummaryProps {
  currentCycle: string;
  totalStaff: number;
  totalGrossPay: number;
  totalDeductions: number;
  totalNetPay: number;
  currency: string;
  status: string;
  staffEntries: PayrollEntryProps[];
}

export interface StaffProfileProps {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  licenseNumber: string;
  status: "ACTIVE" | "ON_LEAVE" | "SUSPENDED" | "TERMINATED";
  specialization?: string | undefined;
  employmentDate: string;
}

export interface StaffShiftProps {
  id: string;
  staffName: string;
  role: string;
  department: string;
  shiftType: "MORNING" | "AFTERNOON" | "NIGHT" | "ON_CALL";
  shiftDate: string;
  startTime: string;
  endTime: string;
  wardOrLocation: string;
  status: "SCHEDULED" | "COMPLETED" | "ABSENT" | "SWAPPED";
}

export interface AttendanceRecordProps {
  id: string;
  staffName: string;
  role: string;
  department: string;
  date: string;
  clockInTime?: string | undefined;
  clockOutTime?: string | undefined;
  status: "PRESENT" | "LATE" | "ABSENT" | "ON_LEAVE";
}

export interface LeaveRequestProps {
  id: string;
  staffName: string;
  role: string;
  department: string;
  leaveType: "ANNUAL" | "SICK" | "MATERNITY" | "PATERNITY" | "CASUAL" | "STUDY";
  startDate: string;
  endDate: string;
  daysCount: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  appliedAt: string;
}

export interface AuditLogItemProps {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: string;
  ipAddress: string;
  details: string;
}

export interface TenantSettingsProps {
  id: string;
  facilityName: string;
  legalName?: string;
  slug?: string;
  tagline: string;
  email: string;
  phone: string;
  website?: string;
  address: string;
  currency: string;
  defaultCurrency?: string;
  taxRatePercent: number;
  timezone: string;
  defaultTimezone?: string;
  defaultLocale?: string;
  operatingHours?: string;
  emergencyHotline: string;
  logoUrl?: string | null;
  requireTriageBeforeDoctor?: boolean;
  autoGenerateInvoiceOnAdmission?: boolean;
  enableLowStockEmailAlerts?: boolean;
}

export interface PatientPortalUserProps {
  id: string;
  patientName: string;
  email: string;
  mrn: string;
  phone: string;
  portalAccess: "ACTIVE" | "PENDING_INVITE" | "REVOKED";
  lastLogin?: string | undefined;
  twoFactorEnabled: boolean;
}
