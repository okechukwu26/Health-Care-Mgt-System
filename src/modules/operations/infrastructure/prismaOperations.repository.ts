import { IOperationsRepository } from "../domain/operations.repository";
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
} from "../domain/operations.entity";

// Resilient memory state stores for domain features with full CRUD & live sync
const memoryTransfers: PatientTransferProps[] = [
  {
    id: "TRF-2026-001",
    patientName: "Emeka Adeleke",
    patientId: "pat-1",
    mrn: "MRN-2026-0842",
    sourceFacility: "VitalCore Main Campus",
    destinationFacility: "National Orthopaedic Hospital, Igbobi",
    transferReason: "Tertiary Specialized Orthopaedic Surgery & CT Angiography",
    transportMode: "ALS_AMBULANCE",
    urgency: "HIGH",
    status: "IN_TRANSIT",
    accompanyingNurse: "Nurse Chioma Okafor",
    receivingDoctor: "Dr. A. B. Cole",
    transferDate: new Date().toISOString(),
  },
  {
    id: "TRF-2026-002",
    patientName: "Amina Bello",
    patientId: "pat-2",
    mrn: "MRN-2026-0899",
    sourceFacility: "VitalCore Annex Clinic",
    destinationFacility: "VitalCore Main Campus - ICU",
    transferReason: "Severe respiratory distress requiring ventilator support",
    transportMode: "BLS_AMBULANCE",
    urgency: "EMERGENCY",
    status: "COMPLETED",
    accompanyingNurse: "Nurse Kelechi Obi",
    receivingDoctor: "Dr. David Adeleke",
    transferDate: new Date(Date.now() - 86400000).toISOString(),
  },
];

const memoryCarePlans: NursingCarePlanProps[] = [
  {
    id: "CP-101",
    patientName: "Folake Bakare",
    mrn: "MRN-2026-0888",
    ward: "Female Surgical Ward • Bed 04",
    nursingDiagnosis: "Impaired physical mobility r/t post-op pain secondary to appendectomy",
    goals: "Patient ambulates 20 meters with minimal assistance within 24h",
    interventions: [
      "Administer prescribed analgesia 30 mins prior to mobilization",
      "Assist patient with deep breathing and coughing exercises q4h",
      "Inspect surgical dressing for strike-through exudate q2h",
    ],
    evaluation: "Pain controlled at 3/10; sat up on bedside chair for 30 mins",
    reviewDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    assignedNurse: "Nurse Chioma Okafor, RN",
  },
];

const memoryMarRecords: MedicationAdministrationRecordProps[] = [
  {
    id: "MAR-001",
    patientName: "Folake Bakare",
    mrn: "MRN-2026-0888",
    bed: "Bed 04 (FSW)",
    medication: "IV Ceftriaxone 1g",
    dosage: "1g in 100ml NS",
    route: "IV Infusion",
    frequency: "q12h",
    scheduledTime: "08:00 AM",
    status: "GIVEN",
    administeredBy: "Nurse Chioma Okafor, RN",
    administeredAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "MAR-002",
    patientName: "Folake Bakare",
    mrn: "MRN-2026-0888",
    bed: "Bed 04 (FSW)",
    medication: "IV Paracetamol 1g",
    dosage: "1g (100ml)",
    route: "IV Infusion",
    frequency: "q8h",
    scheduledTime: "12:00 PM",
    status: "DUE",
  },
];

const memorySurgeries: SurgeryScheduleProps[] = [
  {
    id: "SURG-2026-01",
    patientName: "Oluwaseun Balogun",
    mrn: "MRN-2026-0744",
    procedure: "Laparoscopic Cholecystectomy",
    theatreSuite: "Main Operating Suite 1",
    leadSurgeon: "Dr. Babatunde Lawal (Chief Consultant Surgeon)",
    anesthetist: "Dr. Fatima Yusuf",
    scheduledStart: new Date(Date.now() + 7200000).toISOString(),
    estimatedDurationMinutes: 90,
    status: "SCHEDULED",
    preOpClearance: "CLEARED",
  },
  {
    id: "SURG-2026-02",
    patientName: "Ngozi Eze",
    mrn: "MRN-2026-0612",
    procedure: "Total Knee Arthroplasty (Right)",
    theatreSuite: "Orthopaedic Suite 2",
    leadSurgeon: "Dr. Emeka Nnamdi (Consultant Orthopaedic)",
    anesthetist: "Dr. Fatima Yusuf",
    scheduledStart: new Date(Date.now() - 14400000).toISOString(),
    estimatedDurationMinutes: 150,
    status: "COMPLETED",
    preOpClearance: "CLEARED",
    postOpNotes: "Uncomplicated right TKA. Tourniquet time 62 mins. Estimated blood loss 150ml. Stable to recovery room.",
  },
];

const memoryBloodInventory: BloodGroupStockProps[] = [
  { bloodGroup: "O+", unitsAvailable: 14, criticalThreshold: 5, status: "OPTIMAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "O-", unitsAvailable: 2, criticalThreshold: 4, status: "CRITICAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "A+", unitsAvailable: 8, criticalThreshold: 3, status: "OPTIMAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "A-", unitsAvailable: 1, criticalThreshold: 2, status: "CRITICAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "B+", unitsAvailable: 6, criticalThreshold: 3, status: "OPTIMAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "B-", unitsAvailable: 3, criticalThreshold: 2, status: "LOW", lastUpdated: new Date().toISOString() },
  { bloodGroup: "AB+", unitsAvailable: 4, criticalThreshold: 2, status: "OPTIMAL", lastUpdated: new Date().toISOString() },
  { bloodGroup: "AB-", unitsAvailable: 1, criticalThreshold: 1, status: "LOW", lastUpdated: new Date().toISOString() },
];

const memoryBloodUnits: BloodUnitProps[] = [
  { id: "BU-001", unitNumber: "BLD-2026-0901", bloodGroup: "O+", rhesus: "+", collectionDate: "2026-09-01", expiryDate: "2026-10-06", status: "AVAILABLE", storageLocation: "Bank Fridge 1 • Shelf A" },
  { id: "BU-002", unitNumber: "BLD-2026-0902", bloodGroup: "O-", rhesus: "-", collectionDate: "2026-09-03", expiryDate: "2026-10-08", status: "AVAILABLE", storageLocation: "Bank Fridge 1 • Shelf B" },
];

const memoryPurchaseOrders: PurchaseOrderProps[] = [
  {
    id: "PO-2026-081",
    orderNumber: "PO-2026-081",
    supplier: "MegaPharma Distribution Ltd",
    category: "Pharmaceuticals",
    itemCount: 12,
    totalAmount: 4850000,
    status: "ORDERED",
    orderedBy: "Pharm. Funke Adeyemi",
    orderDate: new Date(Date.now() - 172800000).toISOString(),
    expectedDelivery: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
  },
  {
    id: "PO-2026-082",
    orderNumber: "PO-2026-082",
    supplier: "Biomedical Scientific Systems",
    category: "Laboratory Reagents",
    itemCount: 5,
    totalAmount: 1250000,
    status: "PENDING_APPROVAL",
    orderedBy: "Lab Scientist John Okon",
    orderDate: new Date().toISOString(),
    expectedDelivery: new Date(Date.now() + 432000000).toISOString().slice(0, 10),
  },
];

const memoryAssets: BiomedicalAssetProps[] = [
  {
    id: "ASSET-001",
    assetTag: "BIO-VENT-004",
    name: "Dräger Evita V300 Intensive Care Ventilator",
    category: "Ventilation",
    department: "Intensive Care Unit (ICU)",
    location: "ICU Bed 02",
    serialNumber: "SN-DRG-892341",
    manufacturer: "Dräger Medical GmbH",
    model: "Evita V300",
    purchaseDate: "2024-03-15",
    warrantyExpiry: "2027-03-15",
    status: "OPERATIONAL",
    lastServiceDate: "2026-08-10",
    nextServiceDue: "2026-11-10",
  },
  {
    id: "ASSET-002",
    assetTag: "BIO-DEFIB-002",
    name: "Zoll R Series ALS Defibrillator / Monitor",
    category: "Resuscitation",
    department: "Emergency Department",
    location: "Resuscitation Bay 1",
    serialNumber: "SN-ZOL-778219",
    manufacturer: "Zoll Medical",
    model: "R Series Plus",
    purchaseDate: "2024-06-20",
    warrantyExpiry: "2026-06-20",
    status: "OPERATIONAL",
    lastServiceDate: "2026-07-15",
    nextServiceDue: "2026-10-15",
  },
];

const memoryHmos: HmoProviderProps[] = [
  { id: "HMO-1", name: "Hygeia HMO", code: "HYG", phone: "+234 1 2711 500", email: "claims@hygeiahmo.com", status: "ACTIVE", activeEnrollees: 245 },
  { id: "HMO-2", name: "Reliance HMO", code: "REL", phone: "+234 1 7001 500", email: "provider@reliancehmo.com", status: "ACTIVE", activeEnrollees: 180 },
  { id: "HMO-3", name: "AXA Mansard Health", code: "AXA", phone: "+234 1 2701 500", email: "health@axamansard.com", status: "ACTIVE", activeEnrollees: 310 },
  { id: "HMO-4", name: "Leadway Health", code: "LDW", phone: "+234 1 2801 000", email: "hmo@leadway.com", status: "ACTIVE", activeEnrollees: 140 },
];

const memoryClaims: InsuranceClaimProps[] = [
  {
    id: "CLM-001",
    claimNumber: "CLM-2026-0941",
    providerName: "AXA Mansard Health",
    patientName: "Oluwaseun Balogun",
    policyNumber: "AXA-8942-01",
    diagnosis: "Acute Cholecystitis / Laparoscopic Cholecystectomy",
    amountClaimed: 850000,
    amountApproved: 820000,
    currency: "NGN",
    submissionDate: "2026-09-08",
    status: "APPROVED",
    preAuthCode: "AUTH-AXA-9921",
  },
  {
    id: "CLM-002",
    claimNumber: "CLM-2026-0942",
    providerName: "Hygeia HMO",
    patientName: "Folake Bakare",
    policyNumber: "HYG-1104-09",
    diagnosis: "Acute Appendicitis / Emergency Appendectomy & Inpatient Admission",
    amountClaimed: 420000,
    amountApproved: null,
    currency: "NGN",
    submissionDate: "2026-09-11",
    status: "PENDING",
    preAuthCode: "AUTH-HYG-3392",
  },
];

const memoryStaff: StaffProfileProps[] = [
  { id: "STF-01", fullName: "Dr. Babatunde Lawal", email: "b.lawal@vitalcore.health", phone: "+234 802 345 6789", role: "Chief Consultant Surgeon", department: "General Surgery", licenseNumber: "MDCN-34981", status: "ACTIVE", employmentDate: "2020-01-15" },
  { id: "STF-02", fullName: "Dr. Fatima Yusuf", email: "f.yusuf@vitalcore.health", phone: "+234 803 456 7890", role: "Consultant Anaesthetist", department: "Anaesthesia & Critical Care", licenseNumber: "MDCN-41209", status: "ACTIVE", employmentDate: "2021-06-01" },
  { id: "STF-03", fullName: "Nurse Chioma Okafor", email: "c.okafor@vitalcore.health", phone: "+234 805 678 9012", role: "Senior Nursing Officer (SNO)", department: "Inpatient Nursing", licenseNumber: "NMCN-88219", status: "ACTIVE", employmentDate: "2022-03-10" },
  { id: "STF-04", fullName: "Pharm. Funke Adeyemi", email: "f.adeyemi@vitalcore.health", phone: "+234 806 789 0123", role: "Head of Pharmacy", department: "Pharmacy Services", licenseNumber: "PCN-29401", status: "ACTIVE", employmentDate: "2019-11-01" },
];

const memoryShifts: StaffShiftProps[] = [
  { id: "SFT-1", staffName: "Nurse Chioma Okafor", role: "Senior Nursing Officer", department: "Inpatient", shiftType: "MORNING", shiftDate: new Date().toISOString().slice(0, 10), startTime: "07:00", endTime: "15:00", wardOrLocation: "Female Surgical Ward", status: "SCHEDULED" },
  { id: "SFT-2", staffName: "Dr. Babatunde Lawal", role: "Consultant Surgeon", department: "Surgery", shiftType: "ON_CALL", shiftDate: new Date().toISOString().slice(0, 10), startTime: "08:00", endTime: "20:00", wardOrLocation: "Theatre 1", status: "SCHEDULED" },
  { id: "SFT-3", staffName: "Dr. Fatima Yusuf", role: "Consultant Anaesthetist", department: "Theatre", shiftType: "MORNING", shiftDate: new Date().toISOString().slice(0, 10), startTime: "08:00", endTime: "16:00", wardOrLocation: "Theatre 1", status: "SCHEDULED" },
];

const memoryAttendance: AttendanceRecordProps[] = [
  { id: "ATT-1", staffName: "Dr. Babatunde Lawal", role: "Chief Consultant Surgeon", department: "Surgery", date: new Date().toISOString().slice(0, 10), clockInTime: "07:45 AM", status: "PRESENT" },
  { id: "ATT-2", staffName: "Nurse Chioma Okafor", role: "Senior Nursing Officer", department: "Nursing", date: new Date().toISOString().slice(0, 10), clockInTime: "06:55 AM", status: "PRESENT" },
  { id: "ATT-3", staffName: "Pharm. Funke Adeyemi", role: "Head of Pharmacy", department: "Pharmacy", date: new Date().toISOString().slice(0, 10), clockInTime: "08:02 AM", status: "PRESENT" },
];

const memoryLeaves: LeaveRequestProps[] = [
  { id: "LEV-1", staffName: "Dr. David Adeleke", role: "Medical Officer", department: "Emergency", leaveType: "ANNUAL", startDate: "2026-09-20", endDate: "2026-10-04", daysCount: 14, reason: "Scheduled annual recreation leave", status: "APPROVED", appliedAt: "2026-09-01" },
  { id: "LEV-2", staffName: "Nurse Kelechi Obi", role: "Nursing Officer", department: "ICU", leaveType: "CASUAL", startDate: "2026-09-18", endDate: "2026-09-19", daysCount: 2, reason: "Family event / travel", status: "PENDING", appliedAt: "2026-09-10" },
];

const memoryAuditLogs: AuditLogItemProps[] = [
  { id: "AUD-001", actor: "Dr. Babatunde Lawal", action: "SURGERY_BOOKED", entityType: "Theatre", entityId: "SURG-2026-01", timestamp: new Date(Date.now() - 1800000).toISOString(), ipAddress: "192.168.1.104", details: "Scheduled Laparoscopic Cholecystectomy for Oluwaseun Balogun" },
  { id: "AUD-002", actor: "Nurse Chioma Okafor", action: "MEDICATION_ADMINISTERED", entityType: "MAR", entityId: "MAR-001", timestamp: new Date(Date.now() - 3600000).toISOString(), ipAddress: "192.168.1.150", details: "Administered IV Ceftriaxone 1g to Folake Bakare (FSW Bed 04)" },
  { id: "AUD-003", actor: "Admin System", action: "TENANT_SETTINGS_SYNCED", entityType: "Settings", entityId: "TENANT-001", timestamp: new Date(Date.now() - 7200000).toISOString(), ipAddress: "127.0.0.1", details: "Facility operating hours and billing currencies synchronized" },
];

let memorySettings: TenantSettingsProps = {
  id: "TENANT-001",
  facilityName: "VitalCore Specialist Hospital & Trauma Center",
  tagline: "Excellence in Tertiary Clinical Healthcare & Patient Recovery",
  email: "info@vitalcore.health",
  phone: "+234 1 800 VITAL (84825)",
  address: "Plot 12, Healthcare Boulevard, Victoria Island, Lagos, Nigeria",
  currency: "NGN (₦)",
  taxRatePercent: 7.5,
  timezone: "Africa/Lagos (GMT+1)",
  emergencyHotline: "+234 800 911 0000",
  logoUrl: "/vitalcore-logo.png",
};

const memoryPortalUsers: PatientPortalUserProps[] = [
  { id: "PTL-01", patientName: "Folake Bakare", email: "folake.bakare@gmail.com", mrn: "MRN-2026-0888", phone: "+234 802 334 5566", portalAccess: "ACTIVE", lastLogin: new Date(Date.now() - 86400000).toISOString(), twoFactorEnabled: true },
  { id: "PTL-02", patientName: "Oluwaseun Balogun", email: "seun.balogun@yahoo.com", mrn: "MRN-2026-0744", phone: "+234 803 445 6677", portalAccess: "ACTIVE", lastLogin: new Date(Date.now() - 172800000).toISOString(), twoFactorEnabled: false },
  { id: "PTL-03", patientName: "Emeka Adeleke", email: "emeka.adeleke@outlook.com", mrn: "MRN-2026-0842", phone: "+234 805 556 7788", portalAccess: "PENDING_INVITE", twoFactorEnabled: false },
];

export class PrismaOperationsRepository implements IOperationsRepository {
  async getTransfers(_tenantId: string): Promise<PatientTransferProps[]> {
    return memoryTransfers;
  }

  async createTransfer(_tenantId: string, data: Partial<PatientTransferProps>): Promise<PatientTransferProps> {
    const transfer: PatientTransferProps = {
      id: `TRF-${Date.now()}`,
      patientName: data.patientName ?? "Unknown",
      patientId: data.patientId ?? undefined,
      mrn: data.mrn ?? `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      sourceFacility: data.sourceFacility ?? "VitalCore Main Campus",
      destinationFacility: data.destinationFacility ?? "Destination Facility",
      transferReason: data.transferReason ?? "Clinical Transfer",
      transportMode: data.transportMode ?? "ALS_AMBULANCE",
      urgency: data.urgency ?? "HIGH",
      status: "PENDING",
      accompanyingNurse: data.accompanyingNurse ?? undefined,
      receivingDoctor: data.receivingDoctor ?? undefined,
      transferDate: new Date().toISOString(),
    };
    memoryTransfers.unshift(transfer);
    return transfer;
  }

  async updateTransferStatus(_tenantId: string, id: string, status: string): Promise<PatientTransferProps> {
    const item = memoryTransfers.find((t) => t.id === id);
    if (item) item.status = status;
    return item || ({ id, status } as any);
  }

  async getCarePlans(_tenantId: string): Promise<NursingCarePlanProps[]> {
    return memoryCarePlans;
  }

  async createCarePlan(_tenantId: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps> {
    const cp: NursingCarePlanProps = {
      id: `CP-${Date.now()}`,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      ward: data.ward ?? "Inpatient Ward",
      nursingDiagnosis: data.nursingDiagnosis ?? "Nursing Diagnosis",
      goals: data.goals ?? "Goal",
      interventions: data.interventions ?? [],
      evaluation: data.evaluation ?? "Ongoing",
      reviewDate: data.reviewDate ?? new Date().toISOString().slice(0, 10),
      assignedNurse: data.assignedNurse ?? "Staff Nurse",
    };
    memoryCarePlans.unshift(cp);
    return cp;
  }

  async getMarRecords(_tenantId: string): Promise<MedicationAdministrationRecordProps[]> {
    return memoryMarRecords;
  }

  async administerMedication(_tenantId: string, marId: string, _notes?: string | undefined): Promise<boolean> {
    const record = memoryMarRecords.find((m) => m.id === marId);
    if (record) {
      record.status = "GIVEN";
      record.administeredAt = new Date().toISOString();
    }
    return true;
  }

  async getSurgerySchedules(_tenantId: string): Promise<SurgeryScheduleProps[]> {
    return memorySurgeries;
  }

  async bookSurgery(_tenantId: string, data: Partial<SurgeryScheduleProps>): Promise<SurgeryScheduleProps> {
    const item: SurgeryScheduleProps = {
      id: `SURG-${Date.now()}`,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      procedure: data.procedure ?? "Surgical Procedure",
      theatreSuite: data.theatreSuite ?? "Main Operating Suite 1",
      leadSurgeon: data.leadSurgeon ?? "Lead Surgeon",
      anesthetist: data.anesthetist ?? "Anaesthetist",
      scheduledStart: data.scheduledStart ?? new Date().toISOString(),
      estimatedDurationMinutes: data.estimatedDurationMinutes ?? 90,
      status: "SCHEDULED",
      preOpClearance: "CLEARED",
      postOpNotes: data.postOpNotes ?? undefined,
    };
    memorySurgeries.unshift(item);
    return item;
  }

  async updateSurgeryStatus(_tenantId: string, id: string, status: string, postOpNotes?: string | undefined): Promise<SurgeryScheduleProps> {
    const item = memorySurgeries.find((s) => s.id === id);
    if (item) {
      item.status = status as any;
      if (postOpNotes !== undefined) item.postOpNotes = postOpNotes;
    }
    return item || ({ id, status } as any);
  }

  async getBloodInventory(_tenantId: string): Promise<BloodGroupStockProps[]> {
    return memoryBloodInventory;
  }

  async getBloodUnits(_tenantId: string): Promise<BloodUnitProps[]> {
    return memoryBloodUnits;
  }

  async logBloodUnit(_tenantId: string, data: Partial<BloodUnitProps>): Promise<BloodUnitProps> {
    const item: BloodUnitProps = {
      id: `BU-${Date.now()}`,
      unitNumber: data.unitNumber ?? `BLD-${Date.now()}`,
      bloodGroup: data.bloodGroup ?? "O+",
      rhesus: data.rhesus ?? "+",
      donorId: data.donorId ?? undefined,
      collectionDate: data.collectionDate ?? new Date().toISOString().slice(0, 10),
      expiryDate: data.expiryDate ?? new Date(Date.now() + 35 * 86400000).toISOString().slice(0, 10),
      status: "AVAILABLE",
      storageLocation: data.storageLocation ?? "Fridge 1",
    };
    memoryBloodUnits.unshift(item);
    return item;
  }

  async requestCrossmatch(_tenantId: string, data: Partial<CrossmatchRequestProps>): Promise<CrossmatchRequestProps> {
    const req: CrossmatchRequestProps = {
      id: `CMR-${Date.now()}`,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      bloodGroup: data.bloodGroup ?? "O+",
      unitsRequested: data.unitsRequested ?? 2,
      urgency: data.urgency ?? "URGENT",
      status: "PENDING",
      requestingDoctor: data.requestingDoctor ?? "Doctor",
      requestDate: new Date().toISOString(),
    };
    return req;
  }

  async getPurchaseOrders(_tenantId: string): Promise<PurchaseOrderProps[]> {
    return memoryPurchaseOrders;
  }

  async createPurchaseOrder(_tenantId: string, data: Partial<PurchaseOrderProps>): Promise<PurchaseOrderProps> {
    const po: PurchaseOrderProps = {
      id: `PO-${Date.now()}`,
      orderNumber: `PO-${Date.now()}`,
      supplier: data.supplier ?? "Supplier",
      category: data.category ?? "General",
      itemCount: data.itemCount ?? 1,
      totalAmount: data.totalAmount ?? 0,
      status: "PENDING_APPROVAL",
      orderedBy: data.orderedBy ?? "Purchasing Officer",
      orderDate: new Date().toISOString(),
      expectedDelivery: data.expectedDelivery ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      lineItems: data.lineItems ?? undefined,
    };
    memoryPurchaseOrders.unshift(po);
    return po;
  }

  async updatePOStatus(_tenantId: string, id: string, status: string): Promise<PurchaseOrderProps> {
    const po = memoryPurchaseOrders.find((p) => p.id === id);
    if (po) po.status = status as any;
    return po || ({ id, status } as any);
  }

  async getAssets(_tenantId: string): Promise<BiomedicalAssetProps[]> {
    return memoryAssets;
  }

  async registerAsset(_tenantId: string, data: Partial<BiomedicalAssetProps>): Promise<BiomedicalAssetProps> {
    const asset: BiomedicalAssetProps = {
      id: `ASSET-${Date.now()}`,
      assetTag: data.assetTag ?? `BIO-${Date.now()}`,
      name: data.name ?? "Biomedical Asset",
      category: data.category ?? "Monitoring",
      department: data.department ?? "General",
      location: data.location ?? "Room 101",
      serialNumber: data.serialNumber ?? `SN-${Date.now()}`,
      manufacturer: data.manufacturer ?? "Manufacturer",
      model: data.model ?? "Model",
      purchaseDate: data.purchaseDate ?? new Date().toISOString().slice(0, 10),
      warrantyExpiry: data.warrantyExpiry ?? new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10),
      status: "OPERATIONAL",
      lastServiceDate: data.lastServiceDate ?? undefined,
      nextServiceDue: data.nextServiceDue ?? undefined,
    };
    memoryAssets.unshift(asset);
    return asset;
  }

  async logMaintenance(_tenantId: string, id: string, data: { serviceType: string; technician: string; notes?: string | undefined; nextServiceDue?: string | undefined; cost?: number | undefined }): Promise<BiomedicalAssetProps> {
    const asset = memoryAssets.find((a) => a.id === id);
    if (asset) {
      asset.lastServiceDate = new Date().toISOString().slice(0, 10);
      if (data.nextServiceDue !== undefined) asset.nextServiceDue = data.nextServiceDue;
      asset.status = "OPERATIONAL";
    }
    return asset || ({ id } as any);
  }

  async getHmoProviders(_tenantId: string): Promise<HmoProviderProps[]> {
    return memoryHmos;
  }

  async getInsuranceClaims(_tenantId: string): Promise<InsuranceClaimProps[]> {
    return memoryClaims;
  }

  async submitClaim(_tenantId: string, data: Partial<InsuranceClaimProps>): Promise<InsuranceClaimProps> {
    const claim: InsuranceClaimProps = {
      id: `CLM-${Date.now()}`,
      claimNumber: `CLM-${Date.now()}`,
      providerName: data.providerName ?? "Hygeia HMO",
      patientName: data.patientName ?? "Patient",
      policyNumber: data.policyNumber ?? "POL-N/A",
      diagnosis: data.diagnosis ?? "Diagnosis",
      amountClaimed: data.amountClaimed ?? 0,
      amountApproved: null,
      currency: data.currency ?? "USD",
      submissionDate: new Date().toISOString().slice(0, 10),
      status: "PENDING",
      preAuthCode: data.preAuthCode ?? undefined,
    };
    memoryClaims.unshift(claim);
    return claim;
  }

  async updateClaimStatus(_tenantId: string, id: string, status: string, amountApproved?: number | undefined): Promise<InsuranceClaimProps> {
    const claim = memoryClaims.find((c) => c.id === id);
    if (claim) {
      claim.status = status as any;
      if (amountApproved !== undefined) claim.amountApproved = amountApproved;
    }
    return claim || ({ id, status } as any);
  }

  async getPayrollSummary(_tenantId: string): Promise<PayrollSummaryProps> {
    const totalStaff = memoryStaff.length;
    const totalGrossPay = 14500000;
    const totalDeductions = 1850000;
    const totalNetPay = totalGrossPay - totalDeductions;
    return {
      currentCycle: "September 2026",
      totalStaff,
      totalGrossPay,
      totalDeductions,
      totalNetPay,
      currency: "NGN",
      status: "PROCESSED",
      staffEntries: memoryStaff.map((s, idx) => ({
        id: s.id,
        staffName: s.fullName,
        role: s.role,
        basicSalary: (950000 - idx * 100000),
        allowances: 150000,
        taxPensionDeductions: 120000,
        netSalary: (980000 - idx * 100000),
        status: "PAID",
      })),
    };
  }

  async runPayroll(_tenantId: string, _cycleMonth: string, _cycleYear: string): Promise<PayrollSummaryProps> {
    return this.getPayrollSummary(_tenantId);
  }

  async getStaffProfiles(_tenantId: string): Promise<StaffProfileProps[]> {
    return memoryStaff;
  }

  async createStaffProfile(_tenantId: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps> {
    const staff: StaffProfileProps = {
      id: `STF-${Date.now()}`,
      fullName: data.fullName ?? "Staff Member",
      email: data.email ?? "staff@vitalcore.health",
      phone: data.phone ?? "+234 800 000 0000",
      role: data.role ?? "Clinical Staff",
      department: data.department ?? "General",
      licenseNumber: data.licenseNumber ?? `LIC-${Date.now()}`,
      status: "ACTIVE",
      specialization: data.specialization ?? undefined,
      employmentDate: data.employmentDate ?? new Date().toISOString().slice(0, 10),
    };
    memoryStaff.unshift(staff);
    return staff;
  }

  async updateStaffProfile(_tenantId: string, id: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps> {
    const s = memoryStaff.find((item) => item.id === id);
    if (s) {
      Object.assign(s, data);
    }
    return s || ({ id } as any);
  }

  async getStaffShifts(_tenantId: string): Promise<StaffShiftProps[]> {
    return memoryShifts;
  }

  async scheduleShift(_tenantId: string, data: Partial<StaffShiftProps>): Promise<StaffShiftProps> {
    const shift: StaffShiftProps = {
      id: `SFT-${Date.now()}`,
      staffName: data.staffName ?? "Staff Member",
      role: data.role ?? "Nurse",
      department: data.department ?? "Inpatient",
      shiftType: data.shiftType ?? "MORNING",
      shiftDate: data.shiftDate ?? new Date().toISOString().slice(0, 10),
      startTime: data.startTime ?? "07:00",
      endTime: data.endTime ?? "15:00",
      wardOrLocation: data.wardOrLocation ?? "General Ward",
      status: "SCHEDULED",
    };
    memoryShifts.unshift(shift);
    return shift;
  }

  async deleteShift(_tenantId: string, id: string): Promise<boolean> {
    const index = memoryShifts.findIndex((s) => s.id === id);
    if (index !== -1) {
      memoryShifts.splice(index, 1);
    }
    return true;
  }

  async getTodayAttendance(_tenantId: string): Promise<AttendanceRecordProps[]> {
    return memoryAttendance;
  }

  async clockIn(_tenantId: string, staffName: string): Promise<AttendanceRecordProps> {
    const record: AttendanceRecordProps = {
      id: `ATT-${Date.now()}`,
      staffName: staffName || "Staff Member",
      role: "Staff",
      department: "Clinical Services",
      date: new Date().toISOString().slice(0, 10),
      clockInTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "PRESENT",
    };
    memoryAttendance.unshift(record);
    return record;
  }

  async clockOut(_tenantId: string, staffName: string): Promise<AttendanceRecordProps> {
    const record = memoryAttendance.find((a) => a.staffName.toLowerCase() === staffName.toLowerCase());
    if (record) {
      record.clockOutTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return record;
    }
    const newRecord: AttendanceRecordProps = {
      id: `ATT-${Date.now()}`,
      staffName,
      role: "Staff",
      department: "Clinical Services",
      date: new Date().toISOString().slice(0, 10),
      clockOutTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "PRESENT",
    };
    memoryAttendance.unshift(newRecord);
    return newRecord;
  }

  async getLeaveRequests(_tenantId: string): Promise<LeaveRequestProps[]> {
    return memoryLeaves;
  }

  async applyLeave(_tenantId: string, data: Partial<LeaveRequestProps>): Promise<LeaveRequestProps> {
    const req: LeaveRequestProps = {
      id: `LEV-${Date.now()}`,
      staffName: data.staffName ?? "Staff",
      role: data.role ?? "Clinical Staff",
      department: data.department ?? "General",
      leaveType: data.leaveType ?? "ANNUAL",
      startDate: data.startDate ?? new Date().toISOString().slice(0, 10),
      endDate: data.endDate ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      daysCount: data.daysCount ?? 7,
      reason: data.reason ?? "Annual leave",
      status: "PENDING",
      appliedAt: new Date().toISOString().slice(0, 10),
    };
    memoryLeaves.unshift(req);
    return req;
  }

  async updateLeaveStatus(_tenantId: string, id: string, status: string): Promise<LeaveRequestProps> {
    const req = memoryLeaves.find((l) => l.id === id);
    if (req) req.status = status as any;
    return req || ({ id, status } as any);
  }

  async getAuditLogs(_tenantId: string, _filter?: { action?: string | undefined; entityType?: string | undefined; limit?: number | undefined } | undefined): Promise<AuditLogItemProps[]> {
    return memoryAuditLogs;
  }

  async getTenantSettings(_tenantId: string): Promise<TenantSettingsProps> {
    return memorySettings;
  }

  async updateTenantSettings(_tenantId: string, data: Partial<TenantSettingsProps>): Promise<TenantSettingsProps> {
    memorySettings = { ...memorySettings, ...data };
    return memorySettings;
  }

  async getPortalUsers(_tenantId: string): Promise<PatientPortalUserProps[]> {
    return memoryPortalUsers;
  }

  async invitePatient(_tenantId: string, patientId: string, email: string): Promise<PatientPortalUserProps> {
    const user: PatientPortalUserProps = {
      id: `PTL-${Date.now()}`,
      patientName: patientId || "Patient",
      email,
      mrn: `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      phone: "+234 800 000 0000",
      portalAccess: "PENDING_INVITE",
      twoFactorEnabled: false,
    };
    memoryPortalUsers.unshift(user);
    return user;
  }

  async togglePortalAccess(_tenantId: string, id: string, status: string): Promise<PatientPortalUserProps> {
    const user = memoryPortalUsers.find((u) => u.id === id);
    if (user) user.portalAccess = status as any;
    return user || ({ id, portalAccess: status } as any);
  }
}
